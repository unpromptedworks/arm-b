// Cabinet of Clocks: every dial on a page is an element with
// data-clock="<id>". Each reader below turns a Date into what that clock
// shows: a main reading, a line under it, and how far through its current
// unit it is (0 to 1), drawn as the bar along the bottom of the dial.
// Nothing here talks to the network; the only stored values are the
// latitude and longitude a reader may type (on the sidereal and unequal-hours
// pages) and the hemisphere chosen on the moon page, all kept in localStorage.

(function () {
  "use strict";

  const pad = (n, w = 2) => String(n).padStart(w, "0");
  const DAY = 86400;

  // Seconds since local midnight, with fraction.
  function localSeconds(d) {
    return d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds() + d.getMilliseconds() / 1000;
  }

  function ordinary(d, utc) {
    if (utc) return `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())} UTC`;
    return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())} local`;
  }

  const WATCHES = [
    [0, "Middle watch"],
    [4, "Morning watch"],
    [8, "Forenoon watch"],
    [12, "Afternoon watch"],
    [16, "First dog watch"],
    [18, "Last dog watch"],
    [20, "First watch"],
  ];

  function bellCount(d) {
    const half = Math.floor((d.getHours() * 60 + d.getMinutes()) / 30);
    return half % 8 || 8;
  }

  // Strokes in pairs, any odd one last: 5 bells is "●● ●● ●".
  function strokes(n) {
    const parts = [];
    for (let i = 0; i < Math.floor(n / 2); i++) parts.push("●●");
    if (n % 2) parts.push("●");
    return parts.join(" ");
  }

  function longitude() {
    try {
      const v = parseFloat(localStorage.getItem("coc-longitude"));
      return Number.isFinite(v) && v >= -180 && v <= 180 ? v : null;
    } catch (e) {
      return null;
    }
  }

  function hms(hours) {
    const t = Math.floor(hours * 3600);
    return `${pad(Math.floor(t / 3600))}:${pad(Math.floor(t / 60) % 60)}:${pad(t % 60)}`;
  }


  // The Moon. Elongation (Moon's longitude minus the Sun's) from the mean
  // elements in Meeus, Astronomical Algorithms (2nd ed., ch. 47), seven
  // principal periodic terms from Wikipedia's "Lunar theory", and the
  // USNO's approximate Sun (https://aa.usno.navy.mil/faq/sun_approx).
  // 0° is new moon, 180° full. Good to about twenty minutes in time.
  const SYNODIC = 29.530588861; // mean synodic month, days
  const LN0 = 2451550.26; // Meeus lunation 0: new moon of 6 Jan 2000
  const rad = Math.PI / 180;
  const sin = (x) => Math.sin(x * rad);
  const norm = (a) => ((a % 360) + 360) % 360;
  const wrap = (a) => { a = norm(a); return a > 180 ? a - 360 : a; };

  function elongation(jd) {
    const T = (jd - 2451545) / 36525;
    const n = jd - 2451545;
    const L = 218.3164477 + 481267.88123421 * T; // Moon's mean longitude
    const D = 297.8501921 + 445267.1114034 * T; // mean elongation
    const M = 357.5291092 + 35999.0502909 * T; // Sun's mean anomaly
    const Mp = 134.9633964 + 477198.8675055 * T; // Moon's mean anomaly
    const F = 93.272095 + 483202.0175233 * T; // argument of latitude
    const moon = L + 6.2886 * sin(Mp) + 0.2136 * sin(2 * Mp) + 1.2739 * sin(2 * D - Mp) +
      0.6583 * sin(2 * D) - 0.1856 * sin(M) - 0.1144 * sin(2 * F) - 0.0347 * sin(D);
    const g = 357.529 + 0.98560028 * n;
    const sun = 280.459 + 0.98564736 * n + 1.915 * sin(g) + 0.02 * sin(2 * g);
    return norm(moon - sun);
  }

  // The moment near jd when the elongation equals target, by Newton steps.
  function seek(jd, target) {
    let t = jd;
    for (let i = 0; i < 5; i++) t -= wrap(elongation(t) - target) / (360 / SYNODIC);
    return t;
  }

  function lunation(jd) {
    const e = elongation(jd);
    let last = seek(jd - e / (360 / SYNODIC), 0);
    if (last > jd) last = seek(last - SYNODIC, 0);
    let next = seek(last + SYNODIC, 0);
    if (next <= jd) { last = next; next = seek(last + SYNODIC, 0); }
    let full = seek(last + SYNODIC / 2, 180);
    if (full <= jd) full = null;
    return { e, last, next, full, no: Math.round((last - LN0) / SYNODIC) };
  }

  const PHASES = [[0, "New moon"], [90, "First quarter"], [180, "Full moon"], [270, "Last quarter"]];
  function phaseName(e) {
    for (const [at, name] of PHASES) if (Math.abs(wrap(e - at)) < 6) return name;
    if (e < 90) return "Waxing crescent";
    if (e < 180) return "Waxing gibbous";
    if (e < 270) return "Waning gibbous";
    return "Waning crescent";
  }


  // The Sun, for unequal hours. Position from the USNO's approximate
  // formulas (https://aa.usno.navy.mil/faq/sun_approx); rising and setting
  // from the sunrise equation with the Sun's centre 0.833° below the
  // horizon, for refraction and the Sun's half-width (Wikipedia, "Sunrise
  // equation"). Good to a minute or two away from the polar circles.
  const ROME = { lat: 41.9, lon: 12.5, name: "Rome" };
  const TOKYO = { lat: 35.68, lon: 139.77, name: "Tokyo" };
  const cos = (x) => Math.cos(x * rad);

  function sunAt(jd) {
    const n = jd - 2451545;
    const g = 357.529 + 0.98560028 * n;
    const q = 280.459 + 0.98564736 * n;
    const L = q + 1.915 * sin(g) + 0.02 * sin(2 * g);
    const e = 23.439 - 0.00000036 * n;
    const ra = norm(Math.atan2(cos(e) * sin(L), cos(L)) / rad);
    return { dec: Math.asin(sin(e) * sin(L)) / rad, eqt: wrap(q - ra) / 360 }; // eqt in days
  }

  // Hour angle of rising/setting in days, or +Infinity (never sets) or
  // -Infinity (never rises).
  function halfDay(jd, lat) {
    const { dec } = sunAt(jd);
    const c = (sin(-0.833) - sin(lat) * sin(dec)) / (cos(lat) * cos(dec));
    if (c < -1) return Infinity;
    if (c > 1) return -Infinity;
    return Math.acos(c) / rad / 360;
  }

  // Rising and setting around the solar noon of day number n (days from
  // J2000.0), each refined once with the Sun's place at that moment.
  function sunDay(n, place) {
    let noon = 2451545 + n - place.lon / 360;
    for (let i = 0; i < 2; i++) noon = 2451545 + n - place.lon / 360 - sunAt(noon).eqt;
    const h = halfDay(noon, place.lat);
    if (!Number.isFinite(h)) return { noon, polar: h > 0 ? "day" : "night" };
    const rise = noon - halfDay(noon - h, place.lat);
    const set = noon + halfDay(noon + h, place.lat);
    return { noon, rise: Number.isFinite(rise) ? rise : noon - h, set: Number.isFinite(set) ? set : noon + h };
  }

  function latitude() {
    try {
      const v = parseFloat(localStorage.getItem("coc-latitude"));
      return Number.isFinite(v) && v >= -90 && v <= 90 ? v : null;
    } catch (e) {
      return null;
    }
  }

  // The reader's place if both numbers are set, otherwise the clock's own
  // default (Rome, or Tokyo for the Japanese clock).
  function place(def = ROME) {
    const lat = latitude();
    const lon = longitude();
    return lat !== null && lon !== null ? { lat, lon, own: true } : { ...def, own: false };
  }

  // Which unequal hour holds jd: the last rising or setting before it, the
  // next one after it, and so whether it is day or night.
  // Risings ("day") and settings ("night") over the five days around jd,
  // in order, and whether today has none.
  function sunEvents(jd, where) {
    const n = Math.round(jd - 2451545 + where.lon / 360);
    const events = [];
    let polar = null;
    for (let k = -2; k <= 2; k++) {
      const s = sunDay(n + k, where);
      if (s.polar) { if (k === 0) polar = s.polar; continue; }
      events.push([s.rise, "day"], [s.set, "night"]);
    }
    events.sort((a, b) => a[0] - b[0]);
    return { events, polar };
  }

  // parts: 12 for the unequal hours of antiquity, 6 for the Japanese clock.
  function temporal(jd, where, parts = 12) {
    const { events, polar } = sunEvents(jd, where);
    let i = events.length - 1;
    while (i >= 0 && events[i][0] > jd) i--;
    const from = events[i];
    const to = events[i + 1];
    if (polar || !from || !to || from[1] === to[1]) return { polar: polar || "day" };
    const len = (to[0] - from[0]) / parts;
    const into = (jd - from[0]) / len;
    return { half: from[1], hour: Math.floor(into) + 1, frac: into - Math.floor(into), len, start: from[0], end: to[0] };
  }

  // Italian and Babylonian hours: equal hours counted from the last
  // sunset and the last sunrise. Null if there was none in the last day.
  function since(jd, where, kind) {
    const { events, polar } = sunEvents(jd, where);
    if (polar) return null;
    let last = null;
    for (const [t, k] of events) if (k === kind && t <= jd) last = t;
    return last !== null && jd - last < 1.05 ? (jd - last) * 24 : null;
  }

  function roman(n) {
    return ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"][n - 1];
  }

  // Japanese temporal hours: six of day from sunrise, six of night from
  // sunset, numbered 6 5 4 9 8 7 and named for the zodiac (Wikipedia,
  // "Japanese clock"; ja.wikipedia, "不定時法").
  const JP_NUM = [6, 5, 4, 9, 8, 7];
  const JP_SIGN = {
    day: [["Rabbit", "卯"], ["Dragon", "辰"], ["Snake", "巳"], ["Horse", "午"], ["Goat", "未"], ["Monkey", "申"]],
    night: [["Rooster", "酉"], ["Dog", "戌"], ["Pig", "亥"], ["Rat", "子"], ["Ox", "丑"], ["Tiger", "寅"]],
  };

  // Muhūrtas: fifteen of the day from sunrise, fifteen of the night from
  // sunset, named as in Wikipedia's "Muhurta" table.
  const UJJAIN = { lat: 23.17, lon: 75.79, name: "Ujjain" };
  const MUHURTAS = [
    ["Rudra", "“Cryer”, “Howler”"], ["Āhi", "“Serpent”"], ["Mitra", "“Friend”"], ["Pitṛ", "“Father”"],
    ["Vasu", "“Bright”"], ["Vārāha", "“Boar”"], ["Viśvedevā", "“Heavenly lights in the universe”"],
    ["Vidhi", "“Insight”"], ["Sutamukhī", "“Goat- or charioteer-face”"], ["Puruhūta", "“Many offerings”"],
    ["Vāhinī", "“Possessed of chariot”"], ["Naktanakarā", "“Night maker”"], ["Varuṇa", "“All-enveloping night sky”"],
    ["Aryaman", "“Possessed of nobility”"], ["Bhaga", "“Share”, “stake”"],
    ["Girīśa", "“Lord who lifted the mount”"], ["Ajapāda", "“Unborn foot”, “goat foot”"],
    ["Ahirbudhnya", "“Serpent at the bottom”"], ["Puṣya", "“Nourishment”, “blossom”"], ["Aśvinī", "“Horsemen”"],
    ["Yama", "“Restrainer” (death)"], ["Agni", "“Fire”"], ["Vidhātṛ", "“Distributor”"], ["Kaṇḍa", "“Ornament”"],
    ["Aditi", "“Limitless”, “boundless”"], ["Jīva", "“Life”; also Amṛta, “immortal”"], ["Viṣṇu", "“All-pervading”"],
    ["Dyumadgadyuti", "“Resounding light”"], ["Brahma", "“Universe”"], ["Samudra", "“Ocean”"],
  ];

  function hourmin(days) {
    const t = Math.round(days * 1440);
    return `${Math.floor(t / 60)}h ${pad(t % 60)}m`;
  }

  function minsec(days) {
    const t = Math.round(days * 86400);
    return `${Math.floor(t / 60)}m ${pad(t % 60)}s`;
  }

  const jdOf = (d) => d.getTime() / 86400000 + 2440587.5;

  // The Maya Long Count. Days since 13.0.0.0.0, 4 Ajaw 8 Kumk'u, taken as
  // Julian Day Number 584283 (the GMT correlation), counted by the reader's
  // local date. Names from Wikipedia, "Maya calendar".
  const GMT = 584283;
  const TZ_NAMES = ["Imix", "Ik’", "Ak’b’al", "K’an", "Chikchan", "Kimi", "Manik’", "Lamat", "Muluk", "Ok",
    "Chuwen", "Eb’", "B’en", "Ix", "Men", "K’ib’", "Kab’an", "Etz’nab’", "Kawak", "Ajaw"];
  const HAAB_NAMES = ["Pop", "Wo’", "Sip", "Sotz’", "Sek", "Xul", "Yaxk’in", "Mol", "Ch’en", "Yax",
    "Sak", "Keh", "Mak", "K’ank’in", "Muwan", "Pax", "K’ayab", "Kumk’u", "Wayeb’"];
  const PLACES = [["b’ak’tun", 144000], ["k’atun", 7200], ["tun", 360], ["winal", 20], ["k’in", 1]];
  const mod = (a, n) => ((a % n) + n) % n;

  // Days since the start of the count, for the local calendar date of d.
  function mayaDays(d) {
    const u = new Date(0);
    u.setUTCFullYear(d.getFullYear(), d.getMonth(), d.getDate());
    return Math.round(u.getTime() / 86400000) + 2440588 - GMT;
  }

  function longCount(n) {
    const out = [];
    let left = n;
    for (const [, size] of PLACES) {
      const v = Math.floor(left / size);
      out.push(v);
      left -= v * size;
    }
    return out;
  }

  function calendarRound(n) {
    const tz = `${mod(n + 3, 13) + 1} ${TZ_NAMES[mod(n + 19, 20)]}`;
    const h = mod(n + 348, 365); // 8 Kumk'u is day 348 of the haab'
    return { tz, haab: `${h % 20} ${HAAB_NAMES[Math.floor(h / 20)]}` };
  }

  const dateOf = (jd) => new Date((jd - 2440587.5) * 86400000);

  // The French Republican calendar. Each year begins at midnight on the
  // day the true autumnal equinox falls at the Paris Observatory (the
  // decree, quoted in Wikipedia, "French Republican calendar"). The
  // equinox comes from Meeus, Astronomical Algorithms, ch. 27 (mean
  // equinox plus 24 periodic terms), with ΔT taken as 69 s, and is put in
  // Paris local apparent time: longitude 2.3371° E plus the equation of
  // time. The day itself turns at the reader's local midnight. Day names
  // from Fabre d'Églantine's rural calendar, as tabled in that article.
  const REP_MONTHS = ["Vendémiaire", "Brumaire", "Frimaire", "Nivôse", "Pluviôse", "Ventôse",
    "Germinal", "Floréal", "Prairial", "Messidor", "Thermidor", "Fructidor"];
  const REP_DAYS = ["Primidi", "Duodi", "Tridi", "Quartidi", "Quintidi", "Sextidi", "Septidi", "Octidi", "Nonidi", "Décadi"];
  const REP_FETES = [["Fête de la Vertu", "Virtue"], ["Fête du Génie", "Talent"], ["Fête du Travail", "Labour"],
    ["Fête de l’Opinion", "Convictions"], ["Fête des Récompenses", "Honours"], ["Fête de la Révolution", "the Revolution"]];
  const REP_NAMES = [
    "Raisin|Grape;Safran|Saffron;Châtaigne|Chestnut;Colchique|Autumn Crocus;Cheval|Horse;Balsamine|Impatiens;Carotte|Carrot;Amaranthe|Amaranth;Panais|Parsnip;Cuve|Vat;Pomme de terre|Potato;Immortelle|Strawflower;Potiron|Winter squash;Réséda|Mignonette;Âne|Donkey;Belle de nuit|Four o’clock flower;Citrouille|Pumpkin;Sarrasin|Buckwheat;Tournesol|Sunflower;Pressoir|Winepress;Chanvre|Hemp;Pêche|Peach;Navet|Turnip;Amaryllis|Amaryllis;Bœuf|Ox;Aubergine|Eggplant;Piment|Chili pepper;Tomate|Tomato;Orge|Barley;Tonneau|Barrel",
    "Pomme|Apple;Céleri|Celery;Poire|Pear;Betterave|Beetroot;Oie|Goose;Héliotrope|Heliotrope;Figue|Common fig;Scorsonère|Black Salsify;Alisier|Chequer Tree;Charrue|Plough;Salsifis|Salsify;Mâcre|Water caltrop;Topinambour|Jerusalem artichoke;Endive|Endive;Dindon|Turkey;Chervis|Skirret;Cresson|Watercress;Dentelaire|Leadworts;Grenade|Pomegranate;Herse|Harrow;Bacchante|Baccharis;Azerole|Azarole;Garance|Madder;Orange|Orange;Faisan|Pheasant;Pistache|Pistachio Nut;Macjonc|Tuberous pea;Coing|Quince;Cormier|Service tree;Rouleau|Roller",
    "Raiponce|Rampion;Turneps|Cattle turnip;Chicorée|Chicory;Nèfle|Medlar;Cochon|Pig;Mâche|Lamb’s lettuce;Chou-fleur|Cauliflower;Miel|Honey;Genièvre|Juniper;Pioche|Pickaxe;Cire|Wax;Raifort|Horseradish;Cèdre|Cedar tree;Sapin|Fir;Chevreuil|Roe deer;Ajonc|Gorse;Cyprès|Cypress Tree;Lierre|Ivy;Sabine|Savin Juniper;Hoyau|Fork hoe;Érable à sucre|Sugar Maple;Bruyère|Heather;Roseau|Reed plant;Oseille|Sorrel;Grillon|Cricket;Pignon|Pine nut;Liège|Cork;Truffe|Truffle;Olive|Olive;Pelle|Shovel",
    "Tourbe|Peat;Houille|Coal;Bitume|Bitumen;Soufre|Sulphur;Chien|Dog;Lave|Lava;Terre végétale|Topsoil;Fumier|Manure;Salpêtre|Saltpeter;Fléau|Flail;Granit|Granite;Argile|Clay;Ardoise|Slate;Grès|Sandstone;Lapin|Rabbit;Silex|Flint;Marne|Marl;Pierre à chaux|Limestone;Marbre|Marble;Van|Winnowing fan;Pierre à plâtre|Gypsum;Sel|Salt;Fer|Iron;Cuivre|Copper;Chat|Cat;Étain|Tin;Plomb|Lead;Zinc|Zinc;Mercure|Mercury;Crible|Sieve",
    "Lauréole|Spurge-laurel;Mousse|Moss;Fragon|Butcher’s Broom;Perce-neige|Snowdrop;Taureau|Bull;Laurier-thym|Laurustinus;Amadouvier|Tinder polypore;Mézéréon|Daphne mezereum;Peuplier|Poplar;Coignée|Axe;Ellébore|Hellebore;Brocoli|Broccoli;Laurier|Bay laurel;Avelinier|Filbert;Vache|Cow;Buis|Box Tree;Lichen|Lichen;If|Yew tree;Pulmonaire|Lungwort;Serpette|Billhook;Thlaspi|Pennycress;Thimelé|Rose Daphne;Chiendent|Couch grass;Trainasse|Common Knotgrass;Lièvre|Hare;Guède|Woad;Noisetier|Hazel;Cyclamen|Cyclamen;Chélidoine|Celandine;Traîneau|Sleigh",
    "Tussilage|Coltsfoot;Cornouiller|Dogwood;Violier|Matthiola;Troène|Privet;Bouc|Billygoat;Asaret|Wild Ginger;Alaterne|Italian Buckthorn;Violette|Violet;Marceau|Goat Willow;Bêche|Spade;Narcisse|Narcissus;Orme|Elm;Fumeterre|Common fumitory;Vélar|Hedge mustard;Chèvre|Goat;Épinard|Spinach;Doronic|Doronicum;Mouron|Pimpernel;Cerfeuil|Chervil;Cordeau|Twine;Mandragore|Mandrake;Persil|Parsley;Cochléaria|Scurvy-grass;Pâquerette|Daisy;Thon|Tuna;Pissenlit|Dandelion;Sylvie|Wood Anemone;Capillaire|Maidenhair fern;Frêne|Ash tree;Plantoir|Dibber",
    "Primevère|Primrose;Platane|Plane Tree;Asperge|Asparagus;Tulipe|Tulip;Poule|Hen;Bette|Chard;Bouleau|Birch;Jonquille|Daffodil;Aulne|Alder;Couvoir|Incubator;Pervenche|Periwinkle;Charme|Hornbeam;Morille|Morel;Hêtre|Beech Tree;Abeille|Bee;Laitue|Lettuce;Mélèze|Larch;Ciguë|Hemlock;Radis|Radish;Ruche|Beehive;Gainier|Judas tree;Romaine|Romaine lettuce;Marronnier|Horse chestnut;Roquette|Arugula or Rocket;Pigeon|Pigeon;Lilas|Lilac;Anémone|Wood Anemone;Pensée|Pansy;Myrtille|Bilberry;Greffoir|Grafting knife",
    "Rose|Rose;Chêne|Oak Tree;Fougère|Fern;Aubépine|Hawthorn;Rossignol|Nightingale;Ancolie|Common Columbine;Muguet|Lily of the valley;Champignon|Button mushroom;Hyacinthe|Hyacinth;Râteau|Rake;Rhubarbe|Rhubarb;Sainfoin|Sainfoin;Bâton d’or|Wallflower;Chamerisier|Fan Palm tree;Ver à soie|Silkworm;Consoude|Comfrey;Pimprenelle|Salad burnet;Corbeille d’or|Basket of Gold;Arroche|Orache;Sarcloir|Weeding hoe;Statice|Sea thrift;Fritillaire|Fritillary;Bourrache|Borage;Valériane|Valerian;Carpe|Carp;Fusain|Euonymus;Civette|Chives;Buglosse|Bugloss;Sénevé|White mustard;Houlette|Shepherd’s crook",
    "Luzerne|Lucerne;Hémérocalle|Daylily;Trèfle|Clover;Angélique|Garden Angelica;Canard|Duck;Mélisse|Lemon balm;Fromental|Oat grass;Martagon|Martagon lily;Serpolet|Wild Thyme;Faux|Scythe;Fraise|Strawberry;Bétoine|Betony;Pois|Pea;Acacia|Acacia;Caille|Quail;Œillet|Carnation;Sureau|Elderberry;Pavot|Poppy plant;Tilleul|Linden or Lime tree;Fourche|Pitchfork;Barbeau|Cornflower;Camomille|Camomile;Chèvrefeuille|Honeysuckle;Caille-lait|Bedstraw;Tanche|Tench;Jasmin|Jasmine;Verveine|Vervain;Thym|Thyme;Pivoine|Peony;Chariot|Handcart",
    "Seigle|Rye;Avoine|Oat;Oignon|Onion;Véronique|Speedwell;Mulet|Mule;Romarin|Rosemary;Concombre|Cucumber;Échalote|Shallot;Absinthe|Wormwood;Faucille|Sickle;Coriandre|Coriander;Artichaut|Artichoke;Girofle|Clove;Lavande|Lavender;Chamois|Chamois;Tabac|Tobacco;Groseille|Redcurrant;Gesse|Hairy Vetchling;Cerise|Cherry;Parc|Livestock pen;Menthe|Mint;Cumin|Cumin;Haricot|Bean;Orcanète|Alkanet;Pintade|Guineafowl;Sauge|Sage;Ail|Garlic;Vesce|Tare;Blé|Wheat;Chalémie|Shawm",
    "Épeautre|Spelt;Bouillon blanc|Common mullein;Melon|Melon;Ivraie|Ryegrass;Bélier|Ram;Prêle|Horsetail;Armoise|Mugwort;Carthame|Safflower;Mûre|Blackberry;Arrosoir|Watering can;Panic|Foxtail millet;Salicorne|Common Glasswort;Abricot|Apricot;Basilic|Basil;Brebis|Ewe;Guimauve|Marshmallow;Lin|Flax;Amande|Almond;Gentiane|Gentian;Écluse|Lock;Carline|Carline thistle;Câprier|Caper;Lentille|Lentil;Aunée|Inula;Loutre|Otter;Myrte|Myrtle;Colza|Rapeseed;Lupin|Lupin;Coton|Cotton;Moulin|Mill",
    "Prune|Plum;Millet|Millet;Lycoperdon|Puffball;Escourgeon|Six-row Barley;Saumon|Salmon;Tubéreuse|Tuberose;Sucrion|Winter Barley;Apocyn|Apocynum;Réglisse|Liquorice;Échelle|Ladder;Pastèque|Watermelon;Fenouil|Fennel;Épine vinette|European Barberry;Noix|Walnut;Truite|Trout;Citron|Lemon;Cardère|Teasel;Nerprun|Buckthorn;Tagette|Mexican Marigold;Hotte|Harvesting basket;Églantier|Wild Rose;Noisette|Hazelnut;Houblon|Hops;Sorgho|Sorghum;Écrevisse|Crayfish;Bigarade|Bitter orange;Verge d’or|Goldenrod;Maïs|Maize or Corn;Marron|Sweet Chestnut;Panier|Pack Basket",
  ].map((m) => m.split(";").map((p) => p.split("|")));
  const EQ_TERMS = [[485, 324.96, 1934.136], [203, 337.23, 32964.467], [199, 342.08, 20.186], [182, 27.85, 445267.112],
    [156, 73.14, 45036.886], [136, 171.52, 22518.443], [77, 222.54, 65928.934], [74, 296.72, 3034.906],
    [70, 243.58, 9037.513], [58, 119.81, 33718.147], [52, 297.17, 150.678], [50, 21.02, 2281.226],
    [45, 247.54, 29929.562], [44, 325.15, 31555.956], [29, 60.93, 4443.417], [18, 155.12, 67555.328],
    [17, 288.79, 4562.452], [16, 198.04, 62894.029], [14, 199.76, 31436.921], [12, 95.39, 14577.848],
    [12, 287.11, 31931.756], [12, 320.81, 34777.259], [9, 227.73, 1222.114], [8, 15.45, 16859.074]];

  // Julian Day (UT) of the September equinox of a Gregorian year.
  function septEquinox(year) {
    const Y = (year - 2000) / 1000;
    const j0 = 2451810.21715 + 365242.01767 * Y - 0.11575 * Y * Y + 0.00337 * Y ** 3 + 0.00078 * Y ** 4;
    const T = (j0 - 2451545) / 36525;
    const W = 35999.373 * T - 2.47;
    const dl = 1 + 0.0334 * cos(W) + 0.0007 * cos(2 * W);
    let S = 0;
    for (const [a, b, c] of EQ_TERMS) S += a * cos(b + c * T);
    return j0 + (0.00001 * S) / dl - 69 / 86400;
  }

  // Julian Day (UT) of the March equinox of a Gregorian year (Meeus,
  // ch. 27: his table for years -1000 to 1000, and for 1000 to 3000).
  function marchEquinox(year) {
    let j0;
    if (year >= 1000) {
      const Y = (year - 2000) / 1000;
      j0 = 2451623.80984 + 365242.37404 * Y + 0.05169 * Y * Y - 0.00411 * Y ** 3 - 0.00057 * Y ** 4;
    } else {
      const Y = year / 1000;
      j0 = 1721139.29189 + 365242.1374 * Y + 0.06134 * Y * Y + 0.00111 * Y ** 3 - 0.00071 * Y ** 4;
    }
    const T = (j0 - 2451545) / 36525;
    const W = 35999.373 * T - 2.47;
    const dl = 1 + 0.0334 * cos(W) + 0.0007 * cos(2 * W);
    let S = 0;
    for (const [a, b, c] of EQ_TERMS) S += a * cos(b + c * T);
    return j0 + (0.00001 * S) / dl - 69 / 86400;
  }

  // Julian Day Number of 1 Vendémiaire in the Gregorian year given.
  const vendemiaire = {};
  function yearStart(year) {
    if (!(year in vendemiaire)) {
      const jd = septEquinox(year);
      vendemiaire[year] = Math.floor(jd + 2.3371 / 360 + sunAt(jd).eqt + 0.5);
    }
    return vendemiaire[year];
  }

  function roman(n) {
    const R = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
    let s = "";
    for (const [v, r] of R) while (n >= v) { s += r; n -= v; }
    return s;
  }

  // The Republican date of the reader's local calendar date of d, or null
  // before 1 Vendémiaire, Year I (22 September 1792).
  function republican(d) {
    const u = new Date(0);
    u.setUTCFullYear(d.getFullYear(), d.getMonth(), d.getDate());
    const jdn = Math.round(u.getTime() / 86400000) + 2440588;
    let y = d.getFullYear();
    if (jdn < yearStart(y)) y -= 1;
    const year = y - 1791;
    if (year < 1) return null;
    const doy = jdn - yearStart(y);
    const len = yearStart(y + 1) - yearStart(y);
    return { year, doy, month: Math.floor(doy / 30), day: (doy % 30) + 1, sextile: len === 366 };
  }

  // The Egyptian civil calendar: twelve months of thirty days and five
  // epagomenal days, 365 days every year with no leap day, so it wanders
  // against the seasons (Wikipedia, "Egyptian calendar"). Years are counted
  // in Ptolemy's era of Nabonassar, whose 1 Thoth of year 1 was 26 February
  // 747 BC, Julian (Wikipedia, "Nabonassar"): Julian Day Number 1448638.
  // The day turns at the reader's local midnight.
  const NABONASSAR = 1448638;
  const EG_MONTHS = ["Thoth", "Phaophi", "Athyr", "Choiak", "Tybi", "Mechir",
    "Phamenoth", "Pharmuthi", "Pachons", "Payni", "Epiphi", "Mesore"];
  const EG_SEASONS = [["Akhet", "Inundation"], ["Peret", "Emergence"], ["Shemu", "Low Water"]];
  const EG_GODS = ["Osiris", "Horus", "Set", "Isis", "Nephthys"];
  const localJDN = (d) => {
    const u = new Date(0);
    u.setUTCFullYear(d.getFullYear(), d.getMonth(), d.getDate());
    return Math.round(u.getTime() / 86400000) + 2440588;
  };
  function egyptian(d) {
    const jdn = localJDN(d);
    const n = jdn - NABONASSAR;
    const year = Math.floor(n / 365) + 1;
    const doy = mod(n, 365);
    return { jdn, year, doy, month: Math.floor(doy / 30), day: (doy % 30) + 1 };
  }

  // The Coptic (Alexandrian) calendar: the Egyptian year of twelve
  // thirty-day months and a little month of five days, with a sixth in
  // the year before a Julian leap year (Wikipedia, "Coptic calendar").
  // 1 Thout AM 1 = 29 August 284, Julian: Julian Day Number 1825030. The
  // arithmetic is Reingold and Dershowitz's, checked against ICU's coptic
  // and ethiopic calendars. The Ethiopian year is the Coptic year plus 276
  // (epoch 29 August AD 8, Julian). The day turns at local midnight.
  const COPTIC_EPOCH = 1825030;
  const CO_MONTHS = ["Thout", "Paopi", "Hathor", "Koiak", "Tobi", "Meshir",
    "Paremhat", "Parmouti", "Pashons", "Paoni", "Epip", "Mesori", "Pi Kogi Enavot"];
  const ET_MONTHS = ["Mäskäräm", "Ṭəqəmt", "Ḫədar", "Taḫśaś", "Ṭərr", "Yäkatit",
    "Mägabit", "Miyazya", "Gənbot", "Säne", "Ḥamle", "Nähase", "Ṗagume"];
  const ET_EVANGELISTS = ["John", "Matthew", "Mark", "Luke"]; // by year mod 4
  const copticStart = (y) => COPTIC_EPOCH + 365 * (y - 1) + Math.floor(y / 4);
  const copticLeap = (y) => mod(y, 4) === 3;
  function copticOf(jdn) {
    const year = Math.floor((4 * (jdn - COPTIC_EPOCH) + 1463) / 1461);
    const doy = jdn - copticStart(year);
    return { jdn, year, doy, month: Math.floor(doy / 30), day: (doy % 30) + 1 };
  }
  const coptic = (d) => copticOf(localJDN(d));

  // The Julian calendar (Old Style): a leap day every fourth year without
  // exception (Wikipedia, "Julian calendar"). Conversions to and from the
  // Julian Day Number are the standard integer ones (proleptic, with an
  // astronomical year 0 = 1 BC), checked against the changeover dates in
  // Wikipedia's "Adoption of the Gregorian calendar". The gap is how many
  // days the Gregorian date runs ahead of the Julian one with the same
  // name. Julian Easter is Meeus's Julian algorithm (Wikipedia, "Date of
  // Easter"). The day turns at local midnight.
  const JU_MONTHS = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];
  function julianOf(jdn) {
    const c = jdn + 32082;
    const d = Math.floor((4 * c + 3) / 1461);
    const e = c - Math.floor((1461 * d) / 4);
    const m = Math.floor((5 * e + 2) / 153);
    const day = e - Math.floor((153 * m + 2) / 5) + 1;
    const month = m + 2 - 12 * Math.floor(m / 10); // 0 = January
    const year = d - 4800 + Math.floor(m / 10);
    return { jdn, year, month, day };
  }
  const julianJDN = (y, m, d) => { // m: 0 = January
    const a = Math.floor((13 - m) / 12);
    const yy = y + 4800 - a;
    const mm = m + 1 + 12 * a - 3;
    return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - 32083;
  };
  const gregorianJDN = (y, m, d) => {
    const u = new Date(0);
    u.setUTCFullYear(y, m, d);
    return Math.round(u.getTime() / 86400000) + 2440588;
  };
  const julianGap = (j) => j.jdn - gregorianJDN(j.year, j.month, j.day);
  const julianLeap = (y) => mod(y, 4) === 0;
  const julianMonthLen = (y, m) => [31, julianLeap(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m];
  function julianEaster(y) { // Julian [month, day], month 0 = January
    const a = mod(y, 4), b = mod(y, 7), c = mod(y, 19);
    const d = mod(19 * c + 15, 30);
    const e = mod(2 * a + 4 * b - d + 34, 7);
    return [Math.floor((d + e + 114) / 31) - 1, mod(d + e + 114, 31) + 1];
  }
  const julianYear = (y) => (y > 0 ? String(y) : `${1 - y} BC`);
  const julian = (d) => julianOf(localJDN(d));

  // The Solar Hijri (Persian) calendar: Nowruz, 1 Farvardin, is the day
  // of the March equinox if it falls before noon, Iran Standard Time
  // (UTC+3:30, the meridian 52.5° E), and the day after if not (Wikipedia,
  // "Solar Hijri calendar" and "Iran Standard Time"). Six months of 31
  // days, five of 30, and Esfand of 29 or 30, as many as reach the next
  // Nowruz. The year is the Gregorian year less 621 from Nowruz on. The
  // equinox is Meeus's, as for the Republican calendar; checked against
  // Wikipedia's table of years 1975 to 2041. The day turns at local midnight.
  const IRST = 3.5 / 24;
  const PE_MONTHS = ["Farvardin", "Ordibehesht", "Khordad", "Tir", "Mordad", "Shahrivar",
    "Mehr", "Aban", "Azar", "Dey", "Bahman", "Esfand"];
  const PE_SIGNS = ["Hamal", "Sawr", "Jawzā", "Saratān", "Asad", "Sunbula",
    "Mīzān", "ʿAqrab", "Qaws", "Jadī", "Dalwa", "Hūt"];
  const PE_DAYS = ["yekshanbeh", "doshanbeh", "seshanbeh", "chahārshanbeh", "panjshanbeh", "jomʿeh", "shanbeh"]; // Sunday first
  const nowruzCache = {};
  // Julian Day Number of Nowruz in the Gregorian year given.
  function nowruz(year) {
    if (!(year in nowruzCache)) {
      const t = marchEquinox(year) + IRST + 0.5;
      nowruzCache[year] = Math.floor(t) + (mod(t, 1) >= 0.5 ? 1 : 0);
    }
    return nowruzCache[year];
  }
  const peMonthLen = (m, leap) => (m < 6 ? 31 : m < 11 ? 30 : leap ? 30 : 29);
  function persianOf(jdn, gYear) {
    let g = gYear;
    if (jdn < nowruz(g)) g -= 1;
    else if (jdn >= nowruz(g + 1)) g += 1;
    const start = nowruz(g);
    const leap = nowruz(g + 1) - start === 366;
    const doy = jdn - start;
    const month = doy < 186 ? Math.floor(doy / 31) : 6 + Math.floor((doy - 186) / 30);
    const day = doy < 186 ? (doy % 31) + 1 : ((doy - 186) % 30) + 1;
    return { jdn, year: g - 621, g, doy, month, day, leap, start };
  }
  const persian = (d) => persianOf(localJDN(d), d.getFullYear());

  // The Indian national calendar (Śaka): 1 Chaitra falls on 22 March, or
  // 21 March in a Gregorian leap year; Chaitra has 30 days (31 in a leap
  // year), the next five months 31 and the last six 30, so every month
  // begins on a fixed Gregorian date. The year is the Gregorian year less
  // 78 from 1 Chaitra on, and is a leap year when that Gregorian year is
  // (Wikipedia, "Indian national calendar"). Proleptic before 22 March
  // 1957. Checked against ICU's indian calendar. The day turns at local
  // midnight.
  const IN_MONTHS = ["Chaitra", "Vaisakha", "Jyaishtha", "Ashadha", "Sravana", "Bhadra",
    "Asvina", "Kartika", "Agrahayana", "Pausha", "Magha", "Phalguna"];
  const IN_SIGNS = ["Meṣa", "Vṛśabha", "Mithuna", "Karka", "Siṃha", "Kanyā",
    "Tulā", "Vṛiścika", "Dhanur", "Makara", "Kumbha", "Mīna"];
  const IN_DAYS = ["Ravivāra", "Somavāra", "Maṅgalavāra", "Budhavāra", "Bṛhaspativāra", "Śukravāra", "Śanivāra"]; // Sunday first
  const gregLeap = (y) => (mod(y, 4) === 0 && mod(y, 100) !== 0) || mod(y, 400) === 0;
  const chaitra = (g) => gregorianJDN(g, 2, gregLeap(g) ? 21 : 22); // JDN of 1 Chaitra in Gregorian year g
  const sakaMonthLen = (m, leap) => (m === 0 ? (leap ? 31 : 30) : m < 6 ? 31 : 30);
  function sakaOf(jdn, gYear) {
    let g = gYear;
    if (jdn < chaitra(g)) g -= 1;
    else if (jdn >= chaitra(g + 1)) g += 1;
    const start = chaitra(g);
    const leap = gregLeap(g);
    let doy = jdn - start;
    let month = 0;
    while (doy >= sakaMonthLen(month, leap)) doy -= sakaMonthLen(month++, leap);
    return { jdn, year: g - 78, g, doy: jdn - start, month, day: doy + 1, leap, start };
  }
  const saka = (d) => sakaOf(localJDN(d), d.getFullYear());

  // The tabular Islamic calendar: twelve lunar months, alternately 30 and
  // 29 days, with a thirtieth day added to Dhu al-Hijjah in eleven years
  // of every thirty (years 2, 5, 7, 10, 13, 16, 18, 21, 24, 26 and 29),
  // and 1 Muharram AH 1 on Friday 16 July 622, Julian (Wikipedia, "Tabular
  // Islamic calendar" and "Islamic calendar"): Julian Day Number 1948440.
  // The day begins at sunset at the place (Mecca unless the reader gives
  // one), so after sunset the clock reads the next day's date.
  const MECCA = { lat: 21.4225, lon: 39.8262, name: "Mecca" };
  const HIJRI_EPOCH = 1948440;
  const HI_MONTHS = ["Muharram", "Safar", "Rabiʿ al-Awwal", "Rabiʿ al-Thani", "Jumada al-Ula", "Jumada al-Akhira",
    "Rajab", "Shaʿban", "Ramadan", "Shawwal", "Dhu al-Qaʿda", "Dhu al-Hijja"];
  const HI_SHORT = ["Muharram", "Safar", "Rabiʿ I", "Rabiʿ II", "Jumada I", "Jumada II",
    "Rajab", "Shaʿban", "Ramadan", "Shawwal", "Dhu al-Qaʿda", "Dhu al-Hijja"];
  const HI_MEANING = ["forbidden", "void", "the first spring", "the second spring", "the first of parched land",
    "the second of parched land", "respect", "scattered", "burning heat", "raised", "the one of truce", "the one of pilgrimage"];
  const HI_DAYS = ["al-Ahad", "al-Ithnayn", "al-Thulathaʾ", "al-Arbiʿaʾ", "al-Khamis", "al-Jumʿa", "al-Sabt"];
  const hijriLeap = (y) => mod(14 + 11 * y, 30) < 11; // y = 1, 2, ...: years 2, 5, 7, 10, 13, 16, 18, 21, 24, 26, 29
  const hijriYearLen = (y) => (hijriLeap(y) ? 355 : 354);
  const hijriMonthLen = (y, m) => (m % 2 === 0 ? 30 : m === 11 && hijriLeap(y) ? 30 : 29); // m from 0

  // The tabular date of a Julian Day Number (the civil day it ends on).
  function hijriOf(jdn) {
    const n = jdn - HIJRI_EPOCH;
    const cycles = Math.floor(n / 10631);
    let left = n - cycles * 10631;
    let y = cycles * 30 + 1;
    while (left >= hijriYearLen(y)) { left -= hijriYearLen(y); y++; }
    const doy = left;
    let m = 0;
    while (left >= hijriMonthLen(y, m)) { left -= hijriMonthLen(y, m); m++; }
    return { year: y, month: m, day: left + 1, doy, jdn };
  }

  // The Hijri day holding the moment d at the place: the civil day at the
  // place (by its mean solar time), moved on by one after its sunset. Where
  // the Sun does not set, the day turns at the place's midnight.
  function hijri(d) {
    const where = place(MECCA);
    const jd = jdOf(d);
    const civil = Math.floor(jd + 0.5 + where.lon / 360);
    const today = sunDay(civil - 2451545, where);
    let jdn = civil;
    let from = civil - 0.5 - where.lon / 360;
    let to = from + 1;
    if (!today.polar) {
      if (jd >= today.set) {
        jdn = civil + 1;
        from = today.set;
        const next = sunDay(civil + 1 - 2451545, where);
        to = next.polar ? civil + 0.5 - where.lon / 360 + 1 : next.set;
      } else {
        const prev = sunDay(civil - 1 - 2451545, where);
        from = prev.polar ? civil - 0.5 - where.lon / 360 : prev.set;
        to = today.set;
      }
    }
    return { ...hijriOf(jdn), where, frac: Math.min(1, Math.max(0, (jd - from) / (to - from))), evening: jdn !== civil };
  }


  // The Hebrew calendar, by the fixed arithmetic of the molad (Wikipedia,
  // "Hebrew calendar" and "Molad"): a mean month of 29 days 12 hours 793
  // parts (1,080 parts to the hour), leap years 3, 6, 8, 11, 14, 17 and 19
  // of each 19, and the four postponements of Rosh Hashanah. The counting
  // follows Reingold and Dershowitz's Calendrical Calculations, checked
  // against ICU's Hebrew calendar. 1 Tishrei AM 1 is Monday 7 October
  // 3761 BC, Julian: Julian Day Number 347998. The day begins at sunset
  // at the place (Jerusalem unless the reader gives one).
  const JERUSALEM = { lat: 31.7767, lon: 35.2345, name: "Jerusalem" };
  const HEB_EPOCH = 347998;
  const hebLeap = (y) => mod(7 * y + 1, 19) < 7;
  const hebMonthsBefore = (y) => Math.floor((235 * y - 234) / 19); // lunations from Tishrei AM 1
  function hebElapsed(y) {
    const m = hebMonthsBefore(y);
    const d = 29 * m + Math.floor((12084 + 13753 * m) / 25920);
    return mod(3 * (d + 1), 7) < 3 ? d + 1 : d; // not on Sunday, Wednesday or Friday
  }
  function hebNewYear(y) {
    const a = hebElapsed(y - 1), b = hebElapsed(y), c = hebElapsed(y + 1);
    return HEB_EPOCH + b + (c - b === 356 ? 2 : b - a === 382 ? 1 : 0);
  }
  const hebYearLen = (y) => hebNewYear(y + 1) - hebNewYear(y);
  // Month names and lengths in the order of the year, from Tishrei.
  const hebNames = (y) => ["Tishrei", "Heshvan", "Kislev", "Tevet", "Shevat",
    ...(hebLeap(y) ? ["Adar I", "Adar II"] : ["Adar"]), "Nisan", "Iyar", "Sivan", "Tammuz", "Av", "Elul"];
  function hebMonths(y) {
    const len = hebYearLen(y) % 10; // 3, 4 or 5: deficient, regular, complete
    return [30, len === 5 ? 30 : 29, len === 3 ? 29 : 30, 29, 30, ...(hebLeap(y) ? [30] : []), 29, 30, 29, 30, 29, 30, 29];
  }
  const HE_DAYS = ["Yom Rishon", "Yom Sheni", "Yom Shlishi", "Yom Revi’i", "Yom Chamishi", "Yom Shishi", "Shabbat"];
  function hebOf(jdn) {
    let y = Math.floor((jdn - HEB_EPOCH) / 365.2468) + 1;
    while (hebNewYear(y) > jdn) y--;
    while (hebNewYear(y + 1) <= jdn) y++;
    let left = jdn - hebNewYear(y);
    const doy = left;
    const ms = hebMonths(y);
    let m = 0;
    while (left >= ms[m]) { left -= ms[m]; m++; }
    return { year: y, month: m, day: left + 1, doy, jdn, len: ms[m], name: hebNames(y)[m] };
  }
  // The molad of month m (from Tishrei) of year y, in days since the
  // start of the Hebrew Sunday (Saturday 6 pm) before the epoch, in
  // Jerusalem time: BaHaRaD, day 2, 5 hours, 204 parts, then whole mean months.
  const HEB_SUNDAY = 347996.25; // Julian date, Jerusalem time, of that Saturday 6 pm
  const hebMolad = (y, m) => 1 + (5 * 1080 + 204) / 25920 + (hebMonthsBefore(y) + m) * 765433 / 25920;

  // The Hebrew day holding d at a place: like the Hijri day, it turns at sunset.
  function sunsetDay(d, home) {
    const where = place(home);
    const jd = jdOf(d);
    const civil = Math.floor(jd + 0.5 + where.lon / 360);
    const today = sunDay(civil - 2451545, where);
    let jdn = civil;
    let from = civil - 0.5 - where.lon / 360;
    let to = from + 1;
    if (!today.polar) {
      if (jd >= today.set) {
        jdn = civil + 1;
        from = today.set;
        const next = sunDay(civil + 1 - 2451545, where);
        to = next.polar ? civil + 0.5 - where.lon / 360 + 1 : next.set;
      } else {
        const prev = sunDay(civil - 1 - 2451545, where);
        from = prev.polar ? civil - 0.5 - where.lon / 360 : prev.set;
        to = today.set;
      }
    }
    return { jdn, civil, where, today, frac: Math.min(1, Math.max(0, (jd - from) / (to - from))), evening: jdn !== civil };
  }
  function hebrew(d) {
    const s = sunsetDay(d, JERUSALEM);
    return { ...hebOf(s.jdn), where: s.where, frac: s.frac, evening: s.evening, today: s.today, civil: s.civil };
  }

  const readers = {
    decimal(d) {
      const s = localSeconds(d);
      const ds = Math.floor(s / 0.864); // decimal seconds since midnight
      const h = Math.floor(ds / 10000);
      return {
        main: `${h}:${pad(Math.floor(ds / 100) % 100)}:${pad(ds % 100)}`,
        sub: `decimal hour ${h + 1} of 10`,
        frac: s / DAY,
        utc: false,
      };
    },

    ke(d) {
      const k = localSeconds(d) / 864;
      const whole = Math.floor(k);
      const left = Math.ceil((1 - (k - whole)) * 864);
      return {
        main: `${whole} kè`,
        sub: `kè ${whole + 1} of 100 ends in ${Math.floor(left / 60)}m ${pad(left % 60)}s`,
        frac: k - whole,
        utc: false,
      };
    },

    hex(d) {
      const s = localSeconds(d);
      const u = Math.floor((s / DAY) * 65536);
      const x = u.toString(16).toUpperCase().padStart(4, "0");
      return {
        main: `${x[0]}_${x.slice(1, 3)}_${x[3]}`,
        sub: `.${x} of the day`,
        frac: s / DAY,
        utc: false,
      };
    },

    bells(d) {
      const n = bellCount(d);
      const h = d.getHours();
      let watch = WATCHES[0][1];
      for (const [start, name] of WATCHES) if (h >= start) watch = name;
      const into = (d.getMinutes() % 30) * 60 + d.getSeconds() + d.getMilliseconds() / 1000;
      return {
        main: `${n} bell${n === 1 ? "" : "s"}`,
        sub: `${strokes(n)}  ·  ${watch}`,
        frac: into / 1800,
        utc: false,
      };
    },

    julian(d) {
      const jd = d.getTime() / 86400000 + 2440587.5;
      return {
        main: jd.toFixed(5),
        sub: `MJD ${(jd - 2400000.5).toFixed(5)}`,
        frac: jd - Math.floor(jd),
        utc: true,
      };
    },

    unix(d) {
      const ms = d.getTime();
      const t = Math.floor(ms / 1000);
      const left = 2147483648 - t;
      const days = Math.floor(left / DAY);
      return {
        main: String(t),
        sub: left > 0 ? `32-bit overflow in ${days.toLocaleString("en")}d ${hms((left % DAY) / 3600)}` : "past the 32-bit overflow",
        frac: (ms % 1000) / 1000,
        utc: true,
      };
    },

    sidereal(d) {
      // USNO approximate GMST: D0 is days from J2000.0 to the previous
      // 0h UT, H the hours of UT since then. https://aa.usno.navy.mil/faq/GAST
      const jd = d.getTime() / 86400000 + 2440587.5;
      const jd0 = Math.floor(jd - 0.5) + 0.5;
      const h = (jd - jd0) * 24;
      const d0 = jd0 - 2451545.0;
      const t = (jd - 2451545.0) / 36525;
      let gmst = (6.697375 + 0.065709824279 * d0 + 1.0027379 * h + 0.0000258 * t * t) % 24;
      if (gmst < 0) gmst += 24;
      const lon = longitude();
      let st = gmst;
      let label = "Greenwich mean sidereal time";
      if (lon !== null) {
        st = (((gmst + lon / 15) % 24) + 24) % 24;
        label = `local mean sidereal time at ${Math.abs(lon)}° ${lon < 0 ? "W" : "E"}`;
      }
      return { main: hms(st), sub: label, frac: st / 24, utc: true };
    },
    temporal(d) {
      const where = place();
      const t = temporal(jdOf(d), where);
      const at = where.own ? "your place" : "Rome";
      if (t.polar) {
        return {
          main: t.polar === "day" ? "Sun up" : "Sun down",
          sub: `no rising or setting today at ${at}`,
          frac: 0,
          utc: false,
        };
      }
      return {
        main: `${t.half === "day" ? "Day" : "Night"} hour ${roman(t.hour)}`,
        sub: `an hour of ${minsec(t.len)}  ·  at ${at}`,
        frac: t.frac,
        utc: false,
      };
    },

    italian(d) {
      const where = place();
      const jd = jdOf(d);
      const it = since(jd, where, "night");
      const bab = since(jd, where, "day");
      const at = where.own ? "your place" : "Rome";
      if (it === null || bab === null) {
        return { main: "No count", sub: `no rising or setting today at ${at}`, frac: 0, utc: false };
      }
      const hm = (h) => `${Math.floor(h)}:${pad(Math.floor((h * 60) % 60))}`;
      return {
        main: `${hm(it)}:${pad(Math.floor((it * 3600) % 60))}`,
        sub: `hour ${Math.floor(it) + 1} from sunset  ·  Babylonian ${hm(bab)}  ·  ${at}`,
        frac: it - Math.floor(it),
        utc: false,
      };
    },

    japanese(d) {
      const where = place(TOKYO);
      const t = temporal(jdOf(d), where, 6);
      const at = where.own ? "your place" : "Tokyo";
      if (t.polar) {
        return {
          main: t.polar === "day" ? "Sun up" : "Sun down",
          sub: `no rising or setting today at ${at}`,
          frac: 0,
          utc: false,
        };
      }
      const [sign, char] = JP_SIGN[t.half][t.hour - 1];
      const part = Math.floor(t.frac * 4) + 1;
      return {
        main: `${JP_NUM[t.hour - 1]} · ${sign}`,
        sub: `${t.half}  ·  ${char} ${part}/4  ·  ${hourmin(t.len)} each  ·  ${at}`,
        frac: t.frac,
        utc: false,
      };
    },

    muhurta(d) {
      const where = place(UJJAIN);
      const t = temporal(jdOf(d), where, 15);
      const at = where.own ? "your place" : "Ujjain";
      if (t.polar) {
        return {
          main: t.polar === "day" ? "Sun up" : "Sun down",
          sub: `no rising or setting today at ${at}`,
          frac: 0,
          utc: false,
        };
      }
      const n = t.hour + (t.half === "night" ? 15 : 0);
      return {
        main: MUHURTAS[n - 1][0],
        sub: `${t.half} ${t.hour}/15 · ghaṭī ${t.frac < 0.5 ? 1 : 2} · ${Math.round(t.len * 1440)}m${where.own ? "" : " · Ujjain"}`,
        frac: t.frac,
        utc: false,
      };
    },

    // The Roman watches: the night from sunset to sunrise in four equal
    // vigiliae, each three of its twelve unequal hours.
    watches(d) {
      const where = place();
      const t = temporal(jdOf(d), where, 4);
      const at = where.own ? "your place" : "Rome";
      if (t.polar) {
        return {
          main: t.polar === "day" ? "Sun up" : "Sun down",
          sub: `no rising or setting today at ${at}`,
          frac: 0,
          utc: false,
        };
      }
      if (t.half === "day") {
        const left = Math.max(0, Math.round((t.end - jdOf(d)) * 1440));
        return {
          main: "Daylight",
          sub: `first watch in ${Math.floor(left / 60)}h ${pad(left % 60)}m  ·  at ${at}`,
          frac: (jdOf(d) - t.start) / (t.end - t.start),
          utc: false,
        };
      }
      const name = ["prima", "secunda", "tertia", "quarta"][t.hour - 1];
      return {
        main: `Vigilia ${name}`,
        sub: `watch ${["I", "II", "III", "IV"][t.hour - 1]} of IV  ·  ${hourmin(t.len)} each  ·  at ${at}`,
        frac: t.frac,
        utc: false,
      };
    },

    maya(d) {
      const n = mayaDays(d);
      const frac = localSeconds(d) / DAY;
      if (n < 0) return { main: "Before 13.0.0.0.0", sub: "the count had not begun", frac, utc: false };
      const { tz, haab } = calendarRound(n);
      return {
        main: longCount(n).join("."),
        sub: `${tz}  ·  ${haab}  ·  day ${n.toLocaleString("en")}`,
        frac,
        utc: false,
      };
    },

    republican(d) {
      const r = republican(d);
      const t = localSeconds(d) / DAY;
      if (!r) return { main: "Before Year I", sub: "the Republic dates from 22 September 1792", frac: t, utc: false };
      const an = `an ${roman(r.year)}`;
      if (r.month === 12) {
        const n = r.doy - 360;
        return {
          main: REP_FETES[n][0].replace(/^Fête d(e la |u |e l’|es )/, ""),
          sub: `${REP_FETES[n][0]}  ·  day ${n + 1} of ${r.sextile ? 6 : 5}  ·  ${an}`,
          frac: (n + t) / (r.sextile ? 6 : 5),
          utc: false,
        };
      }
      const [fr, en] = REP_NAMES[r.month][r.day - 1];
      return {
        main: `${r.day} ${REP_MONTHS[r.month]}`,
        sub: `${REP_DAYS[(r.day - 1) % 10]}  ·  ${fr}, ${en.toLowerCase()}  ·  ${an}`,
        frac: (((r.day - 1) % 10) + t) / 10,
        utc: false,
      };
    },

    egyptian(d) {
      const e = egyptian(d);
      const t = localSeconds(d) / DAY;
      const ne = e.year >= 1 ? `${e.year.toLocaleString("en")} NE` : `${(1 - e.year).toLocaleString("en")} before NE`;
      if (e.month === 12) {
        const n = e.doy - 360;
        return {
          main: `Epagomenal ${n + 1}`,
          sub: `birthday of ${EG_GODS[n]}  ·  ${ne}`,
          frac: (n + t) / 5,
          utc: false,
        };
      }
      const [season] = EG_SEASONS[Math.floor(e.month / 4)];
      return {
        main: `${e.day} ${EG_MONTHS[e.month]}`,
        sub: `${["I", "II", "III", "IV"][e.month % 4]} ${season} ${e.day}  ·  ${ne}`,
        frac: (((e.day - 1) % 10) + t) / 10,
        utc: false,
      };
    },

    coptic(d) {
      const c = coptic(d);
      const t = localSeconds(d) / DAY;
      if (c.year < 1) return { main: "Before AM 1", sub: "the era begins on 29 August 284, Julian", frac: t, utc: false };
      const len = c.month === 12 ? (copticLeap(c.year) ? 6 : 5) : 30;
      return {
        main: c.month === 12 ? `Epagomenal ${c.day}` : `${c.day} ${CO_MONTHS[c.month]}`,
        sub: `${c.year} AM  ·  Ethiopian ${c.day} ${ET_MONTHS[c.month]} ${c.year + 276}`,
        frac: (c.day - 1 + t) / len,
        utc: false,
      };
    },

    oldstyle(d) {
      const j = julian(d);
      const t = localSeconds(d) / DAY;
      const gap = julianGap(j);
      const days = (n) => `${n} day${n === 1 ? "" : "s"}`;
      const rel = gap > 0 ? `${days(gap)} behind` : gap < 0 ? `${days(-gap)} ahead` : "level";
      return {
        main: `${j.day} ${JU_MONTHS[j.month]}`,
        sub: `${julianYear(j.year)} Old Style  ·  ${rel}`,
        frac: (j.day - 1 + t) / julianMonthLen(j.year, j.month),
        utc: false,
      };
    },

    persian(d) {
      const p = persian(d);
      const t = localSeconds(d) / DAY;
      if (p.year < 1) return { main: "Before 1 SH", sub: "the era begins at the March equinox of 622", frac: t, utc: false };
      return {
        main: `${p.day} ${PE_MONTHS[p.month]}`,
        sub: `${p.year} SH · ${PE_DAYS[mod(p.jdn + 1, 7)]} · ${PE_SIGNS[p.month]}`, // single spaces: the longest overflowed the drawer
        frac: (p.day - 1 + t) / peMonthLen(p.month, p.leap),
        utc: false,
      };
    },

    saka(d) {
      const s = saka(d);
      const t = localSeconds(d) / DAY;
      if (s.year < 0) return { main: "Before the Śaka era", sub: "year 0 begins in March 78", frac: t, utc: false };
      return {
        main: `${s.day} ${IN_MONTHS[s.month]}`,
        sub: `${s.year} Śaka · ${IN_DAYS[mod(s.jdn + 1, 7)]} · ${IN_SIGNS[s.month]}`, // single spaces, as the Persian drawer's
        frac: (s.day - 1 + t) / sakaMonthLen(s.month, s.leap),
        utc: false,
      };
    },

    hijri(d) {
      const h = hijri(d);
      const at = h.where.own ? "your place" : "Mecca";
      const len = hijriMonthLen(h.year, h.month);
      if (h.year < 1) return { main: "Before AH 1", sub: "the era begins on 16 July 622, Julian", frac: h.frac, utc: false };
      return {
        main: `${h.day} ${HI_SHORT[h.month]}`,
        sub: `${h.year} AH  ·  ${HI_DAYS[mod(h.jdn + 1, 7)]}  ·  ${at}`,
        frac: (h.day - 1 + h.frac) / len,
        utc: false,
      };
    },

    hebrew(d) {
      const h = hebrew(d);
      const at = h.where.own ? "your place" : "Jerusalem";
      if (h.year < 1) return { main: "Before AM 1", sub: "the era begins on 7 October 3761 BC, Julian", frac: h.frac, utc: false };
      return {
        main: `${h.day} ${h.name}`,
        sub: `${h.year} AM  ·  ${HE_DAYS[mod(h.jdn + 1, 7)]}  ·  ${at}`,
        frac: (h.day - 1 + h.frac) / h.len,
        utc: false,
      };
    },

    moon(d) {
      const m = lunation(jdOf(d));
      const age = jdOf(d) - m.last;
      const mins = Math.floor(age * 1440);
      const lit = Math.round(((1 - Math.cos(m.e * rad)) / 2) * 100);
      return {
        main: `${Math.floor(mins / 1440)}d ${pad(Math.floor(mins / 60) % 24)}h ${pad(mins % 60)}m`,
        sub: `${phaseName(m.e)}  ·  ${lit}% lit`,
        frac: age / (m.next - m.last),
        utc: true,
      };
    },
  };

  const dials = Array.from(document.querySelectorAll("[data-clock]")).map((el) => ({
    el,
    read: readers[el.dataset.clock],
    main: el.querySelector(".dial-main"),
    sub: el.querySelector(".dial-sub"),
    bar: el.querySelector(".dial-bar span"),
    plain: el.querySelector(".dial-plain"),
  })).filter((x) => x.read);

  // The moment every dial reads: the present, or a fixed Date chosen on
  // the "one moment" page.
  let fixed = null;
  const current = () => (fixed ? new Date(fixed.getTime()) : new Date());

  function tick() {
    const now = current();
    for (const x of dials) {
      const r = x.read(now);
      if (x.main.textContent !== r.main) x.main.textContent = r.main;
      if (x.sub && x.sub.textContent !== r.sub) x.sub.textContent = r.sub;
      if (x.bar) x.bar.style.width = (r.frac * 100).toFixed(2) + "%";
      if (x.plain) x.plain.textContent = "Your clock reads " + ordinary(now, r.utc);
    }
  }

  if (dials.length) {
    tick();
    setInterval(tick, 100);
  }

  // Place boxes (longitude on the sidereal page, latitude and longitude on
  // the unequal-hours page), remembered in this browser only.
  for (const input of document.querySelectorAll("input[data-store]")) {
    const key = input.dataset.store;
    const max = Number(input.max);
    try {
      const saved = parseFloat(localStorage.getItem(key));
      if (Number.isFinite(saved)) input.value = saved;
    } catch (e) { /* blocked */ }
    input.addEventListener("input", () => {
      const v = parseFloat(input.value);
      try {
        if (input.value.trim() === "") localStorage.removeItem(key);
        else if (Number.isFinite(v) && Math.abs(v) <= max) localStorage.setItem(key, String(v));
      } catch (e) {
        /* storage blocked: the clocks keep their defaults */
      }
      tick();
      if (drawSun) drawSun();
      if (drawDay) drawDay();
    });
  }

  // Unequal-hours page: the day's sunrise and sunset, and the place used.
  const sunFacts = document.getElementById("sun-facts");
  // Add half a minute so the shown minute is rounded, not truncated.
  const clockTime = (jd) => dateOf(jd + 30 / 86400).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  const japan = sunFacts && sunFacts.dataset.place === "tokyo";
  const watch = sunFacts && sunFacts.dataset.kind === "watches";
  const india = sunFacts && sunFacts.dataset.place === "ujjain";
  const muList = document.getElementById("mu-list");
  const drawSun = sunFacts && (() => {
    const where = place(japan ? TOKYO : india ? UJJAIN : ROME);
    const t = temporal(jdOf(current()), where, japan ? 6 : india ? 15 : 12);
    const deg = (v, p, m) => `${Math.abs(v)}° ${v < 0 ? m : p}`;
    const at = `${deg(where.lat, "N", "S")}, ${deg(where.lon, "E", "W")}${where.own ? "" : ` (${where.name})`}`;
    let line;
    if (t.polar) line = `The Sun ${t.polar === "day" ? "stays up" : "stays down"} all day at ${at}, so there are no ${japan ? "Japanese hours" : watch ? "watches" : india ? "muhūrtas" : "unequal hours"}`;
    else {
      const other = t.half === "day" ? "Sunset" : "Sunrise";
      line = `${t.half === "day" ? "Sunrise was" : "Sunset was"} ${clockTime(t.start)}, ${other.toLowerCase()} at ${clockTime(t.end)} by your clock  ·  ${at}`;
    }
    if (sunFacts.textContent !== line) sunFacts.textContent = line;
    if (muList) drawMuhurtas(t);
  });

  // Muhūrta page: all thirty, from the last sunrise (or, at night, the
  // sunrise before the sunset just past) with the clock time each begins.
  function drawMuhurtas(t) {
    let html = "";
    if (!t.polar) {
      // The day half before this night, or this day itself.
      const now = jdOf(current());
      const dayT = t.half === "day" ? t : temporal(t.start - 0.01, place(UJJAIN), 15);
      const nightT = t.half === "night" ? t : temporal(t.end + 0.01, place(UJJAIN), 15);
      const halves = [["day", dayT], ["night", nightT]];
      for (const [half, h] of halves) {
        html += `<li class="mu-half"><span>${half === "day" ? "Sunrise to sunset" : "Sunset to sunrise"}</span><span>${h.polar ? "" : `${Math.round(h.len * 1440)} min each`}</span></li>`;
        for (let k = 0; k < 15; k++) {
          const n = k + (half === "night" ? 15 : 0);
          const from = h.polar ? null : h.start + k * h.len;
          const cur = !h.polar && now >= from && now < from + h.len;
          const [name, gloss] = MUHURTAS[n];
          html += `<li class="${cur ? "today" : ""}${n === 28 ? " mu-brahma" : ""}"><span class="mu-no">${n + 1}</span><span class="mu-name">${name}<small>${gloss}</small></span><span class="mu-at">${from === null ? "" : clockTime(from)}</span></li>`;
        }
      }
    }
    if (muList.innerHTML !== html) muList.innerHTML = html;
  }
  if (drawSun) {
    drawSun();
    setInterval(drawSun, 30000);
  }

  // Maya page: the count drawn in bar-and-dot numerals, highest place at
  // the top as on the monuments: a dot is one, a bar five, a shell zero.
  const glyphs = document.getElementById("maya-glyphs");
  if (glyphs) {
    const numeral = (v) => {
      if (v === 0) {
        return '<svg viewBox="0 0 60 40" aria-hidden="true"><ellipse class="g-shell" cx="30" cy="20" rx="24" ry="12"/>' +
          '<path class="g-line" d="M14 18 Q30 10 46 18 M14 24 Q30 30 46 24"/></svg>';
      }
      const bars = Math.floor(v / 5);
      const dots = v % 5;
      const h = (dots ? 12 : 0) + bars * 12 + 4;
      let g = "";
      let y = 4;
      if (dots) {
        const gap = 11;
        const x0 = 30 - ((dots - 1) * gap) / 2;
        for (let i = 0; i < dots; i++) g += `<circle class="g-mark" cx="${x0 + i * gap}" cy="${y + 4}" r="4"/>`;
        y += 12;
      }
      for (let i = 0; i < bars; i++) { g += `<rect class="g-mark" x="6" y="${y}" width="48" height="8" rx="2"/>`; y += 12; }
      return `<svg viewBox="0 0 60 ${h}" aria-hidden="true">${g}</svg>`;
    };
    let shown = null;
    const drawGlyphs = () => {
      const n = mayaDays(current());
      if (n === shown) return;
      shown = n;
      if (n < 0) { glyphs.innerHTML = ""; return; }
      const lc = longCount(n);
      glyphs.innerHTML = PLACES.map(([name, size], i) =>
        `<li><span class="g-num">${numeral(lc[i] % 20)}</span><span class="g-val">${lc[i]}</span>` +
        `<span class="g-name">${name}<small>${size.toLocaleString("en")} day${size === 1 ? "" : "s"}</small></span></li>`).join("");
      glyphs.setAttribute("aria-label", `${lc.join(".")}: ` + PLACES.map(([name], i) => `${lc[i]} ${name}`).join(", "));
    };
    drawGlyphs();
    setInterval(drawGlyphs, 1000);
  }

  // Republican page: the ten days of the current décade with their rural
  // names (or the complementary days), today's marked.
  const decade = document.getElementById("rep-decade");
  if (decade) {
    let shown = null;
    const drawDecade = () => {
      const r = republican(current());
      const key = r ? `${r.year}-${r.doy}` : "none";
      if (key === shown) return;
      shown = key;
      if (!r) { decade.innerHTML = ""; return; }
      let rows;
      if (r.month === 12) {
        rows = REP_FETES.slice(0, r.sextile ? 6 : 5).map(([fr, en], i) =>
          [i + 360 === r.doy, `${i + 1}`, fr, `Celebration of ${en}`]);
      } else {
        const first = Math.floor((r.day - 1) / 10) * 10;
        rows = REP_DAYS.map((name, i) => {
          const [fr, en] = REP_NAMES[r.month][first + i];
          return [first + i + 1 === r.day, `${first + i + 1} · ${name}`, fr, en];
        });
      }
      decade.innerHTML = rows.map(([now, n, fr, en]) =>
        `<li${now ? ' class="today" aria-current="date"' : ""}><span class="d-n">${n}</span><span class="d-fr" lang="fr">${fr}</span><span class="d-en">${en}</span></li>`).join("");
      decade.setAttribute("aria-label", r.month === 12 ? "The complementary days" :
        `Décade ${["I", "II", "III"][Math.floor((r.day - 1) / 10)]} of ${REP_MONTHS[r.month]}`);
    };
    drawDecade();
    setInterval(drawDecade, 1000);
  }

  // Egyptian page: the wandering year as a strip of twelve months and the
  // epagomenal days, today's marked, and where 1 Thoth falls by the
  // reader's own calendar.
  const egYear = document.getElementById("eg-year");
  if (egYear) {
    const egFacts = document.getElementById("eg-facts");
    let shown = null;
    const civil = (jdn) => new Date((jdn - 2440588) * 86400000)
      .toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
    const drawYear = () => {
      const e = egyptian(current());
      if (e.jdn === shown) return;
      shown = e.jdn;
      const parts = EG_MONTHS.map((m, i) => [m, ["I", "II", "III", "IV"][i % 4], 30, `s${Math.floor(i / 4)}`])
        .concat([["Epagomenal", "5", 5, "s3"]]);
      const seasons = EG_SEASONS.map(([n, g]) => `<li class="eg-season" style="flex-grow:120"><span>${n}</span> <small>${g}</small></li>`).join("") +
        '<li class="eg-season" style="flex-grow:5"></li>';
      egYear.innerHTML = `<li class="eg-row"><ol>${seasons}</ol></li><li class="eg-row"><ol>` + parts.map(([m, lab, len, cls], i) => {
        const now = i === e.month;
        const mark = now ? `<i class="eg-now" style="width:${((i === 12 ? e.doy - 359 : e.day) / len * 100).toFixed(1)}%"></i>` : "";
        return `<li class="${cls}${now ? " today" : ""}" style="flex-grow:${len}"${now ? ' aria-current="date"' : ""}>${mark}<span class="eg-m">${m}</span><span class="eg-s">${lab}</span></li>`;
      }).join("") + "</ol></li>";
      egYear.setAttribute("aria-label", `The Egyptian year, ${e.month === 12 ? `epagomenal day ${e.doy - 359}` : `${e.day} ${EG_MONTHS[e.month]}`} marked`);
      const start = e.jdn - e.doy;
      egFacts.textContent = `This year began on ${civil(start)}; the next 1 Thoth is ${civil(start + 365)}.`;
    };
    drawYear();
    setInterval(drawYear, 1000);
  }

  // Coptic page: the year as a strip of thirteen months with today's
  // marked, this year's Neyrouz and Christmas, and the dates the browser's
  // own Coptic and Ethiopian calendars give.
  const coYear = document.getElementById("co-year");
  if (coYear) {
    const coFacts = document.getElementById("co-facts");
    const coOthers = document.getElementById("co-others");
    const civil = (jdn) => new Date((jdn - 2440588) * 86400000)
      .toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
    const browser = (cal, jdn) => {
      try {
        const f = new Intl.DateTimeFormat(`en-GB-u-ca-${cal}`, { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" });
        if (f.resolvedOptions().calendar !== cal) return null;
        return f.formatToParts(new Date((jdn - 2440588) * 86400000))
          .filter((x) => x.type === "day" || x.type === "month" || x.type === "year").map((x) => x.value).join(" ");
      } catch (e) {
        return null;
      }
    };
    let shown = null;
    const drawCoptic = () => {
      const c = coptic(current());
      if (c.jdn === shown) return;
      shown = c.jdn;
      if (c.year < 1) {
        coYear.innerHTML = "";
        coFacts.textContent = "The Era of the Martyrs begins on 29 August 284, Julian.";
        coOthers.textContent = "";
        return;
      }
      const leap = copticLeap(c.year);
      const parts = CO_MONTHS.map((m, i) => [i === 12 ? "Little" : m, i === 12 ? (leap ? "6" : "5") : ["I", "II", "III", "IV"][i % 4], i === 12 ? (leap ? 6 : 5) : 30, `s${Math.floor(i / 4)}`]);
      const seasons = EG_SEASONS.map(([n, g]) => `<li class="eg-season" style="flex-grow:120"><span>${n}</span> <small>${g}</small></li>`).join("") +
        '<li class="eg-season" style="flex-grow:5"></li>';
      coYear.innerHTML = `<li class="eg-row"><ol>${seasons}</ol></li><li class="eg-row"><ol>` + parts.map(([m, lab, len, cls], i) => {
        const now = i === c.month;
        const mark = now ? `<i class="eg-now" style="width:${(c.day / len * 100).toFixed(1)}%"></i>` : "";
        return `<li class="${cls}${now ? " today" : ""}" style="flex-grow:${len}"${now ? ' aria-current="date"' : ""}>${mark}<span class="eg-m">${m}</span><span class="eg-s">${lab}</span></li>`;
      }).join("") + "</ol></li>";
      coYear.setAttribute("aria-label", `The Coptic year ${c.year}, ${c.day} ${CO_MONTHS[c.month]} marked`);
      const start = copticStart(c.year);
      const next = copticStart(c.year + 1);
      const xmas = start + 3 * 30 + 28;
      coFacts.textContent = `This year, ${c.year} AM, began on ${civil(start)}; ${leap ? "it is a leap year, so the little month has six days, and" : "its little month has five days, and"} the next Neyrouz is ${civil(next)}. Christmas, 29 Koiak, ${xmas < c.jdn ? "fell" : xmas === c.jdn ? "is today," : "falls"} on ${civil(xmas)}. In the Ethiopian calendar this is the year ${c.year + 276}, a year of ${ET_EVANGELISTS[mod(c.year, 4)]}.`;
      const bc = browser("coptic", c.jdn);
      const be = browser("ethiopic", c.jdn);
      coOthers.textContent = bc && be ? `For ${civil(c.jdn)}, your browser’s own calendars give ${bc} (Coptic) and ${be} (Ethiopian).` : "";
    };
    drawCoptic();
    setInterval(drawCoptic, 1000);
  }

  // Julian page: this Gregorian month as a grid of weeks, each day with
  // its Julian date beneath, today marked; the gap and when it next grows;
  // and this year's Christmas and Easter by the Julian reckoning.
  const juMonth = document.getElementById("ju-month");
  if (juMonth) {
    const juFacts = document.getElementById("ju-facts");
    const juFeasts = document.getElementById("ju-feasts");
    const civil = (jdn) => {
      const u = new Date((jdn - 2440588) * 86400000);
      const y = u.getUTCFullYear();
      return `${u.getUTCDate()} ${JU_MONTHS[u.getUTCMonth()]} ${y > 0 ? y : `${1 - y} BC`}`;
    };
    const oldStyle = (j) => `${j.day} ${JU_MONTHS[j.month]} ${julianYear(j.year)}`;
    const days = (n) => `${n} day${n === 1 ? "" : "s"}`;
    let shown = null;
    const drawJulian = () => {
      const now = current();
      const jdn = localJDN(now);
      if (jdn === shown) return;
      shown = jdn;
      const y = now.getFullYear();
      const m = now.getMonth();
      const first = gregorianJDN(y, m, 1);
      const len = gregorianJDN(y, m + 1, 1) - first;
      const lead = mod(first, 7); // Monday first: JDN mod 7 is 0 on a Monday
      let cells = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((w) => `<li class="ju-wd" aria-hidden="true">${w}</li>`).join("");
      for (let i = 0; i < lead; i++) cells += '<li class="ju-pad" aria-hidden="true"></li>';
      for (let i = 0; i < len; i++) {
        const j = julianOf(first + i);
        const today = first + i === jdn;
        const jl = j.day === 1 || i === 0 ? `${j.day} ${JU_MONTHS[j.month].slice(0, 3)}` : String(j.day);
        cells += `<li${today ? ' class="today" aria-current="date"' : ""}${j.day === 1 ? ' data-first=""' : ""}><span class="ju-g">${i + 1}</span><span class="ju-j">${jl}</span></li>`;
      }
      juMonth.innerHTML = cells;
      juMonth.setAttribute("aria-label", `${JU_MONTHS[m]} ${y} with the Julian date of each day`);
      const j = julianOf(jdn);
      const gap = julianGap(j);
      // The gap grows after each Julian 29 February of a century year that
      // the Gregorian calendar keeps common; find the next one.
      let c = Math.floor(j.year / 100) * 100;
      if (julianJDN(c, 2, 1) <= jdn) c += 100;
      while (mod(c, 400) === 0) c += 100;
      const grows = julianJDN(c, 2, 1);
      const rel = gap > 0 ? `${days(gap)} behind the Gregorian` : gap < 0 ? `${days(-gap)} ahead of the Gregorian` : "level with the Gregorian";
      juFacts.textContent = `Today, ${civil(jdn)}, is ${oldStyle(j)} by the Julian calendar, ${rel}. The gap grows by a day on ${civil(grows)}, when the Julian calendar reaches 1 March ${julianYear(c)} after a 29 February the Gregorian calendar leaves out.`;
      const xmas = julianJDN(j.year, 11, 25);
      const prevXmas = julianJDN(j.year - 1, 11, 25);
      const [em, ed] = julianEaster(j.year);
      const easter = julianJDN(j.year, em, ed);
      const verb = (x) => (x < jdn ? "fell" : x === jdn ? "is today," : "falls");
      const lastX = xmas >= jdn ? prevXmas : xmas;
      const nextX = xmas >= jdn ? xmas : julianJDN(j.year + 1, 11, 25);
      juFeasts.textContent = j.year < 1 ? "" : `Easter by the Julian reckoning ${verb(easter)} on ${ed} ${JU_MONTHS[em]} Old Style this year, ${civil(easter)}. Christmas, 25 December Old Style, ${nextX === jdn ? "is today" : `last fell on ${civil(lastX)} and next falls on ${civil(nextX)}`}.`;
    };
    drawJulian();
    setInterval(drawJulian, 1000);
  }

  // Hijri page: the twelve months of this tabular year with today's
  // marked, the sunset that turned the day, and, where the browser knows
  // them, the dates its own Islamic calendars give for the same civil day.
  // Persian page: the year as a strip of twelve months under the four
  // seasons, today's marked, this year's and next year's Nowruz with the
  // equinox by Iran Standard Time, and the browser's own Persian date.
  const peYear = document.getElementById("pe-year");
  if (peYear) {
    const peFacts = document.getElementById("pe-facts");
    const peOthers = document.getElementById("pe-others");
    const civil = (jdn) => new Date((jdn - 2440588) * 86400000)
      .toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
    const iran = (g) => {
      const t = marchEquinox(g) + IRST + 0.5;
      const mins = Math.round(mod(t, 1) * 1440);
      const day = Math.floor(t) + (mins === 1440 ? 1 : 0);
      const hm = mod(mins, 1440);
      return `${String(Math.floor(hm / 60)).padStart(2, "0")}:${String(hm % 60).padStart(2, "0")} on ${civil(day).replace(/ \d+$/, "")}`;
    };
    const other = (jdn) => {
      try {
        const f = new Intl.DateTimeFormat("en-u-ca-persian", { timeZone: "UTC", day: "numeric", month: "numeric", year: "numeric" });
        if (f.resolvedOptions().calendar !== "persian") return null;
        const q = Object.fromEntries(f.formatToParts(new Date((jdn - 2440588) * 86400000)).map((x) => [x.type, x.value]));
        const m = parseInt(q.month, 10);
        return m >= 1 && m <= 12 ? `${parseInt(q.day, 10)} ${PE_MONTHS[m - 1]} ${parseInt(q.year, 10)}` : null;
      } catch (e) {
        return null;
      }
    };
    const SEASONS = ["Spring", "Summer", "Autumn", "Winter"];
    let shown = null;
    const drawPersian = () => {
      const p = persian(current());
      if (p.jdn === shown) return;
      shown = p.jdn;
      if (p.year < 1) {
        peYear.innerHTML = "";
        peFacts.textContent = "The era begins at the March equinox of 622.";
        peOthers.textContent = "";
        return;
      }
      const seasons = SEASONS.map((n, i) => `<li class="eg-season" style="flex-grow:${i < 2 ? 93 : i === 2 ? 90 : p.leap ? 90 : 89}"><span>${n}</span></li>`).join("");
      peYear.innerHTML = `<li class="eg-row"><ol>${seasons}</ol></li><li class="eg-row"><ol>` + PE_MONTHS.map((m, i) => {
        const len = peMonthLen(i, p.leap);
        const now = i === p.month;
        const mark = now ? `<i class="eg-now" style="width:${(p.day / len * 100).toFixed(1)}%"></i>` : "";
        return `<li class="${now ? "today" : ""}" style="flex-grow:${len}"${now ? ' aria-current="date"' : ""}>${mark}<span class="eg-m">${m}</span><span class="eg-s">${len}</span></li>`;
      }).join("") + "</ol></li>";
      peYear.setAttribute("aria-label", `The months of ${p.year} SH, ${p.day} ${PE_MONTHS[p.month]} marked`);
      const next = nowruz(p.g + 1);
      peFacts.textContent = `This year, ${p.year} SH, began on ${civil(p.start)}: the equinox fell at ${iran(p.g)}, Iran time, ${Math.floor(marchEquinox(p.g) + IRST + 0.5) === p.start ? "before noon" : "after noon, so the year began the next day"}. ${p.leap ? "It is a leap year, so Esfand has 30 days." : "It is a common year, so Esfand has 29 days."} The next Nowruz is ${civil(next)}; the equinox falls at ${iran(p.g + 1)}, Iran time.`;
      const b = other(p.jdn);
      peOthers.textContent = b ? `For ${civil(p.jdn)}, your browser’s own Persian calendar gives ${b}${b === `${p.day} ${PE_MONTHS[p.month]} ${p.year}` ? ", the same" : ", which differs; this clock follows the equinox"}.` : "";
    };
    drawPersian();
    setInterval(drawPersian, 1000);
  }

  // Śaka page: the year as a strip of twelve months, each labelled with
  // the Gregorian date it begins on, today's marked; this year's and next
  // year's 1 Chaitra; and the browser's own Indian date.
  const inYear = document.getElementById("in-year");
  if (inYear) {
    const inFacts = document.getElementById("in-facts");
    const inOthers = document.getElementById("in-others");
    const civil = (jdn) => new Date((jdn - 2440588) * 86400000)
      .toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
    const short = (jdn) => {
      const u = new Date((jdn - 2440588) * 86400000);
      return `${u.getUTCDate()} ${JU_MONTHS[u.getUTCMonth()].slice(0, 3)}`;
    };
    const other = (jdn) => {
      try {
        const f = new Intl.DateTimeFormat("en-u-ca-indian", { timeZone: "UTC", day: "numeric", month: "numeric", year: "numeric" });
        if (f.resolvedOptions().calendar !== "indian") return null;
        const q = Object.fromEntries(f.formatToParts(new Date((jdn - 2440588) * 86400000)).map((x) => [x.type, x.value]));
        const m = parseInt(q.month, 10);
        return m >= 1 && m <= 12 ? `${parseInt(q.day, 10)} ${IN_MONTHS[m - 1]} ${parseInt(q.year, 10)}` : null;
      } catch (e) {
        return null;
      }
    };
    let shown = null;
    const drawSaka = () => {
      const s = saka(current());
      if (s.jdn === shown) return;
      shown = s.jdn;
      if (s.year < 0) {
        inYear.innerHTML = "";
        inFacts.textContent = "The Śaka era’s year 0 begins in March 78.";
        inOthers.textContent = "";
        return;
      }
      let at = s.start;
      inYear.innerHTML = '<li class="eg-row"><ol>' + IN_MONTHS.map((m, i) => {
        const len = sakaMonthLen(i, s.leap);
        const begins = at;
        at += len;
        const now = i === s.month;
        const mark = now ? `<i class="eg-now" style="width:${(s.day / len * 100).toFixed(1)}%"></i>` : "";
        return `<li class="${now ? "today" : ""}" style="flex-grow:${len}"${now ? ' aria-current="date"' : ""}>${mark}<span class="eg-m">${m}</span><span class="eg-s in-d">${short(begins).replace(" ", "<br>")}</span></li>`;
      }).join("") + "</ol></li>";
      inYear.setAttribute("aria-label", `The months of ${s.year} Śaka with the dates they begin, ${s.day} ${IN_MONTHS[s.month]} marked`);
      const next = chaitra(s.g + 1);
      const monthStart = s.jdn - s.day + 1;
      inFacts.textContent = `This year, ${s.year} Śaka, began on ${civil(s.start)}. ${s.leap ? `It is a leap year, because ${s.g} is, so Chaitra has 31 days and began on 21 March.` : `It is a common year, because ${s.g} is, so Chaitra has 30 days and began on 22 March.`} This month, ${IN_MONTHS[s.month]}, began on ${civil(monthStart)} and has ${sakaMonthLen(s.month, s.leap)} days. The next year, ${s.year + 1} Śaka, begins on ${civil(next)}.`;
      const b = other(s.jdn);
      inOthers.textContent = b ? `For ${civil(s.jdn)}, your browser’s own Indian calendar gives ${b}${b === `${s.day} ${IN_MONTHS[s.month]} ${s.year}` ? ", the same" : ", which differs"}.` : "";
    };
    drawSaka();
    setInterval(drawSaka, 1000);
  }

  const hiYear = document.getElementById("hi-year");
  if (hiYear) {
    const hiFacts = document.getElementById("hi-facts");
    const hiOthers = document.getElementById("hi-others");
    const civil = (jdn) => new Date((jdn - 2440588) * 86400000)
      .toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
    const other = (cal, jdn) => {
      try {
        const f = new Intl.DateTimeFormat(`en-u-ca-${cal}`, { timeZone: "UTC", day: "numeric", month: "numeric", year: "numeric" });
        if (f.resolvedOptions().calendar !== cal) return null;
        const p = Object.fromEntries(f.formatToParts(new Date((jdn - 2440588) * 86400000)).map((x) => [x.type, x.value]));
        const m = parseInt(p.month, 10);
        return m >= 1 && m <= 12 ? `${parseInt(p.day, 10)} ${HI_SHORT[m - 1]} ${parseInt(p.year, 10)}` : null;
      } catch (e) {
        return null;
      }
    };
    let shown = null;
    const drawHijri = () => {
      const now = current();
      const h = hijri(now);
      const at = h.where.own ? "your place" : "Mecca";
      const today = sunDay(Math.floor(jdOf(now) + 0.5 + h.where.lon / 360) - 2451545, h.where);
      const sunset = today.polar ? `The Sun does not set today at ${at}, so the day turns at midnight there.`
        : `Sunset at ${at}: ${clockTime(today.set)} by your clock. ${h.evening ? `The day of ${h.day} ${HI_SHORT[h.month]} began then.` : `Then the day of ${hijriOf(h.jdn + 1).day} ${HI_SHORT[hijriOf(h.jdn + 1).month]} begins.`}`;
      const key = `${h.jdn}|${sunset}`;
      if (key === shown) return;
      shown = key;
      if (h.year < 1) {
        hiYear.innerHTML = "";
        hiFacts.textContent = sunset;
        hiOthers.textContent = "";
        return;
      }
      hiYear.innerHTML = '<li class="eg-row"><ol>' + HI_SHORT.map((m, i) => {
        const len = hijriMonthLen(h.year, i);
        const now = i === h.month;
        const mark = now ? `<i class="eg-now" style="width:${((h.day - 1 + h.frac) / len * 100).toFixed(1)}%"></i>` : "";
        const sacred = i === 0 || i === 6 || i === 10 || i === 11;
        return `<li class="${sacred ? "hi-sacred" : ""}${now ? " today" : ""}" style="flex-grow:${len}"${now ? ' aria-current="date"' : ""}>${mark}<span class="eg-m">${m}</span><span class="eg-s">${len}</span></li>`;
      }).join("") + "</ol></li>";
      hiYear.setAttribute("aria-label", `The months of ${h.year} AH, ${h.day} ${HI_MONTHS[h.month]} marked`);
      const start = h.jdn - h.doy;
      const len = hijriYearLen(h.year);
      hiFacts.textContent = `${sunset} This year, ${h.year} AH, has ${len} days${len === 355 ? ", a leap year" : ""}; it began on the evening of ${civil(start - 1)}, and 1 Muharram ${h.year + 1} begins on the evening of ${civil(start + len - 1)}.`;
      const civilDay = Math.floor(jdOf(now) + 0.5 + h.where.lon / 360);
      const uq = other("islamic-umalqura", civilDay);
      const tab = other("islamic-civil", civilDay);
      hiOthers.textContent = uq ? `For the daylight hours of ${civil(civilDay)}, your browser’s calendars give ${tab ? `${tab} by this table and ` : ""}${uq} by Umm al-Qura, Saudi Arabia’s calendar.` : "";
    };
    drawHijri();
    setInterval(drawHijri, 1000);
  }

  // Hebrew page: the months of this year with today's marked, the sunset
  // that turns the day, the next molad, and the browser's own Hebrew date.
  const heYear = document.getElementById("he-year");
  if (heYear) {
    const heFacts = document.getElementById("he-facts");
    const heMolad = document.getElementById("he-molad");
    const heOthers = document.getElementById("he-others");
    const civil = (jdn) => new Date((jdn - 2440588) * 86400000)
      .toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
    const KIND = { 3: "deficient", 4: "regular", 5: "complete" };
    const browser = (jdn) => {
      try {
        const f = new Intl.DateTimeFormat("en-u-ca-hebrew", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" });
        if (f.resolvedOptions().calendar !== "hebrew") return null;
        return f.format(new Date((jdn - 2440588) * 86400000));
      } catch (e) {
        return null;
      }
    };
    let shown = null;
    const drawHebrew = () => {
      const now = current();
      const h = hebrew(now);
      const at = h.where.own ? "your place" : "Jerusalem";
      const tomorrow = hebOf(h.jdn + 1);
      const sunset = h.today.polar ? `The Sun does not set today at ${at}, so the day turns at midnight there.`
        : `Sunset at ${at}: ${clockTime(h.today.set)} by your clock. ${h.evening ? `The day of ${h.day} ${h.name} began then.` : `Then the day of ${tomorrow.day} ${tomorrow.name} begins.`}`;
      const key = `${h.jdn}|${sunset}`;
      if (key === shown) return;
      shown = key;
      if (h.year < 1) {
        heYear.innerHTML = "";
        heFacts.textContent = sunset;
        heMolad.textContent = heOthers.textContent = "";
        return;
      }
      const names = hebNames(h.year);
      const lens = hebMonths(h.year);
      const leap = hebLeap(h.year);
      heYear.innerHTML = '<li class="eg-row"><ol>' + names.map((m, i) => {
        const today = i === h.month;
        const mark = today ? `<i class="eg-now" style="width:${((h.day - 1 + h.frac) / lens[i] * 100).toFixed(1)}%"></i>` : "";
        return `<li class="${leap && i === 5 ? "he-leap" : ""}${today ? " today" : ""}" style="flex-grow:${lens[i]}"${today ? ' aria-current="date"' : ""}>${mark}<span class="eg-m">${m}</span><span class="eg-s">${lens[i]}</span></li>`;
      }).join("") + "</ol></li>";
      heYear.setAttribute("aria-label", `The months of ${h.year} AM, ${h.day} ${h.name} marked`);
      const start = h.jdn - h.doy;
      const len = hebYearLen(h.year);
      const cycle = mod(h.year - 1, 19) + 1;
      heFacts.textContent = `${sunset} This year, ${h.year} AM, is year ${cycle} of its 19-year cycle, a ${KIND[len % 10]} ${leap ? "leap " : ""}year of ${len} days; it began on the evening of ${civil(start - 1)}, and Rosh Hashanah ${h.year + 1} begins on the evening of ${civil(start + len - 1)}.`;
      // The molad of the next month (of Tishrei next year after Elul).
      const ny = h.month + 1 < names.length ? h.year : h.year + 1;
      const nm = h.month + 1 < names.length ? h.month + 1 : 0;
      const t = hebMolad(ny, nm);
      const parts = Math.round((t - Math.floor(t)) * 25920);
      const hrs = Math.floor(parts / 1080);
      const p = parts % 1080;
      const clock = (hrs + 18) % 24;
      const jdLocal = HEB_SUNDAY + t;
      const day = Math.floor(jdLocal + 0.5);
      heMolad.textContent = `The molad of ${hebNames(ny)[nm]} ${ny}: ${HE_DAYS[mod(Math.floor(t), 7)]}, ${hrs} hours and ${p} parts after 6 pm; that is ${pad(clock)}:${pad(Math.floor(p / 18))} and ${p % 18} parts on ${civil(day)}, Jerusalem time.`;
      const b = browser(h.civil);
      heOthers.textContent = b ? `For the daylight hours of ${civil(h.civil)}, your browser’s own Hebrew calendar gives ${b}.` : "";
    };
    drawHebrew();
    setInterval(drawHebrew, 1000);
  }

  // Moon page: draw the lit part of the disc and name the next phases.
  // Seen from the north the waxing moon is lit on the right; the button
  // mirrors it for the southern hemisphere, remembered in this browser.
  const moonFace = document.getElementById("moon-lit");
  if (moonFace) {
    const svg = document.getElementById("moon-face");
    const facts = document.getElementById("moon-facts");
    const flip = document.getElementById("moon-flip");
    let south = false;
    try { south = localStorage.getItem("coc-south") === "1"; } catch (e) { /* blocked */ }
    const when = (jd) => dateOf(jd).toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
    const drawMoon = () => {
      const m = lunation(jdOf(current()));
      const r = 50;
      const rx = (r * Math.abs(Math.cos(m.e * rad))).toFixed(2);
      const waxing = m.e < 180;
      const crescent = Math.cos(m.e * rad) > 0;
      // Lit limb as a half circle, then back along the terminator.
      const limb = waxing ? 1 : 0;
      const term = waxing === crescent ? 0 : 1;
      moonFace.setAttribute("d", `M0,${-r} A${r},${r} 0 0 ${limb} 0,${r} A${rx},${r} 0 0 ${term} 0,${-r} Z`);
      svg.style.transform = south ? "scaleX(-1)" : "";
      if (flip) flip.textContent = south ? "Show it as seen from the north" : "Show it as seen from the south";
      const next = (m.full ? `Full moon ${when(m.full)}, new moon ` : "New moon ") + when(m.next);
      const line = `${next}, your time  ·  lunation ${m.no}`;
      if (facts.textContent !== line) facts.textContent = line;
    };
    drawMoon();
    setInterval(drawMoon, 60000);
    if (flip) {
      flip.addEventListener("click", () => {
        south = !south;
        try { localStorage.setItem("coc-south", south ? "1" : "0"); } catch (e) { /* blocked */ }
        drawMoon();
      });
    }
  }

  // One-moment page: stop every dial at a chosen date and time. The
  // moment is kept in the address (#2026-11-03T06:00:00Z) so it can be
  // returned to; nothing is stored or sent.
  const momentInput = document.getElementById("moment");
  if (momentInput) {
    const utcBox = document.getElementById("moment-utc");
    const said = document.getElementById("moment-said");
    const nowButton = document.getElementById("moment-now");
    const fields = (d, utc) => {
      const g = (k) => d[(utc ? "getUTC" : "get") + k]();
      return `${pad(g("FullYear"), 4)}-${pad(g("Month") + 1)}-${pad(g("Date"))}T${pad(g("Hours"))}:${pad(g("Minutes"))}:${pad(g("Seconds"))}`;
    };
    const long = { weekday: "short", year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" };
    const show = () => {
      if (!fixed) {
        said.textContent = "Showing the present moment, live.";
        return;
      }
      const u = fixed.toLocaleString("en-GB", { ...long, timeZone: "UTC" });
      const l = fixed.toLocaleString("en-GB", long);
      said.textContent = u === l ? `Stopped at ${u}, UTC and your time.` : `Stopped at ${l} your time, which is ${u} UTC.`;
    };
    const setHash = (h) => {
      try { history.replaceState(null, "", h ? "#" + h : location.pathname); } catch (e) { /* ignore */ }
    };
    const fix = (d, keepInput) => {
      if (!d || Number.isNaN(d.getTime())) return;
      fixed = d;
      if (!keepInput) momentInput.value = fields(d, utcBox.checked);
      setHash(fields(d, true) + "Z");
      show();
      tick();
    };
    const fromInput = () => {
      const v = momentInput.value;
      if (!v) return;
      const full = v.length === 16 ? v + ":00" : v;
      const d = new Date(full + (utcBox.checked ? "Z" : ""));
      fix(d, true);
    };
    momentInput.addEventListener("change", fromInput);
    momentInput.addEventListener("input", fromInput);
    utcBox.addEventListener("change", () => {
      if (fixed) momentInput.value = fields(fixed, utcBox.checked);
    });
    nowButton.addEventListener("click", () => {
      fixed = null;
      momentInput.value = "";
      setHash("");
      show();
      tick();
    });
    for (const b of document.querySelectorAll("button[data-at]")) {
      b.addEventListener("click", () => fix(new Date(b.dataset.at)));
    }
    const fromHash = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?Z$/.test(h)) fix(new Date(h));
    };
    window.addEventListener("hashchange", fromHash);
    fromHash();
  }

  // One-day page: every Sun clock laid out across one local day, as
  // bands of SVG, for a date kept in the address (#2026-12-21).
  const daySvg = document.getElementById("day-svg");
  // The bands, top to bottom; their names are the list beside the chart.
  const DAY_ROWS = ["Your clock", "Unequal hours", "Japanese hours", "Roman watches", "Italian hours", "Babylonian hours", "Muhūrtas"];
  const DAY_MIN = 620;
  let dayScrolled = false;
  const drawDay = daySvg && (() => {
    const dateBox = document.getElementById("day-date");
    const said = document.getElementById("day-said");
    const facts = document.getElementById("day-facts");
    // Drawn one unit to one CSS pixel, as wide as its box (never under
    // DAY_MIN), so the row names, an HTML column beside it that does not
    // scroll, line up with the bands at any width.
    const scroller = document.getElementById("day-scroll");
    const W = Math.max(DAY_MIN, Math.floor(scroller.clientWidth) || 800);
    const X0 = 34, X1 = W - 34, TOP = 30, ROW = 46, GAP = 8;
    const ROWS = DAY_ROWS;
    const H = TOP + ROWS.length * (ROW + GAP) + 26;
    const where = place();
    let day = /^\d{4}-\d{2}-\d{2}$/.test(dateBox.value) ? dateBox.value : null;
    const now = new Date();
    const start = day ? new Date(+day.slice(0, 4), +day.slice(5, 7) - 1, +day.slice(8, 10)) : new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (day) start.setFullYear(+day.slice(0, 4)); // years below 100
    const end = new Date(start.getTime());
    end.setDate(end.getDate() + 1);
    const j0 = jdOf(start), j1 = jdOf(end);
    const x = (jd) => X0 + ((jd - j0) / (j1 - j0)) * (X1 - X0);
    const clip = (jd) => Math.min(j1, Math.max(j0, jd));
    const rowY = (i) => TOP + i * (ROW + GAP);
    const out = [];
    const text = (tx, ty, s, cls) => out.push(`<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" class="${cls}">${s}</text>`);

    const { events, polar } = sunEvents((j0 + j1) / 2, where);
    const shadeTo = rowY(ROWS.length) - GAP;
    // The time axis along the bottom, and sunrise and sunset along the top.
    const axisY = rowY(ROWS.length) + 8;
    for (let h = 0; h <= 24; h += 3) {
      const t = new Date(start.getTime()); t.setHours(h, 0, 0, 0);
      const jd = h === 24 ? j1 : jdOf(t);
      if (jd < j0 || jd > j1) continue;
      out.push(`<line class="d-tick" x1="${x(jd).toFixed(1)}" x2="${x(jd).toFixed(1)}" y1="${TOP - 4}" y2="${axisY}"/>`);
      text(x(jd), axisY + 14, `${pad(h % 24 === 0 && h ? 24 : h)}:00`, "d-axis");
    }

    // A band of segments: [from, to, label] in Julian days.
    const band = (i, segs) => {
      const y = rowY(i);
      segs.forEach(([a, b, label, kind], k) => {
        if (b <= j0 || a >= j1) return;
        const xa = x(clip(a)), xb = x(clip(b));
        out.push(`<rect class="d-seg ${kind || (k % 2 ? "odd" : "even")}" x="${xa.toFixed(1)}" y="${y}" width="${Math.max(0, xb - xa).toFixed(1)}" height="${ROW}"/>`);
        if (label && xb - xa > label.length * 7.2 + 4) text((xa + xb) / 2, y + ROW / 2 + 5, label, "d-lab");
        else if (label && xb - xa > label.length * 5.5 + 2) text((xa + xb) / 2, y + ROW / 2 + 4, label, "d-lab d-small");
      });
    };

    // Your clock: the hours of the day, labelled every third.
    const civil = [];
    for (let h = 0; h < 24; h++) {
      const a = new Date(start.getTime()); a.setHours(h, 0, 0, 0);
      const b = new Date(start.getTime()); b.setHours(h + 1, 0, 0, 0);
      if (a < start || a >= end) continue;
      civil.push([jdOf(a), Math.min(jdOf(b), j1), h % 3 === 0 ? pad(h) : ""]);
    }
    band(0, civil);

    const pairs = [];
    for (let i = 0; i < events.length - 1; i++) if (events[i][1] !== events[i + 1][1]) pairs.push([events[i], events[i + 1]]);
    // Each half (sunrise to sunset, sunset to sunrise) in equal parts;
    // a half named in skip is left blank, as the day is for the watches.
    const split = (parts, label, skip) => {
      const segs = [];
      for (const [[a, k], [b]] of pairs) {
        if (k === skip) { segs.push([a, b, "", "blank"]); continue; }
        const len = (b - a) / parts;
        for (let n = 0; n < parts; n++) segs.push([a + n * len, a + (n + 1) * len, label(k, n), n % 2 ? "odd" : "even"]);
      }
      return segs;
    };
    // From each sunset (or sunrise) to the next: equal hours, the last cut short.
    const count = (kind) => {
      const marks = events.filter(([, k]) => k === kind).map(([t]) => t);
      const segs = [];
      for (let m = 0; m < marks.length - 1; m++) {
        if (marks[m + 1] - marks[m] > 1.5) continue; // a polar gap
        for (let n = 0; marks[m] + n / 24 < marks[m + 1]; n++) {
          segs.push([marks[m] + n / 24, Math.min(marks[m] + (n + 1) / 24, marks[m + 1]), String(n + 1), n % 2 ? "odd" : "even"]);
        }
      }
      return segs;
    };

    if (polar) {
      for (let i = 1; i < ROWS.length; i++) text((X0 + X1) / 2, rowY(i) + ROW / 2 + 5, polar === "day" ? "The Sun stays up: no hours to count" : "The Sun stays down: no hours to count", "d-lab d-none");
    } else {
      band(1, split(12, (k, n) => roman(n + 1)));
      band(2, split(6, (k, n) => `${JP_NUM[n]} ${JP_SIGN[k][n][1]}`));
      band(3, split(4, (k, n) => (k === "night" ? ["I", "II", "III", "IV"][n] : ""), "day"));
      band(4, count("night"));
      band(5, count("day"));
      band(6, split(15, (k, n) => String(n + 1 + (k === "night" ? 15 : 0))));
    }

    if (!polar) {
      for (const [t, k] of events) {
        if (t < j0 || t >= j1) continue;
        text(Math.min(W - 48, Math.max(48, x(t))), TOP - 12, `${k === "day" ? "Sunrise" : "Sunset"} ${clockTime(t)}`, "d-sun");
      }
    }

    // Night, shaded over every band.
    if (polar === "night") out.push(`<rect class="d-night" x="${X0}" y="${TOP - 4}" width="${X1 - X0}" height="${shadeTo - TOP + 8}"/>`);
    else if (!polar) {
      for (let i = 0; i < events.length - 1; i++) {
        const [a, ka] = events[i], [b, kb] = events[i + 1];
        if (ka === "night" && kb === "day" && b > j0 && a < j1) {
          out.push(`<rect class="d-night" x="${x(clip(a)).toFixed(1)}" y="${TOP - 4}" width="${(x(clip(b)) - x(clip(a))).toFixed(1)}" height="${shadeTo - TOP + 8}"/>`);
        }
      }
    }

    // The present moment, if it falls on the day shown.
    const jn = jdOf(now);
    if (jn >= j0 && jn < j1) {
      out.push(`<line class="d-now" x1="${x(jn).toFixed(1)}" x2="${x(jn).toFixed(1)}" y1="${TOP - 4}" y2="${shadeTo + 4}"/>`);
    }

    daySvg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    daySvg.setAttribute("width", W);
    daySvg.setAttribute("height", H);
    daySvg.innerHTML = out.join("");
    // On first drawing a narrow chart of today, bring the present into view.
    if (!dayScrolled && jn >= j0 && jn < j1 && scroller.scrollWidth > scroller.clientWidth) {
      scroller.scrollLeft = Math.max(0, x(jn) - scroller.clientWidth / 2);
    }
    dayScrolled = true;

    const deg = (v, p, m) => `${Math.abs(v)}° ${v < 0 ? m : p}`;
    const at = `${deg(where.lat, "N", "S")}, ${deg(where.lon, "E", "W")}${where.own ? "" : ` (${where.name})`}`;
    const shown = start.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    said.textContent = `${shown}  ·  ${at}`;
    let line;
    if (polar) line = `The Sun ${polar === "day" ? "stays up" : "stays down"} all day, so none of these clocks has hours to count.`;
    else {
      const p = pairs.find(([[a, k], [b]]) => k === "day" && b > j0 && a < j1) || pairs.find(([[a, k]]) => k === "day");
      const dayLen = p[1][0] - p[0][0];
      const nightLen = 1 - dayLen;
      line = `Daylight ${hourmin(dayLen)}, night about ${hourmin(nightLen)}. ` +
        `An unequal hour of the day lasts ${minsec(dayLen / 12)}, of the night ${minsec(nightLen / 12)}; ` +
        `a Japanese hour of the day ${hourmin(dayLen / 6)}, of the night ${hourmin(nightLen / 6)}; ` +
        `a Roman watch ${hourmin(nightLen / 4)}; ` +
        `a muhūrta of the day ${minsec(dayLen / 15)}, of the night ${minsec(nightLen / 15)}.`;
    }
    facts.textContent = line;
    daySvg.setAttribute("aria-label", `The Sun clocks' hours on ${shown} at ${at}. ${line}`);
  });
  if (drawDay) {
    const dateBox = document.getElementById("day-date");
    const today = document.getElementById("day-today");
    const setHash = (h) => {
      try { history.replaceState(null, "", h ? "#" + h : location.pathname); } catch (e) { /* ignore */ }
    };
    const fromHash = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      if (/^\d{4}-\d{2}-\d{2}$/.test(h)) dateBox.value = h;
      drawDay();
    };
    dateBox.addEventListener("change", () => {
      setHash(/^\d{4}-\d{2}-\d{2}$/.test(dateBox.value) ? dateBox.value : "");
      drawDay();
    });
    today.addEventListener("click", () => {
      dateBox.value = "";
      setHash("");
      drawDay();
    });
    window.addEventListener("hashchange", fromHash);
    let lastWidth = 0, pending = 0;
    window.addEventListener("resize", () => {
      if (pending) return;
      pending = requestAnimationFrame(() => {
        pending = 0;
        const w = document.getElementById("day-scroll").clientWidth;
        if (w !== lastWidth) { lastWidth = w; drawDay(); }
      });
    });
    fromHash();
    lastWidth = document.getElementById("day-scroll").clientWidth;
    setInterval(drawDay, 30000);
  }

  // Ship's bells page: strike the current count with Web Audio.
  const bellButton = document.getElementById("strike");
  if (bellButton) {
    bellButton.addEventListener("click", () => {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      const n = bellCount(new Date());
      let at = ctx.currentTime + 0.05;
      for (let i = 0; i < n; i++) {
        strike(ctx, at);
        // close within a pair, a longer gap between pairs
        at += i % 2 === 0 ? 0.35 : 1.0;
      }
      setTimeout(() => ctx.close(), (at - ctx.currentTime + 3) * 1000);
    });
  }

  // A bell-like tone: a few inharmonic partials with a fast attack and a
  // long exponential decay.
  function strike(ctx, at) {
    const partials = [[1, 0.5], [2.76, 0.25], [5.4, 0.12], [8.93, 0.06]];
    const base = 523;
    for (const [ratio, gain] of partials) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.frequency.value = base * ratio;
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(gain * 0.4, at + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, at + 2.5 / ratio + 0.4);
      osc.connect(g).connect(ctx.destination);
      osc.start(at);
      osc.stop(at + 3);
    }
  }
})();

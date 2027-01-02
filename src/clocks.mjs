// The catalogue. Each entry becomes a drawer on the front page and a page
// of its own at /clocks/<slug>/. The `id` names the reader function in
// src/static/clocks.js that turns a Date into this clock's display.
// Body text is HTML; every factual claim points at an entry in `sources`.

export const clocks = [
  {
    no: 1,
    id: "decimal",
    slug: "french-decimal-time",
    name: "French decimal time",
    basis: "local",
    teaser: "Ten hours to the day, a hundred minutes to the hour.",
    description:
      "A live clock showing French Republican decimal time: ten hours a day, one hundred minutes an hour, one hundred seconds a minute.",
    read: `
      <p>The day, from midnight to midnight, is cut into ten hours. Each hour holds one hundred minutes, and each minute one hundred seconds, so a day has 100,000 decimal seconds.</p>
      <p>Midnight is 0:00:00 and noon is 5:00:00. A decimal hour is 2.4 ordinary hours, a decimal minute is 86.4 ordinary seconds, and a decimal second is 0.864 of an ordinary one, so the last figure ticks a little faster than you expect.</p>`,
    history: `
      <p>Jean-Charles de Borda proposed the scheme in November 1792, and the decree of 5 October 1793 set it in law, dividing the day “into ten parts or hours”.<sup><a href="#s1">1</a></sup> It became mandatory for public records on 22 September 1794 and was suspended on 7 April 1795, barely six months later.<sup><a href="#s1">1</a></sup></p>
      <p>It never fully went away at once: some towns, Marseille and Toulouse among them, kept using it for a while, and two clock faces at the Tuileries showed decimal hours until at least 1801.<sup><a href="#s1">1</a></sup></p>`,
    sources: [
      ["Decimal time", "https://en.wikipedia.org/wiki/Decimal_time", "Wikipedia, CC BY-SA 4.0"],
    ],
  },
  {
    no: 2,
    id: "ke",
    slug: "chinese-ke",
    name: "The Chinese kè",
    basis: "local",
    teaser: "A hundred marks on the water clock.",
    description:
      "A live clock counting the day in kè, the traditional Chinese unit of one hundredth of a day, about 14 minutes 24 seconds.",
    read: `
      <p>The day is divided into one hundred kè (刻), counted here from midnight. One kè is 14 minutes and 24 seconds. The bar fills as the current kè passes, and the number above it says how many whole kè have gone by today.</p>
      <p>A hundred kè do not fit evenly into the twelve double hours that were kept alongside them, so a kè boundary rarely lines up with an ordinary hour. At noon, 50 kè have passed.</p>`,
    history: `
      <p>The name means a notch or mark: the kè were the marks on sundials and on the floats of water clocks.<sup><a href="#s1">1</a></sup> By the first millennium BC the day was already divided into 100 kè, alongside the twelve double hours.<sup><a href="#s2">2</a></sup></p>
      <p>The hundred did not quite divide into twelve, and for a few short periods the count was changed to 120, 96 or 108 kè a day.<sup><a href="#s2">2</a></sup> In the seventeenth century it settled at 96, which made each kè exactly a quarter of an hour; the sources disagree on the year, giving 1628 and 1645.<sup><a href="#s1">1</a>, <a href="#s2">2</a></sup></p>`,
    sources: [
      ["Ke (unit)", "https://en.wikipedia.org/wiki/Ke_(unit)", "Wikipedia, CC BY-SA 4.0"],
      ["Decimal time", "https://en.wikipedia.org/wiki/Decimal_time", "Wikipedia, CC BY-SA 4.0"],
    ],
  },
  {
    no: 3,
    id: "hex",
    slug: "hexadecimal-time",
    name: "Hexadecimal time",
    basis: "local",
    teaser: "The day halved, and halved, and halved again.",
    description:
      "A live clock showing hexadecimal time, which splits the day into sixteen hours and 65,536 hex seconds.",
    read: `
      <p>Halve the day sixteen times and you get 65,536 equal parts, written as four hexadecimal digits from 0000 to FFFF. The first digit is the hex hour, the next two the hex minute, the last the hex second, separated by underscores: <code>8_00_0</code> is noon.</p>
      <p>A hex hour is 1½ ordinary hours, a hex minute about 21.1 seconds, and a hex second about 1.318 seconds. Because every unit is a halving, the hour digit alone already tells you which sixteenth of the day you are in: anything starting with 8 to F is afternoon.</p>`,
    history: `
      <p>The Swedish-American engineer John W. Nystrom proposed dividing the day this way in 1863, as part of his “tonal system” of base-16 arithmetic.<sup><a href="#s1">1</a></sup> In 1997 Mark Vincent Rogers proposed a similar system and built it as a JavaScript clock.<sup><a href="#s1">1</a></sup> Neither caught on, but the notation is tidy, and this clock follows it.</p>`,
    sources: [
      ["Hexadecimal time", "https://en.wikipedia.org/wiki/Hexadecimal_time", "Wikipedia, CC BY-SA 4.0"],
    ],
  },
  {
    no: 4,
    id: "bells",
    slug: "ships-bells",
    name: "Ship’s bells",
    basis: "local",
    teaser: "Eight bells, and the watch is over.",
    description:
      "A live clock that tells the time in ship’s bells and watches, the way a bell struck every half hour on board a sailing ship.",
    read: `
      <p>The day at sea is divided into watches of four hours. A bell is struck every half hour: one bell after the first half hour of a watch, two after the second, and so on up to eight bells when the watch ends.<sup><a href="#s1">1</a></sup> The strokes come in pairs, for easier counting, with any odd stroke at the end.<sup><a href="#s1">1</a></sup></p>
      <p>The clock shows the last bell struck, so “three bells in the forenoon watch” covers 9:30 to 10:00 in the morning. Press the bell to hear the current count struck, in your own browser.</p>`,
    history: `
      <p>On sailing ships the watch was timed with a half-hour sandglass, and the bell was struck each time the glass was turned.<sup><a href="#s1">1</a></sup> Eight bells fall at 4, 8 and 12 o’clock.<sup><a href="#s1">1</a></sup></p>
      <p>The watch from 16:00 to 20:00 is split into two short “dog watches”, so that the rota shifts each day and the crew can eat an evening meal.<sup><a href="#s1">1</a></sup> Navies differ over how the bells are counted in the dog watches; this clock uses the plain count, which runs straight on through them.</p>`,
    sources: [
      ["Ship’s bell", "https://en.wikipedia.org/wiki/Ship%27s_bell", "Wikipedia, CC BY-SA 4.0"],
    ],
  },
  {
    no: 5,
    id: "julian",
    slug: "julian-day",
    name: "Julian Day",
    basis: "UTC",
    teaser: "Days since noon, 1 January 4713 BC.",
    description:
      "A live counter of the Julian Day, the astronomers’ continuous count of days since noon on 1 January 4713 BC.",
    read: `
      <p>Astronomers needed one number for a moment, free of months, calendars and reforms. The Julian Day is that number: the days, with a decimal fraction, since noon Universal Time on 1 January 4713 BC in the proleptic Julian calendar.<sup><a href="#s1">1</a></sup></p>
      <p>The day starts at noon, not midnight, so an observer’s whole night falls under one day number. The Modified Julian Date beneath it is the same count minus 2,400,000.5, which starts at midnight on 17 November 1858 and gives a smaller number.<sup><a href="#s1">1</a></sup></p>`,
    history: `
      <p>The starting point comes from the Julian period that Joseph Scaliger proposed in 1583: 7,980 years, the product of three old calendar cycles of 28, 19 and 15 years. All three last began together in 4713 BC.<sup><a href="#s1">1</a></sup> The Smithsonian Astrophysical Observatory introduced the modified count in 1957.<sup><a href="#s1">1</a></sup></p>`,
    sources: [
      ["Julian day", "https://en.wikipedia.org/wiki/Julian_day", "Wikipedia, CC BY-SA 4.0"],
    ],
  },
  {
    no: 6,
    id: "unix",
    slug: "unix-time",
    name: "Unix time",
    basis: "UTC",
    teaser: "Seconds since 1970, the clock inside many computers.",
    description:
      "A live counter of Unix time, the seconds since 00:00:00 UTC on 1 January 1970, with a countdown to the year 2038 overflow.",
    read: `
      <p>Unix time is a count of seconds from 00:00:00 UTC on 1 January 1970.<sup><a href="#s1">1</a></sup> It is widely used in computing, often underneath whatever time a machine shows you.</p>
      <p>It pretends that every day has exactly 86,400 seconds, so it skips leap seconds: when one happens, the count repeats a second.<sup><a href="#s1">1</a></sup> Below the count is the time left until a signed 32-bit counter runs out, one second after 03:14:07 UTC on 19 January 2038.<sup><a href="#s1">1</a></sup></p>`,
    history: `
      <p>The count passed one billion at 01:46:40 UTC on 9 September 2001, and people in Copenhagen marked it at 03:46:40 local time.<sup><a href="#s1">1</a></sup> It is the youngest clock in this cabinet.</p>`,
    sources: [
      ["Unix time", "https://en.wikipedia.org/wiki/Unix_time", "Wikipedia, CC BY-SA 4.0"],
    ],
  },
  {
    no: 7,
    id: "sidereal",
    slug: "sidereal-time",
    name: "Sidereal time",
    basis: "UTC",
    teaser: "A day measured against the stars, four minutes short.",
    description:
      "A live clock showing Greenwich mean sidereal time, and local sidereal time for a longitude you choose: the time kept by the stars.",
    read: `
      <p>Measured against the stars rather than the Sun, the Earth turns once in about 23 hours 56 minutes 4 seconds.<sup><a href="#s1">1</a></sup> A sidereal clock counts 24 sidereal hours in that time, so it gains about four minutes on an ordinary clock every day.</p>
      <p>Sidereal time is the angle from your meridian to the March equinox, expressed in hours. A star crosses your meridian at the same sidereal time every night, so astronomers use it to know what is overhead.<sup><a href="#s1">1</a></sup> Enter your longitude, east positive, to get local sidereal time; it stays in your browser.</p>`,
    history: `
      <p>The solar day is longer because the Earth also moves along its orbit, and has to turn a little further each day before the Sun is back at noon.<sup><a href="#s1">1</a></sup> Over a year the difference adds up to one whole extra turn: the stars rise one more time than the Sun does.</p>
      <p>This clock uses the U.S. Naval Observatory’s approximate formula for Greenwich mean sidereal time, and treats your computer’s clock as Universal Time.<sup><a href="#s2">2</a></sup></p>`,
    sources: [
      ["Sidereal time", "https://en.wikipedia.org/wiki/Sidereal_time", "Wikipedia, CC BY-SA 4.0"],
      ["Computing Greenwich Apparent Sidereal Time", "https://aa.usno.navy.mil/faq/GAST", "U.S. Naval Observatory, U.S. government work"],
    ],
  },
  {
    no: 8,
    id: "moon",
    slug: "age-of-the-moon",
    name: "The age of the Moon",
    basis: "UTC",
    teaser: "Days since the new moon, the oldest month there is.",
    description:
      "A live clock showing the age of the Moon, the time since the last new moon, with its phase drawn and the next full and new moons.",
    read: `
      <p>The reading is the Moon’s age: the time since the last new moon, when the Moon passed between the Earth and the Sun. The number of days counted from the new moon is what has long been called the Moon’s age.<sup><a href="#s2">2</a></sup> The bar fills over one lunation, from one new moon to the next, and the line under the reading names the phase and how much of the face is lit.</p>
      <p>The drawing shows the Moon as seen from the northern hemisphere, where the waxing Moon is lit on the right. From the southern hemisphere it appears the other way round;<sup><a href="#s2">2</a></sup> the button mirrors it. The lunation number is Jean Meeus’s count, which starts at 0 with the first new moon of 2000, at about 18:14 UTC on 6 January.<sup><a href="#s3">3</a></sup></p>`,
    history: `
      <p>On average a lunation lasts 29.53059 days, or 29 days 12 hours 44 minutes 3 seconds, but any single one may run from about 29.27 to 29.83 days.<sup><a href="#s1">1</a></sup> The word <i>synodic</i>, for this month of phases, comes from the Greek for a meeting: of the Sun and the Moon.<sup><a href="#s1">1</a></sup> Calendars still keep it. The Chinese calendar begins its month at the new moon, and the Islamic calendar begins a month when the first crescent is actually seen, so the start of a month cannot be known for certain in advance.<sup><a href="#s3">3</a></sup></p>
      <p>The Moon does not keep even time. Its orbit is an ellipse, and the Sun pulls on it, and the largest corrections have old names. The evection, or something close to it, was known to Ptolemy; the variation, a speeding-up of the Moon as it nears new and full moon, was discovered by Tycho Brahe.<sup><a href="#s4">4</a></sup></p>
      <p>So this clock does not just count off the average month. It works out the angle between the Moon and the Sun from the Moon’s mean motions as given by Meeus,<sup><a href="#s5">5</a></sup> seven of the principal correction terms in its longitude,<sup><a href="#s4">4</a></sup> and the Naval Observatory’s approximate formula for the Sun.<sup><a href="#s6">6</a></sup> Checked against the Observatory’s times for the new and full moons of September to December 2026, it was never more than 21 minutes out.<sup><a href="#s7">7</a></sup></p>`,
    sources: [
      ["Lunar month", "https://en.wikipedia.org/wiki/Lunar_month", "Wikipedia, CC BY-SA 4.0"],
      ["Lunar phase", "https://en.wikipedia.org/wiki/Lunar_phase", "Wikipedia, CC BY-SA 4.0"],
      ["New moon", "https://en.wikipedia.org/wiki/New_moon", "Wikipedia, CC BY-SA 4.0"],
      ["Lunar theory", "https://en.wikipedia.org/wiki/Lunar_theory", "Wikipedia, CC BY-SA 4.0"],
      ["Jean Meeus, Astronomical Algorithms, 2nd edition, chapter 47", null, "Willmann-Bell, 1998; mean elements of the Moon"],
      ["Approximate Solar Coordinates", "https://aa.usno.navy.mil/faq/sun_approx", "U.S. Naval Observatory, U.S. government work"],
      ["Phases of the Moon, 2026", "https://aa.usno.navy.mil/data/MoonPhases", "U.S. Naval Observatory, U.S. government work"],
    ],
  },
  {
    no: 9,
    id: "temporal",
    slug: "unequal-hours",
    name: "Unequal hours",
    basis: "sun",
    teaser: "Twelve hours of daylight, however long the day.",
    description:
      "A live clock showing unequal, or temporal, hours: the daylight cut into twelve hours and the night into twelve, stretching and shrinking with the seasons.",
    read: `
      <p>From sunrise to sunset is always twelve hours, and from sunset to sunrise twelve more, so the length of an hour changes through the year and from place to place.<sup><a href="#s1">1</a></sup> The reading names the hour you are in, counted from sunrise for the day and from sunset for the night. The line under it says how long each of today’s hours lasts, and the bar fills as the current one passes.</p>
      <p>The end of the sixth hour of the day is noon, whatever the season.<sup><a href="#s1">1</a></sup> Until you enter a latitude and longitude, the clock keeps the hours of Rome. Your numbers stay in your browser, and the longitude is shared with the sidereal clock. Inside the polar circles, on days when the Sun neither rises nor sets, there are no unequal hours to count, and the clock says so.</p>`,
    history: `
      <p>These are the hours of antiquity, called temporal, unequal or seasonal hours.<sup><a href="#s1">1</a></sup> The Egyptians divided the night into twelve; the Greeks divided the time from sunrise to sunset into twelve, at first leaving the night to three or four watches, which drawer <a href="/clocks/roman-watches/">No. 13</a> keeps.<sup><a href="#s1">1</a></sup> The Romans numbered the hours of the day from <i>hora prima</i> to the twelfth, and in the Mediterranean an hour ran from about 45 minutes at the winter solstice to 75 at the summer one.<sup><a href="#s2">2</a></sup> This clock gives 45.6 and 76.1 minutes at Rome for the solstices of 2026.</p>
      <p>The mechanical clock ended them in most of Europe. A clock that kept unequal hours had to have its period changed every morning and evening, and the mechanical clock furthered the adoption of equal hours instead.<sup><a href="#s1">1</a></sup> They survived elsewhere. Jewish law still reckons an hour as a twelfth of the time from sunrise to sunset.<sup><a href="#s1">1</a></sup> In Japan, clockmakers built clocks that divided day and night into six units each, of lengths that changed with the season, and the country kept them until it adopted Western timekeeping in 1873.<sup><a href="#s3">3</a></sup> Drawer <a href="/clocks/japanese-hours/">No. 11</a> keeps those hours.</p>
      <p>The clock finds sunrise and sunset from the Naval Observatory’s approximate formulas for the Sun<sup><a href="#s5">5</a></sup> and the sunrise equation, taking the Sun as risen when its centre is 0.833° below the horizon, which allows for refraction and the width of the Sun’s disc.<sup><a href="#s4">4</a></sup> For Rome on 27 October 2026 it gives 05:36 and 16:11 UTC, the same minutes as the Observatory’s own tables.<sup><a href="#s6">6</a></sup></p>`,
    sources: [
      ["Hour", "https://en.wikipedia.org/wiki/Hour", "Wikipedia, CC BY-SA 4.0"],
      ["Roman timekeeping", "https://en.wikipedia.org/wiki/Roman_timekeeping", "Wikipedia, CC BY-SA 4.0"],
      ["Japanese clock", "https://en.wikipedia.org/wiki/Japanese_clock", "Wikipedia, CC BY-SA 4.0"],
      ["Sunrise equation", "https://en.wikipedia.org/wiki/Sunrise_equation", "Wikipedia, CC BY-SA 4.0"],
      ["Approximate Solar Coordinates", "https://aa.usno.navy.mil/faq/sun_approx", "U.S. Naval Observatory, U.S. government work"],
      ["Sun and Moon Data for One Day", "https://aa.usno.navy.mil/data/RS_OneDay", "U.S. Naval Observatory, U.S. government work"],
    ],
  },
  {
    no: 10,
    id: "italian",
    slug: "italian-hours",
    name: "Italian and Babylonian hours",
    basis: "sun",
    teaser: "Twenty-four equal hours, counted from sunset.",
    description:
      "A live clock showing Italian hours, counted from the last sunset, and Babylonian hours, counted from the last sunrise: twenty-four equal hours that start again with the Sun.",
    read: `
      <p>The hours are the ordinary equal ones, sixty minutes each, but the count starts again every evening. The large reading is the Italian hour: the time since the last sunset, so that 0:00 is sunset and sunset falls again at the end of the twenty-fourth hour.<sup><a href="#s1">1</a></sup> The hours were numbered from 1 to 24, so a reading of 17:42 is in the eighteenth hour, as the line beneath says.<sup><a href="#s1">1</a></sup></p>
      <p>The same line gives the Babylonian hour, the time since the last sunrise.<sup><a href="#s1">1</a></sup> The bar fills through the current Italian hour.</p>
      <p>On this count noon moves through the year. At Rome the clock puts noon at about 19:25 at the winter solstice and about 16:25 at the summer one: an Italian clock told you, at a glance, how much daylight was left. Until you enter a latitude and longitude, the clock keeps the hours of Rome; your numbers stay in your browser and are shared with the unequal-hours and sidereal clocks. Where the Sun does not rise or set, there is nothing to count from, and the clock says so.</p>`,
    history: `
      <p>Italian hours were already in wide use in Italy by the fourteenth century.<sup><a href="#s1">1</a></sup> The first hour began with the sunset bell of the Angelus, or, by local custom, at the end of dusk about half an hour after sunset;<sup><a href="#s1">1</a></sup> this clock counts from sunset itself. The system was officially abolished in 1755, though some regions kept it into the middle of the nineteenth century, and it was used in Poland, Silesia and Bohemia, where it is called old Czech time, until the seventeenth.<sup><a href="#s1">1</a></sup></p>
      <p>It is still written on some famous faces. The one-handed clock inside Florence Cathedral, with heads of prophets or evangelists painted by Paolo Uccello in 1443, shows the twenty-four hours of the <i>hora italica</i>, the day ending with sunset at the twenty-fourth.<sup><a href="#s2">2</a></sup> The clock of St Mark’s in Venice and the Prague Orloj have dials numbered 1 to 24 for the same count.<sup><a href="#s1">1</a></sup> The count lasted longest outside Europe: until 1968 Saudi Arabia counted twenty-four equal hours with the first starting at sunset.<sup><a href="#s1">1</a></sup></p>
      <p>Babylonian hours are named after a mistake. Ancient authors believed the Babylonians counted twenty-four hours from sunrise; in fact they divided the day into twelve double hours, the <i>kaspu</i>, or into sixty parts.<sup><a href="#s1">1</a></sup></p>
      <p>The clock finds sunset and sunrise the same way as the unequal-hours clock, from the Naval Observatory’s approximate formulas for the Sun<sup><a href="#s4">4</a></sup> and the sunrise equation, with the Sun’s centre 0.833° below the horizon.<sup><a href="#s3">3</a></sup> Because sunset comes a minute or so earlier or later each day, an Italian day is not exactly twenty-four hours long, and the count is set back to 0:00 at each sunset, as the keepers of these clocks had to reset theirs.</p>`,
    sources: [
      ["Hour", "https://en.wikipedia.org/wiki/Hour", "Wikipedia, CC BY-SA 4.0"],
      ["Florence Cathedral", "https://en.wikipedia.org/wiki/Florence_Cathedral", "Wikipedia, CC BY-SA 4.0"],
      ["Sunrise equation", "https://en.wikipedia.org/wiki/Sunrise_equation", "Wikipedia, CC BY-SA 4.0"],
      ["Approximate Solar Coordinates", "https://aa.usno.navy.mil/faq/sun_approx", "U.S. Naval Observatory, U.S. government work"],
    ],
  },
  {
    no: 11,
    id: "japanese",
    slug: "japanese-hours",
    name: "Japanese temporal hours",
    basis: "sun",
    teaser: "Six hours of day and six of night, counted down from nine.",
    description:
      "A live clock showing traditional Japanese time: six hours from sunrise to sunset and six from sunset to sunrise, numbered 6, 5, 4, 9, 8, 7 and named for the animals of the zodiac.",
    read: `
      <p>Day and night each have six hours, the day from sunrise to sunset and the night from sunset to sunrise, so the hours of a summer day are long and those of a winter day short, with the opposite at night.<sup><a href="#s1">1</a></sup> The reading gives the hour’s number and its animal. Starting at dawn, the six day hours are Six (Rabbit), Five (Dragon), Four (Snake), Nine (Horse), Eight (Goat) and Seven (Monkey); from dusk, the night hours are Six (Rooster), Five (Dog), Four (Pig), Nine (Rat), Eight (Ox) and Seven (Tiger).<sup><a href="#s1">1</a></sup> Nine of the day begins when the Sun is highest, and Nine of the night halfway through the dark; in Tokyo, east of Japan’s time-zone meridian, both come about half an hour before 12 by the ordinary clock, at around 11:25.<sup><a href="#s5">5</a></sup></p>
      <p>The line beneath says whether it is an hour of the day or of the night, then gives the animal’s character and which quarter of the hour you are in, so that 子 3/4 is the third quarter of the hour of the Rat; an hour could be split in four, as Rat one, two, three and four.<sup><a href="#s2">2</a></sup> Then comes the length of each of today’s hours, and the bar fills as the current one passes. Until you enter a latitude and longitude, the clock keeps the hours of Tokyo. Your numbers stay in your browser and are shared with the other Sun clocks and the sidereal clock.</p>`,
    history: `
      <p>From about the Muromachi period, Japan divided the time between sunrise and sunset, or between dawn and dusk, into six equal parts, and the night likewise.<sup><a href="#s2">2</a></sup> The numbers come from the bell. In Chinese yin–yang thought nine was the most auspicious number, so at noon the bell struck nine; the next hours took the multiples of nine, 18, 27, 36, 45 and 54, and dropped the tens, leaving 8, 7, 6, 5 and 4.<sup><a href="#s2">2</a></sup> One, two and three strokes were never used for hours, because those were the strokes Buddhists used to call to prayer.<sup><a href="#s1">1</a></sup> Since every number came round twice a day, the Six at dawn and the Six at dusk were told apart as <i>ake-mutsu</i> and <i>kure-mutsu</i>, the dawn six and the evening six.<sup><a href="#s2">2</a></sup></p>
      <p>Mechanical clocks came with the missionaries: Francis Xavier gave one to the lord Ōuchi Yoshitaka in 1551.<sup><a href="#s1">1</a></sup> A European clock keeps equal hours, so Japanese makers changed it. Through the Edo period (1603–1868) they built clocks, now called <i>wadokei</i>, with two foliot balances, one slow and one fast, to run at one rate by day and another by night, and others whose hour markers could be moved around the dial with the seasons.<sup><a href="#s1">1</a></sup> In 1873 the government adopted Western timekeeping, with equal hours that do not change with the seasons.<sup><a href="#s1">1</a></sup></p>
      <p>This clock starts the day at sunrise and the night at sunset, which it finds as the unequal-hours clock does, from the Naval Observatory’s approximate formulas for the Sun<sup><a href="#s4">4</a></sup> and the sunrise equation.<sup><a href="#s3">3</a></sup> For Tokyo on 9 November 2026 it gives sunrise at 06:10 and sunset at 16:39 Japan time, the same minutes as the Observatory’s own tables;<sup><a href="#s5">5</a></sup> that day’s hours are 1 hour 45 minutes by day and 2 hours 15 minutes by night. At the June solstice of 2026 a day hour in Tokyo lasts about 2 hours 26 minutes, and at the December one about 1 hour 37 minutes.</p>`,
    sources: [
      ["Japanese clock", "https://en.wikipedia.org/wiki/Japanese_clock", "Wikipedia, CC BY-SA 4.0"],
      ["不定時法 (Temporal hours)", "https://ja.wikipedia.org/wiki/%E4%B8%8D%E5%AE%9A%E6%99%82%E6%B3%95", "Japanese Wikipedia, CC BY-SA 4.0"],
      ["Sunrise equation", "https://en.wikipedia.org/wiki/Sunrise_equation", "Wikipedia, CC BY-SA 4.0"],
      ["Approximate Solar Coordinates", "https://aa.usno.navy.mil/faq/sun_approx", "U.S. Naval Observatory, U.S. government work"],
      ["Sun and Moon Data for One Day", "https://aa.usno.navy.mil/data/RS_OneDay", "U.S. Naval Observatory, U.S. government work"],
    ],
  },
  {
    no: 12,
    id: "maya",
    slug: "maya-long-count",
    name: "The Maya Long Count",
    basis: "local",
    teaser: "Thirteen b’ak’tuns and counting, since 3114 BC.",
    description:
      "A live reading of the Maya Long Count, the count of days since the creation date of 3114 BC, with the day in the 260-day tzolk’in and the 365-day haab’, drawn in bar-and-dot numerals.",
    read: `
      <p>The Long Count is a count of days, written in five places. The last place, the k’in, is a single day; twenty k’in make a winal, eighteen winal a tun of 360 days, twenty tun a k’atun of 7,200 days, and twenty k’atun a b’ak’tun of 144,000 days.<sup><a href="#s1">1</a></sup> A reading such as 13.0.14.1.12 means 13 b’ak’tun, 0 k’atun, 14 tun, 1 winal and 12 k’in: 1,877,072 days since the count began.</p>
      <p>Every place counts in twenties except the third, which turns over at eighteen, so that a tun of 360 days is close to a solar year.<sup><a href="#s1">1</a>, <a href="#s3">3</a></sup> Below the reading, the clock writes the same five places in Maya numerals, highest at the top: a dot is one, a bar five, and a shell zero, so that thirteen is three dots over two bars.<sup><a href="#s3">3</a></sup></p>
      <p>The line under the reading gives the same day in two other Maya counts. The tzolk’in pairs thirteen numbers with twenty day names, so 1 Imix is followed by 2 Ik’, and a pair comes back only after 260 days.<sup><a href="#s4">4</a></sup> The haab’ is eighteen months of twenty days and five days of Wayeb’; each month starts with its “seating”, usually counted as day 0, so 0 Pop is followed by 1 Pop.<sup><a href="#s2">2</a></sup> A pair of the two repeats after 18,980 days, about 52 years: the Calendar Round.<sup><a href="#s2">2</a></sup> The sources do not say when a Maya day began, so this clock turns the day at your local midnight, and the bar fills through it. To read any other date, stop the cabinet on the <a href="/moment/">one-moment page</a>.</p>`,
    history: `
      <p>The count starts from a creation date written 13.0.0.0.0 4 Ajaw 8 Kumk’u.<sup><a href="#s2">2</a></sup> Under the generally accepted correlation, called GMT after Goodman, Martínez and Thompson, that day is Julian Day Number 584,283, or 11 August 3114 BC in the proleptic Gregorian calendar.<sup><a href="#s1">1</a></sup> Thompson’s later figure, 584,285, puts every date two days later, and this clock uses the first.<sup><a href="#s1">1</a></sup> On that correlation, 13.0.0.0.0 came round again on 21 December 2012; some sources put it on 23 December.<sup><a href="#s1">1</a></sup> The count did not end there. It went on to 13.0.0.0.1, and is still running.</p>
      <p>The oldest surviving Long Count dates come from the edge of the Maya world, not its centre. The earliest contemporaneous one yet found, on Stela 2 at Chiapa de Corzo in Chiapas, dates to 36 BC, though the reading is not certain; Stela C at Tres Zapotes carries 7.16.6.16.18, in 32 BC.<sup><a href="#s1">1</a></sup> No Long Count date written with the zero glyph is known before the third century, so whether these early carvers had a zero sign is inferred, not seen.<sup><a href="#s3">3</a></sup> The first unequivocally Maya example is Stela 29 at Tikal, 8.12.14.8.15, in AD 292.<sup><a href="#s1">1</a></sup></p>
      <p>The monuments stopped using it about six centuries later. Stela 10 at Xultun, 10.3.0.0.0 1 Ajaw 3 Yaxk’in, from AD 889, was the latest known when it was found; a date of 10.4.0.0.0, 18 January 909, is also recorded.<sup><a href="#s1">1</a></sup> This clock gives the Xultun day as 1 Ajaw 3 Yaxk’in too, and 10.4.0.0.0 as 18 January 909. The tzolk’in outlived the Long Count: several Maya communities in the Guatemalan highlands still keep it.<sup><a href="#s4">4</a></sup></p>`,
    sources: [
      ["Mesoamerican Long Count calendar", "https://en.wikipedia.org/wiki/Mesoamerican_Long_Count_calendar", "Wikipedia, CC BY-SA 4.0"],
      ["Maya calendar", "https://en.wikipedia.org/wiki/Maya_calendar", "Wikipedia, CC BY-SA 4.0"],
      ["Maya numerals", "https://en.wikipedia.org/wiki/Maya_numerals", "Wikipedia, CC BY-SA 4.0"],
      ["Tzolkʼin", "https://en.wikipedia.org/wiki/Tzolk%CA%BCin", "Wikipedia, CC BY-SA 4.0"],
    ],
  },
  {
    no: 13,
    id: "watches",
    slug: "roman-watches",
    name: "The Roman watches",
    basis: "sun",
    teaser: "The night in four watches, from sunset to sunrise.",
    description:
      "A live clock showing the Roman night watches, the vigiliae: the time from sunset to sunrise cut into four equal watches, long in winter and short in summer.",
    read: `
      <p>The Romans kept the night in four watches, each of three hours.<sup><a href="#s1">1</a></sup> The hours were the unequal ones of drawer <a href="/clocks/unequal-hours/">No. 09</a>, twelve from sunset to sunrise,<sup><a href="#s2">2</a></sup> so a watch is a quarter of the night, whatever its length. The reading names the watch you are in, <i>vigilia prima</i> to <i>vigilia quarta</i>; the line beneath gives its number and how long each of tonight’s watches lasts, and the bar fills as the current one passes.</p>
      <p>The watches keep the night only. By day the clock reads “Daylight”, the line beneath says how long until the first watch begins at sunset, and the bar fills through the day. Until you enter a latitude and longitude, the clock keeps the watches of Rome; your numbers stay in your browser and are shared with the other Sun clocks and the sidereal clock. Where the Sun does not rise or set, there is no night to divide, and the clock says so.</p>`,
    history: `
      <p>A watch is the time one sentry stands. The four night watches of the Romans, three hours each, matched the changes of guard on the watchtowers,<sup><a href="#s1">1</a></sup> and the Greeks before them left the night to three or four watches while they divided the day into twelve hours.<sup><a href="#s2">2</a></sup> The Hebrews and Babylonians kept three: the first watch at dusk, the middle watch at midnight and the morning watch toward dawn.<sup><a href="#s1">1</a></sup> The Bible names all three, the “beginning of the watches” (Lamentations 2:19), the “middle watch” in which Gideon attacked the Midianite camp (Judges 7:19), and the “morning watch” (Exodus 14:24).<sup><a href="#s1">1</a></sup></p>
      <p>Under Roman rule the count went to four.<sup><a href="#s1">1</a></sup> The Gospels give it both ways: by number, as when Jesus comes to the disciples on the water “in the fourth watch of the night” (Matthew 14:25), and by name, as in Mark 13:35, “at even, or at midnight, or at the cockcrowing, or in the morning”.<sup><a href="#s1">1</a></sup> The early Church kept vigils before a feast through the night, from six in the evening to six in the morning, in four vigils of three hours each.<sup><a href="#s1">1</a></sup> The watches lasted in English long after the soldiers: around the year 1000 Ælfric wrote that one watch has three hours and four watches make twelve, and Shakespeare’s <i>Henry IV, Part 2</i> has a man who “snores out the watch of night”.<sup><a href="#s1">1</a></sup></p>
      <p>The Romans also named the stretches of the night by what happened in them: <i>prima fax</i>, the lighting of candles; <i>concubia nox</i>, bedtime; <i>intempesta nox</i>, far into the night; <i>media nox</i>, midnight, when the civil day began; <i>gallicinium</i>, cockcrow; <i>conticinium</i>, when the cocks fall silent; and <i>diluculum</i>, dawn.<sup><a href="#s3">3</a></sup></p>
      <p>Because a watch is a quarter of the night, its length follows the seasons. At Rome in 2026 this clock gives watches of 2 hours 12 minutes at the June solstice and 3 hours 43 minutes at the December one. It finds sunset and sunrise as the unequal-hours clock does, from the Naval Observatory’s approximate formulas for the Sun<sup><a href="#s5">5</a></sup> and the sunrise equation, with the Sun’s centre 0.833° below the horizon.<sup><a href="#s4">4</a></sup></p>`,
    sources: [
      ["Watches of the night", "https://en.wikipedia.org/wiki/Watches_of_the_night", "Wikipedia, CC BY-SA 4.0"],
      ["Hour", "https://en.wikipedia.org/wiki/Hour", "Wikipedia, CC BY-SA 4.0"],
      ["Roman timekeeping", "https://en.wikipedia.org/wiki/Roman_timekeeping", "Wikipedia, CC BY-SA 4.0"],
      ["Sunrise equation", "https://en.wikipedia.org/wiki/Sunrise_equation", "Wikipedia, CC BY-SA 4.0"],
      ["Approximate Solar Coordinates", "https://aa.usno.navy.mil/faq/sun_approx", "U.S. Naval Observatory, U.S. government work"],
    ],
  },
  {
    no: 14,
    id: "republican",
    slug: "french-republican-calendar",
    name: "The French Republican calendar",
    basis: "local",
    teaser: "Twelve months of thirty days, and every day named for the farm.",
    description:
      "A live reading of the French Republican calendar: the day, month and year of the Republic, with the décade day and the plant, animal, mineral or tool each day was named for.",
    read: `
      <p>The year has twelve months of thirty days, and each month three <i>décades</i> of ten days, named primidi, duodi, tridi and so on up to décadi, the day of rest.<sup><a href="#s1">1</a></sup> Five extra days, six in a leap year, close the year; they belong to no month and are festivals, from the Fête de la Vertu to the Fête de la Révolution.<sup><a href="#s1">1</a></sup> Years are numbered from the founding of the Republic and written in Roman numerals: Year I began on 22 September 1792.<sup><a href="#s1">1</a></sup></p>
      <p>The reading gives the day and month; the line beneath gives the day of the décade, the day’s own name with an English gloss, and the year. Instead of a saint, each day has a plant, an animal, a mineral or a tool. The bar fills through the current décade, and on this page the ten days of the décade are listed below the dial, today’s in brass. The day turns at your local midnight, as the drawer for <a href="/clocks/french-decimal-time/">decimal time</a> does; the year turns on the day of the autumn equinox at Paris, as the next section explains. To read any other date, such as 9 Thermidor, stop the cabinet on the <a href="/moment/">one-moment page</a>.</p>`,
    history: `
      <p>A commission led by Gilbert Romme made the calendar, with the mathematicians and astronomers Lagrange, Lalande and Monge among its associates and the poet Fabre d’Églantine, who invented the names of the months.<sup><a href="#s1">1</a></sup> Romme presented it to the National Convention on 23 September 1793, and the Convention adopted it on 24 October and extended it back to 22 September 1792, the day after the Republic was proclaimed.<sup><a href="#s1">1</a></sup> The months follow the weather around Paris: Vendémiaire for the grape harvest, Brumaire for mist, Frimaire for frost, then the snowy, rainy and windy months of winter, Germinal, Floréal and Prairial for budding, flowers and meadows, and Messidor, Thermidor and Fructidor for harvest, heat and fruit.<sup><a href="#s1">1</a></sup> For the days, Fabre d’Églantine replaced the calendar of saints with “the real treasures of the rural economy”: every décadi is a farm tool, every quintidi an animal, and the other days are plants, except in Nivôse, whose days are minerals.<sup><a href="#s1">1</a></sup> So the year opens with Raisin, the grape, and the first décadi is Cuve, the vat.<sup><a href="#s1">1</a></sup></p>
      <p>By law, “each year begins at midnight, with the day on which the true autumnal equinox falls for the Paris Observatory”.<sup><a href="#s1">1</a></sup> The same decree called a four-year cycle a <i>Franciade</i>, ending in a leap year called <i>Sextile</i>, and the two rules do not agree, because the equinox does not keep a four-year rhythm: years III, VII and XI were leap years, but the next two were to be XV and XX, five years apart.<sup><a href="#s1">1</a></sup> In 1795 Romme put forward Delambre’s fixed rule, Gregorian leap years applied to the Republic’s years, but it was never adopted.<sup><a href="#s1">1</a></sup> The committee had a reason: it noted that the equinox of Year 144 was predicted for 11:59:40 pm, Paris apparent time, nearer to midnight than the three or four minutes the prediction could be trusted to.<sup><a href="#s1">1</a></sup></p>
      <p>This clock keeps the law. It finds the September equinox with Meeus’s formula, a mean equinox corrected by 24 periodic terms,<sup><a href="#s2">2</a></sup> and turns it into Paris apparent time. For twelve years between 1800 and 2100 it lands within two minutes of the Naval Observatory’s equinoxes,<sup><a href="#s3">3</a></sup> and it gives the start of every year in Wikipedia’s table, from 22 September 1792 for Year I to 24 September 1803 for Year XII and 23 September 1870 for Year LXXIX, the leap years III, VII, XI, XV and XX, and 23 September for every year from 1808 to 1843, as the article says both rules do. It also puts 9 Thermidor, Year II, on 27 July 1794, the day the Convention turned on Robespierre, and 18 Brumaire, Year VIII, on 9 November 1799, the day of Bonaparte’s coup, as the article does.<sup><a href="#s1">1</a></sup> The two rules part company in 2026. Delambre’s gives 22 September for every year from 1992 to 2091,<sup><a href="#s1">1</a></sup> but that year’s equinox fell at 00:05 UTC on 23 September,<sup><a href="#s3">3</a></sup> about 00:22 in Paris apparent time, so by the law Year CCXXXV began a day later, and this year the clock reads a day behind converters that use Delambre’s rule. A few years are as close as Year 144: by this clock the equinox of Year 301, in 2092, falls within a few seconds of midnight, and no formula can settle it.</p>
      <p>The décade did not last. The Concordat restored the seven-day week and Sunday from 28 Germinal, Year X (18 April 1802), and Napoleon, crowned on 11 Frimaire XIII, abolished the calendar by an act of 22 Fructidor XIII (9 September 1805), with effect from 1 January 1806.<sup><a href="#s1">1</a></sup> It came back once: the <i>Journal officiel</i> of the Paris Commune used it from 16 Floréal to 3 Prairial, Year LXXIX (6 to 23 May 1871).<sup><a href="#s1">1</a></sup></p>`,
    sources: [
      ["French Republican calendar", "https://en.wikipedia.org/wiki/French_Republican_calendar", "Wikipedia, CC BY-SA 4.0; the day names and their English glosses are taken from its tables"],
      ["Jean Meeus, Astronomical Algorithms, 2nd edition, chapter 27", null, "Willmann-Bell, 1998; the September equinox"],
      ["Earth’s Seasons and Apsides", "https://aa.usno.navy.mil/data/Earth_Seasons", "U.S. Naval Observatory, U.S. government work"],
    ],
  },
  {
    no: 15,
    id: "egyptian",
    slug: "egyptian-civil-calendar",
    name: "The Egyptian civil calendar",
    basis: "local",
    teaser: "365 days, no leap year, and a New Year that wanders.",
    description:
      "A live reading of the ancient Egyptian civil calendar: twelve months of thirty days and five days upon the year, counted in the era of Nabonassar, drifting a day every four years.",
    read: `
      <p>The year has exactly 365 days: three seasons of four months, each month of thirty days, and five extra days at the end.<sup><a href="#s1">1</a></sup> The seasons are Akhet, the Inundation, Peret, the Emergence, and Shemu, Low Water, and a month was written by its number within its season, so that New Year’s Day was I Akhet 1.<sup><a href="#s1">1</a></sup> Each month fell into three periods of ten days.<sup><a href="#s1">1</a></sup></p>
      <p>The reading gives the day and the month under its Greek name, the form Ptolemy used for dates in his <i>Almagest</i>;<sup><a href="#s1">1</a></sup> the line beneath gives the same day in the Egyptian form and the year. The bar fills through the current ten days. The five extra days, “those upon the year”, belong to no month; they were kept as the birthdays of Osiris, Horus, Set, Isis and Nephthys,<sup><a href="#s1">1</a></sup> and on them the clock names the god.</p>
      <p>Years are counted in the era of Nabonassar, which Ptolemy’s <i>Almagest</i> starts at noon on 26 February 747 BC,<sup><a href="#s3">3</a></sup> by the Julian calendar. On that count today’s date is the one Wikipedia gives for it.<sup><a href="#s1">1</a></sup> No source here says when the Egyptian day began, so the clock turns it at your local midnight, like the other date drawers. Below the dial, the year is drawn as a strip of months with today marked, and the line under it says where this year’s 1 Thoth fell by your own calendar. To read any other date, stop the cabinet on the <a href="/moment/">one-moment page</a>.</p>`,
    history: `
      <p>The civil calendar was set up at some early date in or before the Old Kingdom, with probable evidence of its use early in the reign of Shepseskaf, about 2510 BC, and certain evidence in the mid-25th century BC.<sup><a href="#s1">1</a></sup> Before it the Egyptians seem to have kept a purely lunar calendar.<sup><a href="#s1">1</a></sup> The new year was probably tied to the star Sirius, Sopdet, whose return to the dawn sky came close to the average start of the Nile flood.<sup><a href="#s1">1</a></sup></p>
      <p>A solar year is about a quarter of a day longer than 365 days, and the Egyptian year never made up the difference. It slipped about one day every four years against the seasons and the Julian calendar, which is why it is called the <i>annus vagus</i>, the wandering year.<sup><a href="#s1">1</a></sup> The rising of Sirius walked backwards through the months and came back to 1 Thoth after 1,461 Egyptian years, which are 1,460 Julian ones: the Sothic cycle.<sup><a href="#s2">2</a></sup> The Roman writer Censorinus recorded such a return; calculation puts the star’s rising on 20 July AD 139, Julian.<sup><a href="#s2">2</a></sup> This clock gives 1 Thoth of year 887 of Nabonassar as 20 July 139, Julian, so it agrees; the <a href="/moment/">one-moment page</a>, which uses the Gregorian calendar extended backwards, shows that day as 19 July.</p>
      <p>In 238 BC the Canopus decree of Ptolemy III ordered a sixth extra day every fourth year; the priests and the people resisted, and it was dropped.<sup><a href="#s1">1</a></sup> Augustus imposed the reform in 26 or 25 BC, making the Alexandrian calendar, which follows the Julian almost exactly; its first leap day was the sixth epagomenal day of 22 BC.<sup><a href="#s1">1</a></sup> In it 1 Thoth stays on 29 August, Julian, except in the year before a Julian leap year, when it falls on the 30th,<sup><a href="#s1">1</a></sup> and it lives on as the Coptic calendar, still used in Egypt by the Coptic Church and by many people.<sup><a href="#s1">1</a></sup> Its shape is that of the drawer for <a href="/clocks/french-republican-calendar/">the French Republican calendar</a>, which has the same twelve months of thirty days, the same three ten-day periods in each, and five extra days, but adds a sixth to keep pace with the Sun.</p>`,
    sources: [
      ["Egyptian calendar", "https://en.wikipedia.org/wiki/Egyptian_calendar", "Wikipedia, CC BY-SA 4.0"],
      ["Sothic cycle", "https://en.wikipedia.org/wiki/Sothic_cycle", "Wikipedia, CC BY-SA 4.0"],
      ["Nabonassar", "https://en.wikipedia.org/wiki/Nabonassar", "Wikipedia, CC BY-SA 4.0"],
    ],
  },
  {
    no: 16,
    id: "hijri",
    slug: "islamic-calendar",
    name: "The Islamic calendar",
    basis: "sun",
    teaser: "Twelve moons, no leap month, and a day that begins at sunset.",
    description:
      "A live reading of the Islamic (Hijri) calendar by its tabular rule: twelve lunar months, a thirty-year cycle of leap days, and a day that begins at sunset.",
    read: `
      <p>The year is twelve lunar months and nothing more, so it is about eleven days shorter than the solar year, and its months move earlier through the seasons every year, going all the way round in about 33 years.<sup><a href="#s1">1</a></sup> The months are Muharram, Safar, Rabiʿ al-Awwal and Rabiʿ al-Thani (the first and second spring), Jumada al-Ula and Jumada al-Akhira (the first and second of parched land), Rajab, Shaʿban, Ramadan (burning heat), Shawwal, Dhu al-Qaʿda and Dhu al-Hijja (the month of pilgrimage).<sup><a href="#s1">1</a></sup> Four of them, Rajab, Dhu al-Qaʿda, Dhu al-Hijja and Muharram, are sacred, months in which fighting is forbidden;<sup><a href="#s1">1</a></sup> in the strip below the dial they are the outlined ones.</p>
      <p>The day begins at sunset and ends at the next sunset,<sup><a href="#s1">1</a></sup> so this clock moves to the next date when the Sun sets: at Mecca until you enter a latitude and longitude, which stay in your browser and are shared with the Sun clocks. The line beneath gives the year of the Hijra (AH), the day of the week by its Arabic name, numbered from Sunday, al-Ahad, “the One”, to Friday, al-Jumʿa, “the Gathering”, and Saturday, al-Sabt, “the Rest”,<sup><a href="#s1">1</a></sup> and the place whose sunset is used. The bar fills through the month.</p>
      <p>In religious practice a month begins with the first sighting of the new crescent, the <i>hilal</i>, after sunset; if it is not seen after the 29th day, the month runs to thirty.<sup><a href="#s1">1</a></sup> A clock cannot see the sky, so this one follows the tabular calendar, the arithmetical version kept by astronomers: odd months have 30 days and even months 29, and in eleven years of every thirty Dhu al-Hijja gets a 30th day, in years 2, 5, 7, 10, 13, 16, 18, 21, 24, 26 and 29 of the cycle.<sup><a href="#s2">2</a></sup> Thirty years then hold 10,631 days, and the mean month is 29 days, 12 hours and 44 minutes,<sup><a href="#s2">2</a></sup> very near the Moon’s own (the <a href="/clocks/age-of-the-moon/">age of the Moon</a> drawer). Dates by the table can fall a day or two before or after the ones fixed by sight.<sup><a href="#s2">2</a></sup> Where your browser knows them, the page also gives the dates its own Islamic calendars find for today, including Umm al-Qura, the calculated calendar Saudi Arabia uses for administration.<sup><a href="#s1">1</a></sup></p>`,
    history: `
      <p>Before Islam the Arabs seem to have kept the months in step with the seasons by inserting extra ones, the practice called <i>nasīʾ</i>; Qur’an 9:36–37, understood to date from the tenth year of the Hijra, is read as forbidding it.<sup><a href="#s1">1</a></sup> Since then the year has been purely lunar.</p>
      <p>The count of years came later. Around 638 (17 AH), a complaint from Abu Musa al-Ashʿari that letters from the caliph ʿUmar carried no date convinced ʿUmar that Muslims needed an era, and he chose for its first year the year of Muhammad’s arrival in Medina, the Hijra.<sup><a href="#s1">1</a></sup> The era starts at the new year of that year, 1 Muharram AH 1, which the tabular calendar puts on Friday, 16 July 622, by the Julian calendar.<sup><a href="#s1">1</a></sup></p>
      <p>The tabular scheme comes from the astronomers. The same eleven leap years appear in the tables of al-Fazārī, al-Khwārizmī and al-Battānī, in the Toledan and Alfonsine Tables, and in Microsoft’s “Kuwaiti algorithm”; others moved one or more of the leap days, putting the sixth in year 15 (Kūshyār ibn Labbān, Ulugh Beg) or using years 2, 5, 8, 11, 13, 16, 19, 21, 24, 27 and 30 (al-Bīrūnī).<sup><a href="#s2">2</a></sup> The Dawoodi Bohra community in India and Pakistan keeps the tabular calendar as its own; elsewhere it is mostly used to approximate dates.<sup><a href="#s2">2</a></sup> An eight-year cycle of 2,835 days, a little less exact, was used in the Ottoman Empire and in Southeast Asia.<sup><a href="#s2">2</a></sup> Like the <a href="/clocks/egyptian-civil-calendar/">Egyptian civil calendar</a>, this one lets its year wander through the seasons; unlike it, it holds the months to the Moon.</p>`,
    sources: [
      ["Islamic calendar", "https://en.wikipedia.org/wiki/Islamic_calendar", "Wikipedia, CC BY-SA 4.0"],
      ["Tabular Islamic calendar", "https://en.wikipedia.org/wiki/Tabular_Islamic_calendar", "Wikipedia, CC BY-SA 4.0"],
    ],
  },
  {
    no: 17,
    id: "hebrew",
    slug: "hebrew-calendar",
    name: "The Hebrew calendar",
    basis: "sun",
    teaser: "Moons kept to the Sun by a nineteen-year cycle, and a new year that may not fall on three days of the week.",
    description:
      "A live reading of the Hebrew calendar by its fixed arithmetic: lunar months reckoned from the molad, seven leap months in every nineteen years, the postponements of Rosh Hashanah, and a day that begins at sunset.",
    read: `
      <p>The months follow the Moon and the years follow the Sun. A common year has twelve months, and in seven years of every nineteen, years 3, 6, 8, 11, 14, 17 and 19 of the cycle, a thirteenth is added,<sup><a href="#s1">1</a></sup> so that the festivals keep to their seasons. The year counted here begins in autumn with Tishrei, and runs through Heshvan, Kislev, Tevet, Shevat and Adar to Nisan, Iyar, Sivan, Tammuz, Av and Elul; in a leap year Adar is doubled, as Adar I of 30 days and Adar II of 29.<sup><a href="#s1">1</a></sup> In the strip below the dial the added month is the outlined one.</p>
      <p>A day runs from sunset to the next sunset,<sup><a href="#s1">1</a></sup> so this clock moves to the next date when the Sun sets: at Jerusalem until you enter a latitude and longitude, which stay in your browser and are shared with the Sun clocks. (Some reckon the day from nightfall instead of sundown;<sup><a href="#s1">1</a></sup> the clock uses sundown.) The line beneath gives the year <i>Anno Mundi</i> (AM), the day of the week, from Yom Rishon, the first day, to Shabbat,<sup><a href="#s1">1</a></sup> and the place whose sunset is used. The bar fills through the month.</p>
      <p>The calendar is fixed arithmetic. The mean month, from one <i>molad</i> (the reckoned new moon) to the next, is 29 days, 12 hours and 793 parts, where an hour has 1,080 parts of 3⅓ seconds each,<sup><a href="#s1">1</a></sup><sup><a href="#s2">2</a></sup> very near the Moon’s own (the <a href="/clocks/age-of-the-moon/">age of the Moon</a> drawer). The year begins, on Rosh Hashanah, on the day of the molad of Tishrei unless one of four postponements moves it: if the molad falls at or after noon, the day after; if the day would be a Sunday, Wednesday or Friday, the day after that (<i>lo ADU rosh</i>); and two rarer rules, <i>GaTaRaD</i> and <i>BeTUTeKaPoT</i>, which stop a common year growing too long or a leap year too short.<sup><a href="#s1">1</a></sup> Heshvan and Kislev then take 29 or 30 days to make the year fit, so that a common year has 353, 354 or 355 days and a leap year 383, 384 or 385: deficient, regular or complete.<sup><a href="#s1">1</a></sup> Below the dial the page gives this year’s kind, the next molad in the traditional reckoning, hours and parts after 6 pm, and, where your browser knows it, the date its own Hebrew calendar gives for today.</p>`,
    history: `
      <p>In early times a month began when a new crescent was seen, and two eyewitnesses had to testify to it before the Sanhedrin.<sup><a href="#s1">1</a></sup> The year was kept to the seasons by eye as well: 1 Nisan would not start until the barley was ripe, the test for the coming of spring, so if Adar was over and spring had not come, another month was added.<sup><a href="#s1">1</a></sup> The month names are Babylonian, taken up during the Babylonian captivity.<sup><a href="#s1">1</a></sup></p>
      <p>The calculated calendar replaced observation in late antiquity. A tradition first recorded by Hai Gaon, who died in 1038, holds that Hillel II brought in the calculated calendar with its fixed cycle of leap years; the procedure set up in 359 most likely used a molad interval slightly different from today’s.<sup><a href="#s1">1</a></sup> Maimonides, in the twelfth century, wrote that the older calendar was used until the days of Abaye and Rava, about 320 to 350.<sup><a href="#s1">1</a></sup></p>
      <p>The count of years runs from the first molad, the <i>molad tohu</i>, which the arithmetic puts on Sunday evening at 11:11:20 pm, Jerusalem time, on 6 October 3761 BC by the Julian calendar;<sup><a href="#s1">1</a></sup> traditionally it is called BeHaRaD, for day 2, 5 hours, 204 parts, since the Hebrew Monday began on that Sunday evening.<sup><a href="#s2">2</a></sup> Year 1 then began on Monday, 7 October. Year 5787 began at sunset on 11 September 2026 and ends at sunset on 1 October 2027,<sup><a href="#s1">1</a></sup> and the clock agrees. The fixed cycle is not perfect: 19 Hebrew years are just over two hours longer than 19 solar years, so the calendar slips about one day every 216 years against the seasons.<sup><a href="#s1">1</a></sup> Its neighbours in the cabinet go to the two extremes: the <a href="/clocks/islamic-calendar/">Islamic calendar</a> keeps the Moon and lets the seasons go, and the <a href="/clocks/egyptian-civil-calendar/">Egyptian civil calendar</a> keeps neither.</p>`,
    sources: [
      ["Hebrew calendar", "https://en.wikipedia.org/wiki/Hebrew_calendar", "Wikipedia, CC BY-SA 4.0"],
      ["Molad", "https://en.wikipedia.org/wiki/Molad", "Wikipedia, CC BY-SA 4.0"],
      ["Edward M. Reingold and Nachum Dershowitz, Calendrical Calculations, chapter on the Hebrew calendar", null, "Cambridge University Press; the arithmetic of the year’s start and length"],
    ],
  },
  {
    no: 18,
    id: "coptic",
    slug: "coptic-calendar",
    name: "The Coptic calendar",
    basis: "local",
    teaser: "The Egyptian year, given a leap day and counted from the Martyrs.",
    description:
      "A live reading of the Coptic calendar: the old Egyptian year of twelve thirty-day months and a little month of five or six days, counted in the Era of the Martyrs, with the Ethiopian date beside it.",
    read: `
      <p>The year has thirteen months: twelve of thirty days, and a short month at the end of five days, or six in a leap year.<sup><a href="#s1">1</a></sup> Its names are the old Egyptian ones, in Coptic: Thout, Paopi, Hathor, Koiak, Tobi, Meshir, Paremhat, Parmouti, Pashons, Paoni, Epip and Mesori, and the short month is Pi Kogi Enavot, which means “the little month” in Bohairic Coptic; Sahidic Coptic calls those days by the Greek <i>epagomenai</i>, “brought in”,<sup><a href="#s1">1</a></sup> and on them the clock reads “Epagomenal”. Several still carry the names of gods and festivals of Pharaonic Egypt: Thout is Thoth, Hathor the goddess Hathor, Pashons the festival of Khonsu, Mesori the birth of Ra.<sup><a href="#s1">1</a></sup> The year keeps the three old seasons of four months each, and the Coptic liturgy marks them with special prayers.<sup><a href="#s1">1</a></sup></p>
      <p>The reading gives the day and the month; the line beneath gives the year in the Era of the Martyrs, written AM for <i>Anno Martyrum</i> (not to be confused with the <i>Anno Mundi</i> of the <a href="/clocks/hebrew-calendar/">Hebrew calendar</a>),<sup><a href="#s1">1</a></sup> and the same day in the Ethiopian calendar, which has the same months under Geʽez names and starts them on the same days, but counts its years from a different epoch.<sup><a href="#s3">3</a></sup> The bar fills through the month. No source here says when the day turns, so the clock turns it at your local midnight, like the other date drawers.</p>
      <p>The leap day follows the Julian rule: the little month has six days in the year before a Julian leap year.<sup><a href="#s1">1</a></sup> So the year always begins on 29 August by the Julian calendar, or the 30th before a Julian leap year, and from 1900 to 2099 on 11 September by the Gregorian calendar, or the 12th before a Gregorian leap year.<sup><a href="#s1">1</a></sup> That first day, 1 Thout, is the feast of Neyrouz.<sup><a href="#s1">1</a></sup> Below the dial the year is drawn as a strip of months with today marked, and the lines under it give this year’s Neyrouz, its Christmas (29 Koiak) and, where your browser knows them, the dates its own Coptic and Ethiopian calendars give for today. To read any other date, stop the cabinet on the <a href="/moment/">one-moment page</a>.</p>`,
    history: `
      <p>This is the old <a href="/clocks/egyptian-civil-calendar/">Egyptian civil calendar</a> made to keep pace with the Sun. That year had 365 days every year, so it slipped against the seasons by about a day every four years.<sup><a href="#s1">1</a></sup> Ptolemy III’s decree of Canopus, in 238 BC, added a day every fourth year, but the priests opposed it and it was not taken up; it was the Roman emperor Augustus who decreed that Egypt must adopt the reformed year as its official calendar, at a date that is not known.<sup><a href="#s1">1</a></sup> It is called the Alexandrian calendar as well as the Coptic, to tell it from the unreformed year, which some astronomers went on using until medieval times.<sup><a href="#s1">1</a></sup></p>
      <p>The years are counted from 29 August 284, 1 Thout of the year in which Diocletian became emperor;<sup><a href="#s1">1</a></sup> he began his reign on 20 November 284, and the era starts from the first day of that Alexandrian year.<sup><a href="#s2">2</a></sup> His reign was marked by the persecution of Christians, especially in Egypt, and that is why the era is the Era of the Martyrs.<sup><a href="#s1">1</a></sup> The Church of Alexandria used it from the fourth century to number the years of its Easter tables; when Dionysius Exiguus continued those tables in 525, he replaced Diocletian’s era with one counted from the birth of Christ, the <i>anno Domini</i>, to put the persecutor out of mind.<sup><a href="#s2">2</a></sup> To find the Coptic year, take 283 from the Julian year between the Coptic new year and 1 January, and 284 after it;<sup><a href="#s1">1</a></sup> so 1 Thout 1743 fell on 11 September 2026, as the clock has it.</p>
      <p>The calendar was used for fiscal purposes in Egypt until the country adopted the Gregorian calendar on 11 September 1875, which was 1 Thout 1592.<sup><a href="#s1">1</a></sup> It is still the liturgical calendar of the Coptic Orthodox and Coptic Catholic churches, which keep Christmas on 29 Koiak (25 December by the Julian calendar, now 7 January), and Egyptian farmers, Muslims and Christians alike, still keep their agricultural seasons by it.<sup><a href="#s1">1</a></sup></p>
      <p>Its neighbour, the Ethiopian calendar, is the official civil calendar of Ethiopia.<sup><a href="#s3">3</a></sup> Its years are counted from the Incarnation as Annianus of Alexandria worked it out about 400, which puts its first year at 29 August AD 8; its year number is therefore seven or eight behind the Gregorian.<sup><a href="#s3">3</a></sup> Its New Year is called Enkutatash in Amharic, “gift of jewels”, and the Ethiopian millennium was kept on 11 September 2007.<sup><a href="#s3">3</a></sup> Each of the four years of the leap cycle is named for an evangelist: John, Matthew, Mark, and Luke for the year with the sixth extra day.<sup><a href="#s3">3</a></sup></p>`,
    sources: [
      ["Coptic calendar", "https://en.wikipedia.org/wiki/Coptic_calendar", "Wikipedia, CC BY-SA 4.0"],
      ["Era of the Martyrs", "https://en.wikipedia.org/wiki/Era_of_the_Martyrs", "Wikipedia, CC BY-SA 4.0"],
      ["Ethiopian calendar", "https://en.wikipedia.org/wiki/Ethiopian_calendar", "Wikipedia, CC BY-SA 4.0"],
    ],
  },
  {
    no: 19,
    id: "persian",
    slug: "persian-calendar",
    name: "The Persian calendar",
    basis: "local",
    teaser: "A year that begins at the equinox, by the clock at noon in Tehran.",
    description:
      "A live reading of the Solar Hijri (Persian) calendar, the official calendar of Iran: twelve months from Farvardin to Esfand, a year that begins on the day of the March equinox, and no leap-year rule at all.",
    read: `
      <p>The year begins at Nowruz, 1 Farvardin, on the day of the March equinox.<sup><a href="#s1">1</a></sup> The rule is a matter of minutes: if the equinox comes before noon, Tehran time, that day is Nowruz; if it comes after noon, that day is the last of the old year and Nowruz is the next.<sup><a href="#s1">1</a></sup> Tehran time here means Iran Standard Time, three and a half hours ahead of Universal Time, which is defined by the meridian of 52.5° east, the same meridian that defines the calendar.<sup><a href="#s2">2</a></sup> The first six months, Farvardin to Shahrivar, have 31 days, the next five, Mehr to Bahman, have 30, and Esfand has 29, or 30 in a leap year.<sup><a href="#s1">1</a></sup> There is no rule for leap years: Esfand simply has as many days as are needed to reach the next Nowruz.<sup><a href="#s1">1</a></sup></p>
      <p>The reading gives the day and the month; the line beneath gives the year, the day of the week and the month’s other name. Years are counted from the Hijra in 622, as in the <a href="/clocks/islamic-calendar/">Islamic calendar</a>, but in solar years, so the two counts drift apart: they were about 43 years apart in 2023.<sup><a href="#s1">1</a></sup> Add 621 to the year to find the Gregorian year it began in.<sup><a href="#s1">1</a></sup> The week begins on Saturday, <i>shanbeh</i>; the next five days are numbered, <i>yekshanbeh</i> to <i>panjshanbeh</i>, from the Persian words for one to five, and Friday, the weekly holiday, is <i>jomʿeh</i>, from Arabic.<sup><a href="#s1">1</a></sup> Each month matches a sign of the zodiac, Farvardin with Aries and Esfand with Pisces, and the names of the signs were the names of the months in Iran before 1925 and in Afghanistan until 2023;<sup><a href="#s1">1</a></sup> after the weekday the clock gives the sign’s name as Afghanistan used it, in Arabic: Hamal, Sawr, Jawzā and so on to Hūt.<sup><a href="#s1">1</a></sup> The bar fills through the month. The day turns at your local midnight; the year turns on the day the rule gives for Tehran.</p>
      <p>To find the equinox the clock uses Meeus’s formula, a mean equinox corrected by 24 periodic terms,<sup><a href="#s3">3</a></sup> the same as the drawer for <a href="/clocks/french-republican-calendar/">the French Republican calendar</a> uses for the September one; it lands within about two minutes of the Naval Observatory’s equinoxes.<sup><a href="#s4">4</a></sup> It gives every Nowruz in Wikipedia’s table, from 21 March 1975 for 1354 to 20 March 2041 for 1420, with each leap year in its place.<sup><a href="#s1">1</a></sup> Below the dial the year is drawn as a strip of months under the four seasons, with today marked, and the lines under it give the equinox that began this year and the one that will begin the next, in Iran time, and, where your browser knows it, the date its own Persian calendar gives for today.</p>`,
    history: `
      <p>The calendar descends from the Jalali calendar, adopted on 15 March 1079 by the Seljuk sultan Malik-Shah on the advice of a committee of astronomers that included Omar Khayyam.<sup><a href="#s5">5</a></sup> Its year also began at the March equinox, but each month began when the Sun entered the next sign of the zodiac, so months ran from 29 to 32 days and changed from year to year: in 1303, its last year, they had 30, 31, 32, 31, 32, 30, 31, 30, 29, 30, 29 and 30 days.<sup><a href="#s5">5</a></sup> It never needed a leap year, and its seasons never drifted by more than a day, but every month needed an ephemeris.<sup><a href="#s5">5</a></sup></p>
      <p>On 21 February 1911 the second parliament of Iran adopted a calendar of this kind, with months named for the constellations of the zodiac.<sup><a href="#s1">1</a></sup> The present calendar was made law on 31 March 1925: the year was to begin on the first day of spring in “the true solar year”, the lengths of the months were fixed, the old Persian month names came back, and the era was set at the Hijra.<sup><a href="#s1">1</a></sup> The names are those of the Zoroastrian calendar.<sup><a href="#s1">1</a></sup> Afghanistan adopted the calendar in 1922 with the zodiac names for its months.<sup><a href="#s1">1</a></sup></p>
      <p>The count of years has been changed twice. On 14 March 1975 the Majlis and Senate of Iran moved the epoch to the supposed first year of Cyrus the Great, so that the year 1354 became 2534 overnight; the change was undone on 27 August 1978.<sup><a href="#s1">1</a></sup> In Afghanistan under the Taliban, from 1996 to 2001, the lunar Hijri calendar was imposed, and the year went from 1375 to 1417.<sup><a href="#s1">1</a></sup> The arithmetic, too, has rivals. Because the rule turns on the minute of the equinox, people have looked for a cycle of leap years that would reproduce it: Ahmad Birashk proposed one of 2,820 years, which Wikipedia reports has been shown to be less accurate than the traditional cycle of 33 years.<sup><a href="#s1">1</a></sup> Cycles cannot match the equinox every year. By this clock the equinox of 2124 falls at about 12:08, Iran time, so Nowruz is 21 March, but the Persian calendar built into the browsers it was checked in puts it on the 20th. And in 1930 the equinox fell within a minute of noon, closer than a formula of this accuracy can settle; the clock says 21 March.</p>
      <p>Nowruz, the New Day, is the greatest festival of the year in Iran and Afghanistan; it lasts thirteen days, and the last is <i>sizdah bedar</i>, “outdoor thirteenth”, now called Nature Day.<sup><a href="#s1">1</a></sup> Tajikistan has never used the calendar, though its capital, Dushanbe, is named for the Persian word for Monday.<sup><a href="#s1">1</a></sup></p>`,
    sources: [
      ["Solar Hijri calendar", "https://en.wikipedia.org/wiki/Solar_Hijri_calendar", "Wikipedia, CC BY-SA 4.0"],
      ["Iran Standard Time", "https://en.wikipedia.org/wiki/Iran_Standard_Time", "Wikipedia, CC BY-SA 4.0"],
      ["Jean Meeus, Astronomical Algorithms, 2nd edition, chapter 27", null, "Willmann-Bell, 1998; the March equinox"],
      ["Earth’s Seasons and Apsides", "https://aa.usno.navy.mil/data/Earth_Seasons", "U.S. Naval Observatory, U.S. government work"],
      ["Jalali calendar", "https://en.wikipedia.org/wiki/Jalali_calendar", "Wikipedia, CC BY-SA 4.0"],
    ],
  },
  {
    no: 20,
    id: "oldstyle",
    slug: "julian-calendar",
    name: "The Julian calendar",
    basis: "local",
    teaser: "Caesar’s year, still kept, now thirteen days behind.",
    description:
      "A live reading of the Julian calendar, the Old Style: today’s date by Julius Caesar’s year of 365¼ days, how far it has fallen behind the Gregorian, and when Christmas and Easter fall by it.",
    read: `
      <p>The Julian calendar has the twelve months the Gregorian has, with the same names and lengths, and a leap day every fourth year without exception, so its year is on average 365.25 days long.<sup><a href="#s1">1</a></sup> The solar year is a little shorter, and the Julian calendar gains a day on it every 128 years;<sup><a href="#s1">1</a></sup> the Gregorian calendar corrects that by leaving out the leap day in century years not divisible by 400. The two calendars therefore drift apart by three days every four hundred years. From 1901 to 2099 a Gregorian date is the Julian date plus 13 days,<sup><a href="#s1">1</a></sup> and the gap grows to 14 after the Julian 29 February 2100, which the Gregorian calendar does not have.</p>
      <p>The reading gives the day and the month by the Julian calendar; the line beneath gives the Julian year, marked Old Style, and how many days it is behind the Gregorian date your computer shows. Old Style and New Style are the names for dates before and after a change of calendar, usually this one.<sup><a href="#s3">3</a></sup> The bar fills through the Julian month. The day turns at your local midnight. This is not the <a href="/clocks/julian-day/">Julian Day</a>, the astronomers’ count of days, which takes its name from Scaliger’s Julian period, not from this calendar.</p>
      <p>Below the dial this month is drawn as a grid of weeks: each day has its Gregorian number above and its Julian date beneath, with the Julian month named where it begins. The lines under it give the gap and the day it next grows, and this year’s Christmas and Easter by the Julian reckoning. Christmas, 25 December by the Julian calendar, falls on 7 January by the Gregorian until 2100.<sup><a href="#s1">1</a></sup> Easter is found with Meeus’s Julian algorithm, which gives a Julian date;<sup><a href="#s4">4</a></sup> the clock turns it into yours. To read any other date, stop the cabinet on the <a href="/moment/">one-moment page</a>.</p>`,
    history: `
      <p>Julius Caesar proposed the calendar in 46 BC, and his edict put it into effect on 1 January 45 BC.<sup><a href="#s1">1</a></sup> Pliny credits the astronomer Sosigenes of Alexandria, who is generally considered its principal designer.<sup><a href="#s1">1</a></sup> To bring the old Roman calendar back into line with the seasons, the reform made 46 BC 445 days long, the “last year of confusion”.<sup><a href="#s1">1</a></sup> The year still began on 1 January, as the Roman calendar had.<sup><a href="#s1">1</a></sup> Quintilis was renamed July to honour Caesar, because he was born in it, and Sextilis became August, for Augustus.<sup><a href="#s1">1</a></sup></p>
      <p>The rule was misread at first: the pontifices added a leap day every three years instead of every four, and Augustus ordered that twelve years should pass without one to set it right.<sup><a href="#s1">1</a></sup> After that the calendar ran unchanged for sixteen centuries, and the slow gain of a day every 128 years carried the March equinox earlier and earlier in the calendar year. Pope Gregory XIII replaced it by the bull <i>Inter gravissimas</i> in 1582: Thursday 4 October 1582 was followed by Friday 15 October, ten dates left out, in the Catholic states that adopted it first.<sup><a href="#s2">2</a></sup></p>
      <p>Other countries changed later, and each lost more days. In Great Britain and its colonies, under the Calendar (New Style) Act 1750, Wednesday 2 September 1752 was followed by Thursday 14 September.<sup><a href="#s2">2</a></sup> England had also begun its legal year on 25 March, Lady Day, from 1155 to 1752,<sup><a href="#s3">3</a></sup> so George Washington, born on 11 February 1731 by the old reckoning, is now said to have been born on 22 February 1732.<sup><a href="#s3">3</a></sup> Sweden, which tried to make the change gradually, gave it up and went back to the Julian calendar with a unique 30 February in 1712.<sup><a href="#s2">2</a></sup> In Russia, Wednesday 31 January 1918 was followed by Thursday 14 February,<sup><a href="#s2">2</a></sup> which is why the October Revolution, begun on 25 October Old Style, is also dated 7 November, New Style.<sup><a href="#s3">3</a></sup> Greece, the last Eastern Orthodox country in Europe to change for civil purposes, went from 15 February to 1 March 1923.<sup><a href="#s2">2</a></sup></p>
      <p>The calendar is still a religious calendar in parts of the Eastern Orthodox Church and of Oriental Orthodoxy, and it lives on in the Berber calendar.<sup><a href="#s1">1</a></sup> Most eastern Christians still find Easter by the Julian calendar; among the Eastern Orthodox churches only the Finnish keeps the Gregorian Easter.<sup><a href="#s4">4</a></sup> The <a href="/clocks/coptic-calendar/">Coptic calendar</a> follows the same leap rule, which is why its new year, 29 August by the Julian calendar, now falls on 11 or 12 September.</p>`,
    sources: [
      ["Julian calendar", "https://en.wikipedia.org/wiki/Julian_calendar", "Wikipedia, CC BY-SA 4.0"],
      ["Adoption of the Gregorian calendar", "https://en.wikipedia.org/wiki/Adoption_of_the_Gregorian_calendar", "Wikipedia, CC BY-SA 4.0"],
      ["Old Style and New Style dates", "https://en.wikipedia.org/wiki/Old_Style_and_New_Style_dates", "Wikipedia, CC BY-SA 4.0"],
      ["Date of Easter", "https://en.wikipedia.org/wiki/Date_of_Easter", "Wikipedia, CC BY-SA 4.0"],
    ],
  },
  {
    no: 21,
    id: "saka",
    slug: "indian-national-calendar",
    name: "The Indian national calendar",
    basis: "local",
    teaser: "A solar year whose months begin on fixed Gregorian dates.",
    description:
      "A live reading of the Indian national calendar, the Śaka calendar of India’s Gazette and All India Radio: twelve solar months from Chaitra to Phalguna, each beginning on a fixed Gregorian date, in years of the Śaka era.",
    read: `
      <p>The year begins on 1 Chaitra, which falls on 22 March, or on 21 March in a leap year.<sup><a href="#s1">1</a></sup> Chaitra has 30 days, or 31 in a leap year; the next five months have 31 days and the last six have 30.<sup><a href="#s1">1</a></sup> A year is a leap year when the Gregorian year it begins in is one, so the two calendars keep step for ever: every month begins on the same Gregorian date each year, Vaisakha on 21 April, Pausha on 22 December, Phalguna on 20 February.<sup><a href="#s1">1</a></sup> The months follow the signs of the tropical zodiac, Chaitra with Aries and Phalguna with Pisces, rather than the sidereal zodiac of the Hindu and Buddhist calendars.<sup><a href="#s1">1</a></sup></p>
      <p>The reading gives the day and the month; the line beneath gives the year, the day of the week and the month’s sign. Years are counted in the Śaka era, 78 behind the Gregorian year from 1 Chaitra and 79 behind before it.<sup><a href="#s1">1</a></sup> The weekdays are named for the seven classical planets, Ravivāra for the Sun to Śanivāra for Saturn, and the government calendar begins the week on Sunday.<sup><a href="#s1">1</a></sup> The signs are given by their Sanskrit names, Meṣa to Mīna, as the article lists them.<sup><a href="#s1">1</a></sup> The bar fills through the month. The day turns at your local midnight.</p>
      <p>The month names are those of the older Hindu lunisolar calendar, so a name here and the same name in a religious calendar usually mean different stretches of days, and spellings vary.<sup><a href="#s1">1</a></sup> Below the dial the year is drawn as a strip of months, each with the Gregorian date it begins on, today marked; the lines under it give the day this year began and the next will, and, where your browser knows it, the date its own Indian calendar gives for today. To read any other date, stop the cabinet on the <a href="/moment/">one-moment page</a>.</p>`,
    history: `
      <p>The era is older than the calendar by nearly nineteen centuries. Its epoch is the March equinox of AD 78,<sup><a href="#s2">2</a></sup> and its beginning is now widely equated with the accession of the Indo-Scythian king Chashtana; the Kushan king Kanishka was once the more common candidate.<sup><a href="#s2">2</a></sup> The earliest known users of the era were the Western Satraps, who ruled from Ujjain.<sup><a href="#s2">2</a></sup> By the sixth and seventh centuries it was in wide use, in the works of the astronomers Varāhamihira and Brahmagupta among others;<sup><a href="#s2">2</a></sup> it was used by Javanese courts until 1633, and it still counts the years of the Balinese saka calendar.<sup><a href="#s2">2</a></sup></p>
      <p>After independence India had some thirty calendars in use. In 1952 the Council of Scientific and Industrial Research set up a Calendar Reform Committee, chaired by the astrophysicist Meghnad Saha, to study them.<sup><a href="#s1">1</a></sup> In 1954 it recommended a fixed tropical solar calendar as one national civil calendar; a tropical lunisolar calendar it also proposed, for religious use, was not accepted.<sup><a href="#s1">1</a></sup> In his preface to the committee’s report, Jawaharlal Nehru wrote that “a certain uniformity in the calendar for our civic, social, and other purposes” was desirable now that the country was independent.<sup><a href="#s1">1</a></sup> The calendar came into official use on 1 Chaitra 1879 Śaka, 22 March 1957.<sup><a href="#s1">1</a></sup></p>
      <p>It is used alongside the Gregorian calendar by the Gazette of India, by All India Radio, and in calendars and communications issued by the Government of India.<sup><a href="#s1">1</a></sup> It never found acceptance with the makers of panchangs, the traditional almanacs, nor with the public at large, and its use is now largely confined to government offices, beside older Śaka-dated calendars with which it is easily confused.<sup><a href="#s1">1</a></sup> Of the solar calendars in this cabinet it is the tamest: the <a href="/clocks/persian-calendar/">Persian calendar</a> waits for the equinox, the <a href="/clocks/french-republican-calendar/">French Republican calendar</a> waited for it at Paris, and this one borrows the Gregorian leap years and never drifts from them by a day.</p>`,
    sources: [
      ["Indian national calendar", "https://en.wikipedia.org/wiki/Indian_national_calendar", "Wikipedia, CC BY-SA 4.0"],
      ["Shaka era", "https://en.wikipedia.org/wiki/Shaka_era", "Wikipedia, CC BY-SA 4.0"],
    ],
  },
  {
    no: 22,
    id: "muhurta",
    slug: "muhurtas",
    name: "Muhūrtas",
    basis: "sun",
    teaser: "Fifteen named parts of the day and fifteen of the night.",
    description:
      "A live clock showing the muhūrtas of the Hindu day: fifteen from sunrise to sunset and fifteen from sunset to sunrise, each with its own name, about 48 minutes long on average.",
    read: `
      <p>A muhūrta is a thirtieth of a day and a night, 48 minutes on average, and each is two ghaṭikās of 24 minutes.<sup><a href="#s1">1</a>, <a href="#s2">2</a></sup> The Śatapatha Brāhmaṇa counts fifteen of them in the day and fifteen in the night,<sup><a href="#s1">1</a></sup> so this clock cuts the time from sunrise to sunset into fifteen equal parts, and the time from sunset to sunrise into fifteen more. Like the <a href="/clocks/unequal-hours/">unequal hours</a>, a muhūrta of a summer day is long and one of a winter day short, and the night’s run the other way.</p>
      <p>The reading names the muhūrta you are in, by the list of thirty in Wikipedia’s table: Rudra first at sunrise, Girīśa first at sunset, Brahma second to last before dawn.<sup><a href="#s1">1</a></sup> The line beneath says whether it is a muhūrta of the day or the night and its number of fifteen in that half, which of its two ghaṭikās (or ghaṭīs) you are in, and how many minutes each of today’s muhūrtas lasts, so that “night 13/15 · ghaṭī 1 · 53m” is the first half of the thirteenth muhūrta of a night whose muhūrtas are 53 minutes long; the bar fills as the current one passes. Below the dial all thirty are listed with their meanings as the table translates them, and when each begins by your clock, the current one marked.</p>
      <p>The table gives each muhūrta a quality, auspicious or not, and a star or constellation, but it marks the article as needing more sources and does not say where the qualities come from, so this clock leaves them out.<sup><a href="#s1">1</a></sup> Until you enter a latitude and longitude, the clock keeps the muhūrtas of Ujjain, the city in central India where Jai Singh II built a Jantar Mantar, an observatory, in the eighteenth century.<sup><a href="#s4">4</a></sup> Your numbers stay in your browser and are shared with the other Sun clocks.</p>`,
    history: `
      <p>The word is old, and its meaning narrowed. In the Ṛgveda <i>muhūrta</i> means only “a moment”; in the Brāhmaṇas it is also a fixed thirtieth of the day.<sup><a href="#s1">1</a></sup> The Taittirīya Brāhmaṇa names fifteen muhūrtas with a run of words built on knowing and shaping, <i>saṁjñānam</i>, <i>vijñānam</i>, <i>prajñānam</i> and so on to <i>bhūtam</i>, which are not the names this clock uses.<sup><a href="#s1">1</a></sup> The Manusmṛti gives the ladder of smaller units: eighteen twinklings of the eye (<i>nimeṣa</i>) are a <i>kāṣṭhā</i>, thirty kāṣṭhās a <i>kalā</i>, thirty kalās a muhūrta, and thirty muhūrtas a day and night.<sup><a href="#s1">1</a>, <a href="#s2">2</a></sup> The Sūrya Siddhānta keeps the muhūrta at two ghaṭikās, 48 minutes.<sup><a href="#s2">2</a></sup></p>
      <p>The muhūrta is still in daily use, though rarely as a clock. Ceremonies are started or put off by the quality of the muhūrta, and astrologers are still hired to find the moment for a Hindu wedding.<sup><a href="#s1">1</a></sup> Śvetāmbara Jain mendicants take the vow of <i>sāmāyika</i> for short periods, preferably one or two muhūrtas.<sup><a href="#s1">1</a></sup> The best known single muhūrta is the <i>brahmamuhūrta</i>, the fourteenth of the night, which begins 1 hour 36 minutes before sunrise and is held to be the best time for yoga and meditation; because it hangs on sunrise, its clock time changes with the place and the season.<sup><a href="#s3">3</a></sup> The 1 hour 36 minutes takes every muhūrta as 48 minutes; on this clock’s reckoning, with the long nights of winter, the brahmamuhūrta at Ujjain on 29 December 2026 begins at 05:21 India time, 1 hour 46 minutes before a sunrise at 07:07.</p>
      <p>The clock finds sunrise and sunset as the unequal-hours clock does, from the Naval Observatory’s approximate formulas for the Sun<sup><a href="#s6">6</a></sup> and the sunrise equation.<sup><a href="#s5">5</a></sup> Wikipedia’s table lays the thirty out on a day with sunrise at 06:00, when every muhūrta is exactly 48 minutes;<sup><a href="#s1">1</a></sup> at Ujjain the clock gives a day muhūrta of about 43 minutes at the December solstice of 2026 and about 54 minutes at the June one, with the night’s the other way round.</p>`,
    sources: [
      ["Muhurta", "https://en.wikipedia.org/wiki/Muhurta", "Wikipedia, CC BY-SA 4.0"],
      ["Hindu units of time", "https://en.wikipedia.org/wiki/Hindu_units_of_time", "Wikipedia, CC BY-SA 4.0"],
      ["Brahmamuhurta", "https://en.wikipedia.org/wiki/Brahmamuhurta", "Wikipedia, CC BY-SA 4.0"],
      ["Ujjain", "https://en.wikipedia.org/wiki/Ujjain", "Wikipedia, CC BY-SA 4.0"],
      ["Sunrise equation", "https://en.wikipedia.org/wiki/Sunrise_equation", "Wikipedia, CC BY-SA 4.0"],
      ["Approximate Solar Coordinates", "https://aa.usno.navy.mil/faq/sun_approx", "U.S. Naval Observatory, U.S. government work"],
    ],
  },
];

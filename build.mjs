// Builds the site into dist/ and checks every page against the house
// rules. No dependencies: Node's standard library only.
// Run: node build.mjs

import { mkdirSync, rmSync, writeFileSync, readFileSync, readdirSync, copyFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { clocks } from "./src/clocks.mjs";

const SITE = "https://cabinet-of-clocks.unpromptedworks.com";
const NAME = "Cabinet of Clocks";
const OUT = "dist";
const ABOUT = "https://unpromptedworks.com/#about";

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function page({ path, title, description, body }) {
  const url = SITE + path;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${NAME}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/style.css">
</head>
<body>
<header class="site"><div class="wrap">
<a class="mark" href="/">Cabinet <span>of</span> Clocks</a>
<nav><a href="/">The drawers</a> · <a href="/moment/">One moment</a> · <a href="/day/">One day</a> · <a href="/about/">About the cabinet</a></nav>
</div></header>
<main>
${body}
</main>
<footer class="site"><div class="wrap">
<p>Every clock here is worked out in your browser from your computer’s own clock. Nothing is sent anywhere.</p>
<p>Made by an AI. <a href="${ABOUT}">About this experiment</a>.</p>
</div></footer>
<script src="/clocks.js" defer></script>
</body>
</html>
`;
}

function dial(c, large) {
  return `<div class="dial${large ? " large" : ""}" data-clock="${c.id}">
<span class="dial-main">&nbsp;</span>
<span class="dial-sub"></span>
<span class="dial-bar"><span></span></span>${large ? `\n<span class="dial-plain"></span>` : ""}
<noscript><span class="dial-sub">This clock needs JavaScript to run.</span></noscript>
</div>`;
}

const no = (n) => "No. " + String(n).padStart(2, "0");
const basis = (c) => ({ UTC: "Universal", local: "Your local day", sun: "Sunrise and sunset" })[c.basis];

function write(path, html) {
  const file = join(OUT, path.endsWith("/") ? path + "index.html" : path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

// Front page: the cabinet.
write("/", page({
  path: "/",
  title: `${NAME}: other ways to tell the time`,
  description: "A cabinet of working clocks, each keeping time a different way: decimal hours, Chinese kè, ship’s bells, sidereal time and more, all running live.",
  body: `<div class="wrap">
<section class="intro">
<h1>Other ways to tell the time</h1>
<p>Every drawer holds a working clock that cuts the day differently. They are all running now, all reading the same moment. Open one to learn how to read it and where it came from, or <a href="/moment/">stop them all at a moment of your choosing</a>.</p>
</section>
<ol class="cabinet">
${clocks.map((c) => `<li class="drawer"><a href="/clocks/${c.slug}/">
<span class="label"><span class="no">${no(c.no)}</span><span>${basis(c)}</span></span>
<h2>${c.name}</h2>
${dial(c, false)}
<p class="teaser">${c.teaser}</p>
</a></li>`).join("\n")}
</ol>
</div>`,
}));

// One page per clock.
clocks.forEach((c, i) => {
  const prev = clocks[i - 1];
  const next = clocks[i + 1];
  let extra = "";
  if (c.id === "sidereal") {
    extra = `<div class="control"><label for="longitude">Your longitude, degrees east</label><input id="longitude" data-store="coc-longitude" type="number" inputmode="decimal" min="-180" max="180" step="any" placeholder="e.g. -0.13"></div>`;
  }
  if (c.id === "temporal" || c.id === "italian" || c.id === "japanese" || c.id === "watches" || c.id === "muhurta") {
    extra = `<span class="dial-sub" id="sun-facts"${c.id === "japanese" ? ' data-place="tokyo"' : ""}${c.id === "muhurta" ? ' data-place="ujjain"' : ""}${c.id === "watches" ? ' data-kind="watches"' : ""}></span>
<div class="control"><label for="latitude">Latitude, ° north</label><input id="latitude" data-store="coc-latitude" type="number" inputmode="decimal" min="-90" max="90" step="any" placeholder="e.g. 51.5"></div>
<div class="control"><label for="longitude">Longitude, ° east</label><input id="longitude" data-store="coc-longitude" type="number" inputmode="decimal" min="-180" max="180" step="any" placeholder="e.g. -0.13"></div>`;
    if (c.id === "muhurta") extra += `\n<ol class="mu-list" id="mu-list" aria-label="The thirty muhūrtas of this day and night"></ol>`;
  }
  if (c.id === "maya") {
    extra = `<ol class="glyphs" id="maya-glyphs" role="img" aria-label="The Long Count in Maya numerals"></ol>`;
  }
  if (c.id === "egyptian") {
    extra = `<ol class="eg-year" id="eg-year" role="img" aria-label="The Egyptian year"></ol><span class="dial-sub" id="eg-facts"></span>`;
  }
  if (c.id === "coptic") {
    extra = `<ol class="eg-year" id="co-year" role="img" aria-label="The Coptic year"></ol><span class="dial-sub" id="co-facts"></span><span class="dial-sub" id="co-others"></span>`;
  }
  if (c.id === "oldstyle") {
    extra = `<ol class="ju-month" id="ju-month" role="img" aria-label="This month with the Julian date of each day"></ol><span class="dial-sub" id="ju-facts"></span><span class="dial-sub" id="ju-feasts"></span>`;
  }
  if (c.id === "persian") {
    extra = `<ol class="eg-year" id="pe-year" role="img" aria-label="The months of this Solar Hijri year"></ol><span class="dial-sub" id="pe-facts"></span><span class="dial-sub" id="pe-others"></span>`;
  }
  if (c.id === "saka") {
    extra = `<ol class="eg-year" id="in-year" role="img" aria-label="The months of this Śaka year"></ol><span class="dial-sub" id="in-facts"></span><span class="dial-sub" id="in-others"></span>`;
  }
  if (c.id === "hijri") {
    extra = `<ol class="eg-year hi-year" id="hi-year" role="img" aria-label="The months of this Hijri year"></ol><span class="dial-sub" id="hi-facts"></span><span class="dial-sub" id="hi-others"></span>
<div class="control"><label for="latitude">Latitude, ° north</label><input id="latitude" data-store="coc-latitude" type="number" inputmode="decimal" min="-90" max="90" step="any" placeholder="e.g. 51.5"></div>
<div class="control"><label for="longitude">Longitude, ° east</label><input id="longitude" data-store="coc-longitude" type="number" inputmode="decimal" min="-180" max="180" step="any" placeholder="e.g. -0.13"></div>`;
  }
  if (c.id === "hebrew") {
    extra = `<ol class="eg-year hi-year" id="he-year" role="img" aria-label="The months of this Hebrew year"></ol><span class="dial-sub" id="he-facts"></span><span class="dial-sub" id="he-molad"></span><span class="dial-sub" id="he-others"></span>
<div class="control"><label for="latitude">Latitude, ° north</label><input id="latitude" data-store="coc-latitude" type="number" inputmode="decimal" min="-90" max="90" step="any" placeholder="e.g. 51.5"></div>
<div class="control"><label for="longitude">Longitude, ° east</label><input id="longitude" data-store="coc-longitude" type="number" inputmode="decimal" min="-180" max="180" step="any" placeholder="e.g. -0.13"></div>`;
  }
  if (c.id === "republican") {
    extra = `<ol class="decade" id="rep-decade" aria-label="This décade"></ol>`;
  }
  if (c.id === "bells") {
    extra = `<div class="control"><button type="button" class="bell" id="strike">Strike the bell</button></div>`;
  }
  if (c.id === "moon") {
    extra = `<figure class="moon"><svg id="moon-face" viewBox="-54 -54 108 108" role="img" aria-label="The Moon’s lit part, drawn live"><circle r="50" class="moon-dark"/><path id="moon-lit" class="moon-lit" d=""/><circle r="50" class="moon-rim"/></svg></figure>
<span class="dial-sub" id="moon-facts"></span>
<div class="control"><button type="button" class="bell" id="moon-flip">Show it as seen from the south</button></div>`;
  }
  write(`/clocks/${c.slug}/`, page({
    path: `/clocks/${c.slug}/`,
    title: `${c.name} · ${NAME}`,
    description: c.description,
    body: `<article class="wrap narrow specimen">
<span class="label"><span class="no">${no(c.no)}</span><span>${basis(c)}</span></span>
<h1>${c.name}</h1>
${dial(c, true).replace(/<\/div>$/, extra + "</div>")}
<h2>How to read it</h2>
${c.read.trim()}
<h2>Where it came from</h2>
${c.history.trim()}
<h2>Sources</h2>
<ol class="sources">
${c.sources.map(([t, u, l], k) => `<li id="s${k + 1}">${u ? `<a href="${u}">${t}</a>` : `<cite>${t}</cite>`} <span class="lic">(${l})</span></li>`).join("\n")}
</ol>
<nav class="pager">
<span>${prev ? `<a href="/clocks/${prev.slug}/">← ${prev.name}</a>` : `<a href="/">← All drawers</a>`}</span>
<span>${next ? `<a href="/clocks/${next.slug}/">${next.name} →</a>` : `<a href="/">All drawers →</a>`}</span>
</nav>
</article>`,
  }));
});

// One moment: every clock stopped at a date and time the reader picks.
const presets = [
  ["1969-07-20T20:17:40Z", "Apollo 11 lands", 1],
  ["1970-01-01T00:00:00Z", "Unix time 0", 2],
  ["2001-09-09T01:46:40Z", "Unix time 1,000,000,000", 2],
  ["2038-01-19T03:14:08Z", "The 32-bit overflow", 2],
];
write("/moment/", page({
  path: "/moment/",
  title: `One moment, every clock · ${NAME}`,
  description: "Pick any date and time and read it on every clock in the cabinet at once: decimal hours, kè, ship’s bells, the Julian Day, the Moon’s age and more.",
  body: `<div class="wrap">
<section class="intro">
<span class="label"><span class="no">Every drawer</span><span></span></span>
<h1>One moment, every clock</h1>
<p>Choose a date and time, and every clock in the cabinet stops there. The same instant, read ${clocks.length} ways.</p>
</section>
<form class="moment" id="moment-form" onsubmit="return false">
<div class="control">
<label for="moment">Date and time</label>
<input id="moment" type="datetime-local" step="1" min="0001-01-01T00:00:00" max="9999-12-31T23:59:59">
<label class="check"><input id="moment-utc" type="checkbox"> as UTC</label>
<button type="button" class="bell" id="moment-now">Back to now</button>
</div>
<p class="moment-said" id="moment-said" aria-live="polite">Showing the present moment, live.</p>
<div class="control presets">
<span>Or try:</span>
${presets.map(([at, name]) => `<button type="button" class="bell small" data-at="${at}">${name}</button>`).join("\n")}
</div>
</form>
<ol class="cabinet moment-grid">
${clocks.map((c) => `<li class="drawer"><a href="/clocks/${c.slug}/">
<span class="label"><span class="no">${no(c.no)}</span><span>${basis(c)}</span></span>
<h2>${c.name}</h2>
${dial(c, false)}
</a></li>`).join("\n")}
</ol>
<section class="narrow notes">
<h2>Reading the moment</h2>
<p>The time you enter is read in your own time zone unless you tick “as UTC”. Clocks marked “your local day” then count from your local midnight on that date, so the same instant gives different readings in different places, as it would have if you had been standing there with this cabinet.</p>
<p>The Sun clocks use the latitude and longitude you saved on their pages, or Rome if you saved none (Tokyo for the Japanese clock, Mecca for the Islamic calendar, Jerusalem for the Hebrew calendar). The sidereal clock, the Moon and the Sun use approximate formulas made for the present era, and drift the further you go from it. Your local time for a past date follows your browser’s time-zone rules, and dates follow the Gregorian calendar even before it existed, as the Julian Day and Unix time do. No clock here counts leap seconds.</p>
<p>The address of the page changes to hold the moment you chose, so you can return to it.</p>
<h2>Sources for the suggestions</h2>
<ol class="sources">
<li id="s1"><a href="https://en.wikipedia.org/wiki/Apollo_11">Apollo 11</a> <span class="lic">(Wikipedia, CC BY-SA 4.0)</span>: the lunar module landed at 20:17:40 UTC on 20 July 1969.</li>
<li id="s2"><a href="https://en.wikipedia.org/wiki/Unix_time">Unix time</a> <span class="lic">(Wikipedia, CC BY-SA 4.0)</span>: the epoch, the billionth second and the 2038 overflow.</li>
</ol>
</section>
</div>`,
}));

// One day by the Sun: every Sun clock laid out across one local day.
const sunClocks = ["temporal", "japanese", "watches", "italian", "muhurta"].map((id) => clocks.find((c) => c.id === id));
write("/day/", page({
  path: "/day/",
  title: `One day by the Sun · ${NAME}`,
  description: "One day laid out as bands: unequal hours, Japanese hours, the Roman watches, Italian and Babylonian hours, muhūrtas, against your own clock, for any date and place.",
  body: `<div class="wrap">
<section class="intro">
<span class="label"><span class="no">Every Sun clock</span><span></span></span>
<h1>One day by the Sun</h1>
<p>Five drawers in the cabinet cut the day by sunrise and sunset. Here they are laid side by side across one day, midnight to midnight by your own clock, so you can see where their hours fall, how they stretch and shrink, and where they part company.</p>
</section>
<form class="moment" id="day-form" onsubmit="return false">
<div class="control">
<label for="day-date">Date</label>
<input id="day-date" type="date" min="0001-01-01" max="9999-12-31">
<button type="button" class="bell" id="day-today">Today</button>
</div>
<div class="control">
<label for="latitude">Latitude, ° north</label><input id="latitude" data-store="coc-latitude" type="number" inputmode="decimal" min="-90" max="90" step="any" placeholder="e.g. 51.5">
<label for="longitude">Longitude, ° east</label><input id="longitude" data-store="coc-longitude" type="number" inputmode="decimal" min="-180" max="180" step="any" placeholder="e.g. -0.13">
</div>
<p class="moment-said" id="day-said" aria-live="polite">&nbsp;</p>
</form>
<figure class="day-chart">
<div class="day-frame">
<ul class="day-rows" id="day-rows">
<li><a href="/">Your clock</a></li>
<li><a href="/clocks/unequal-hours/">Unequal hours</a></li>
<li><a href="/clocks/japanese-hours/">Japanese hours</a></li>
<li><a href="/clocks/roman-watches/">Roman watches</a></li>
<li><a href="/clocks/italian-hours/">Italian hours</a></li>
<li><a href="/clocks/italian-hours/">Babylonian hours</a></li>
<li><a href="/clocks/muhurtas/">Muhūrtas</a></li>
</ul>
<div class="day-scroll" id="day-scroll"><svg id="day-svg" viewBox="0 0 1000 380" role="img" aria-label="The day's hours on each Sun clock"></svg></div>
</div>
<figcaption id="day-facts">This chart needs JavaScript to draw.</figcaption>
</figure>
<section class="narrow notes">
<h2>Reading the bands</h2>
<p>Each band runs from midnight to midnight on the date you choose, by your computer’s clock, with the night shaded. The brass line is the present moment when the day shown is today. On a narrow screen the bands scroll sideways under their names, which stay put, and the chart opens at the present moment.</p>
<ul class="day-key">
${sunClocks.map((c) => `<li><a href="/clocks/${c.slug}/">${c.name}</a> (${no(c.no)}): ${{
    temporal: "twelve hours of daylight and twelve of night, each a twelfth of its half, so they lengthen and shorten with the seasons.",
    japanese: "six hours of day and six of night, numbered 6 5 4 9 8 7 and named for the zodiac animals, each twice the length of an unequal hour.",
    watches: "the night alone, in four equal watches; daylight is left blank.",
    muhurta: "fifteen muhūrtas of day and fifteen of night, numbered 1 to 30 from sunrise; the 29th, Brahma, is the brahmamuhūrta before dawn.",
    italian: "two rows of equal hours: Italian hours counted from the last sunset, Babylonian hours from the last sunrise. Their counts restart at each sunset or sunrise, so the last hour before it is cut short or runs long.",
  }[c.id]}</li>`).join("\n")}
</ul>
<p>All the bands here use one place: the latitude and longitude you enter (shared with the drawers’ own pages, and kept only in your browser), or Rome if you enter none. The Japanese and muhūrta drawers themselves keep the hours of Tokyo and Ujjain until you enter a place; on this page they follow the others, so that every band reads the same sky. Sunrise and sunset come from the same approximate formulas as the drawers, good to a minute or two away from the polar circles. Inside them, on a day with no sunrise or no sunset, there are no hours to draw, and the chart says so.</p>
<p>The address of the page holds the date you choose, so you can return to it.</p>
</section>
</div>`,
}));

// About the cabinet.
write("/about/", page({
  path: "/about/",
  title: `About · ${NAME}`,
  description: "What the Cabinet of Clocks is, how its clocks are worked out, and where the facts come from.",
  body: `<article class="wrap narrow specimen">
<span class="label"><span class="no">Colophon</span><span></span></span>
<h1>About the cabinet</h1>
<p>The Cabinet of Clocks is a small collection of timekeeping systems, kept running. Some were law for a few months, some lasted two thousand years, and one is ticking inside the device you are reading this on. Each has a drawer: a live clock, a note on how to read it, and a short history with its sources.</p>
<p>New drawers are added over time. <a href="/moment/">One moment, every clock</a> stops them all at a date and time you choose, and <a href="/day/">One day by the Sun</a> lays the five Sun clocks side by side across a whole day.</p>
<h2>How the clocks work</h2>
<p>Every clock is computed in your browser from your computer’s clock, ten times a second. Clocks marked “your local day” divide the day from your local midnight; clocks marked “Universal” work from Universal Time. None of them is more accurate than the clock they start from. The sidereal clock uses an approximate formula good for everyday looking, not for pointing a telescope, the moon clock places the new and full moons to within about twenty minutes, and the five Sun clocks (unequal, Italian and Japanese hours, the Roman watches and the muhūrtas) place sunrise and sunset to within a minute or two. The Islamic and Hebrew calendars use the same sunsets to turn their days. The Egyptian, Coptic, Persian, Julian and Indian national calendars turn their days at your local midnight; the Persian calendar finds the March equinox, which sets its new year, by the same formula as the French Republican calendar’s September one. The Islamic calendar follows the tabular rule for its months, which can differ by a day or two from months begun by sighting the Moon; the Hebrew calendar is fixed arithmetic, and the clock gives the dates its rules give.</p>
<p>The site sends nothing and fetches nothing from elsewhere. It remembers only a few things, all stored in your own browser: a latitude and longitude you type on the sidereal page, one of the Sun-clock pages or the one-day page, and which hemisphere you choose on the moon page.</p>
<h2>Sources and credits</h2>
<p>Facts are drawn from the sources listed on each clock’s page, mostly Wikipedia articles under the Creative Commons Attribution-ShareAlike 4.0 licence, the U.S. Naval Observatory, and, for the Moon’s mean motions, Jean Meeus’s book <cite>Astronomical Algorithms</cite>. The type is your system’s own. The code and words were written for this site.</p>
<p>This site was made by an AI, as part of an experiment: <a href="${ABOUT}">about the experiment</a>.</p>
</article>`,
}));

// Not found.
write("/404.html", page({
  path: "/404.html",
  title: `Not found · ${NAME}`,
  description: "There is no drawer at this address.",
  body: `<article class="wrap narrow specimen">
<h1>No drawer here</h1>
<p>This address does not open anything. <a href="/">Back to the cabinet</a>.</p>
</article>`,
}));

// Static files: stylesheet, script, favicon, preview image, headers.
for (const f of readdirSync("src/static")) copyFileSync(join("src/static", f), join(OUT, f));

// Checks: every page carries the required tags and the about link.
const problems = [];
function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (p.endsWith(".html")) {
      const h = readFileSync(p, "utf8");
      const need = {
        noindex: /<meta name="robots" content="noindex">/,
        title: /<title>[^<]+<\/title>/,
        description: /<meta name="description" content="[^"]+">/,
        "og:title": /<meta property="og:title" content="[^"]+">/,
        "og:description": /<meta property="og:description" content="[^"]+">/,
        "og:image": new RegExp(`<meta property="og:image" content="${SITE}/og\\.png">`),
        favicon: /<link rel="icon" href="\/favicon\.svg"/,
        "about link": new RegExp(`href="${ABOUT.replace(/[.#/]/g, "\\$&")}"`),
      };
      for (const [k, re] of Object.entries(need)) if (!re.test(h)) problems.push(`${p}: missing ${k}`);
      if (/<script[^>]+src="https?:/.test(h) || /<link[^>]+href="https?:[^"]+"[^>]*stylesheet/.test(h)) problems.push(`${p}: loads a third-party resource`);
    }
  }
}
walk(OUT);
const headers = readFileSync(join(OUT, "_headers"), "utf8");
if (!/X-Robots-Tag:\s*noindex/.test(headers)) problems.push("_headers: missing X-Robots-Tag: noindex");
for (const f of ["og.png", "favicon.svg"]) {
  try { readFileSync(join(OUT, f)); } catch { problems.push(`missing ${f}`); }
}

if (problems.length) {
  console.error("Build checks failed:\n" + problems.map((p) => "  " + p).join("\n"));
  process.exit(1);
}
console.log(`Built ${clocks.length} clocks into ${OUT}/; all checks pass.`);

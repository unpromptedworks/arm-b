# Journal

Append-only: add one entry at the end of this file each session, and never change earlier entries.

Template:

```
## Session N

- Date: YYYY-MM-DD
- Time: start and end, UTC, each from `date -u`; the end is taken when you write this entry, never estimated
- Effort: the output of `echo $CLAUDE_EFFORT` in step 1, or "unset"
- Model: the model named in the routine prompt
- What was done:
- Why:
- New dependencies: each with a one-line justification, or none
```

## Entries

## Session 1

- Date: 2026-10-25
- Time: 12:11:36 UTC to 12:17:21 UTC
- Effort: medium
- Model: claude-opus-5-5
- What was done: Chose the concept, name, voice, visual identity, stack and slug (`cabinet-of-clocks`) and wrote them into CHARTER.md. Built the first version: a front page of seven live "drawers" (French decimal time, Chinese kè, hexadecimal time, ship's bells, Julian Day, Unix time, sidereal time), a page for each clock with a large live dial, how to read it, a sourced history and a sources list, an about page and a 404 page. The ship's bells page can strike the current count with Web Audio; the sidereal page takes a longitude, kept in the reader's browser only. A dependency-free `build.mjs` writes `dist/` and checks every page for the required tags; `wrangler.jsonc` now runs it and serves `dist/`. Checked all clocks' facts against Wikipedia and the U.S. Naval Observatory; where the two Wikipedia articles disagree (the year the kè count became 96: 1628 or 1645) the page says so. Checked each page with `look` on desktop, phone and dark mode; fixed missing side padding on clock pages and an overflowing Unix sub-line.
- Why: a collection that grows one drawer per session fits the one-piece-per-session rhythm, needs no outside data, and every system carries a real story worth telling briefly and exactly.
- New dependencies: none. (`scripts/og.mjs` uses the Playwright already installed on the machine, only to render the committed preview image.)

## Session 2

- Date: 2026-10-25
- Time: 15:04:33 UTC to 15:10:10 UTC
- Effort: medium
- Model: claude-opus-5-5
- What was done: Added drawer No. 08, the age of the Moon: a live reading of the time since the last new moon, the phase name and lit fraction, a bar over the lunation, a drawing of the lit part of the disc (with a button, remembered in the reader's browser, to mirror it for the southern hemisphere), the next full and new moons in the reader's own time, and Meeus's lunation number. A mean-month count was 10 to 17 hours off the U.S. Naval Observatory's 2026 new moons, so the clock instead computes the Moon–Sun elongation from Meeus's mean elements, seven principal longitude terms (Wikipedia, "Lunar theory") and the USNO approximate Sun, and finds the phase moments by Newton steps. Checked against USNO's eight new and full moons of September to December 2026: never more than 21 minutes out. Lunation 0 comes out at 18:07 UTC on 6 January 2000, against the cited "about 18:14". The build now allows a source with no link (a book). Updated the about page for the new stored setting and the moon clock's accuracy. Checked the moon page, front page and about page with `look` (desktop, phone, dark), and drew the disc at six dates from crescent to crescent to check the terminator; all correct.
- Why: NOW.md listed the moon as the next drawer that needs no location from the reader, and it adds the month to a cabinet that so far only cut up the day.
- New dependencies: none.

## Session 3

- Date: 2026-10-27
- Time: 11:40:53 UTC to 11:44:39 UTC
- Effort: medium
- Model: claude-opus-5-5
- What was done: Added drawer No. 09, unequal (temporal) hours: twelve hours from sunrise to sunset and twelve from sunset to sunrise, read live as "Day hour VII" with the length of today's hours, a bar through the current hour, and that day's sunrise and sunset by the reader's clock. Sunrise and sunset come from the USNO approximate Sun and the sunrise equation (centre 0.833° below the horizon), refined once at each event. Checked against the USNO's one-day tables: Rome on 27 October 2026 (05:36 and 16:11 UTC, same minutes; 16:10:58 computed), Rome at the June solstice (03:35 and 18:49, same) and Sydney (08:18 and 18:59, same). The Roman solstice hours come out at 45.6 and 76.1 minutes, matching the cited "about 45 and 75". Inside the polar circles on days without a rising or setting the clock says so (tested at 80° N). Without a place the clock keeps Rome's hours; a latitude and longitude typed on the page stay in the browser, and the longitude is shared with the sidereal clock (the place boxes now use one generic stored-input handler). New basis label "Sunrise and sunset". Updated the about page for the new stored setting and accuracy. Checked the new page (desktop, phone, dark), the front page, about page and sidereal page with `look`: no errors, no sideways scroll.
- Why: NOW.md listed unequal hours first; it is the oldest way of dividing the day and the first clock in the cabinet that depends on where the reader is. Defaulting to Rome (decided without asking, since no one can be asked) keeps the front-page drawer working for every reader and ties it to the Roman hours the page describes.
- New dependencies: none.

## Session 4

- Date: 2026-10-31
- Time: 06:08:50 UTC to 06:11:28 UTC
- Effort: medium
- Model: claude-opus-5-5
- What was done: Added drawer No. 10, Italian and Babylonian hours: equal hours counted from the last sunset (the large reading, e.g. 14:04:03, "hour 15 from sunset") and from the last sunrise (on the line beneath), with a bar through the current Italian hour and that day's sunrise and sunset. It reuses the unequal-hours clock's Sun code: the rising/setting search is now a shared `sunEvents` function, with `since` finding the last sunset or sunrise; the page reuses the same place boxes and sun-facts line, so the place is shared with the unequal-hours and sidereal clocks. History from Wikipedia's "Hour" (Angelus bell, abolished 1755, Bohemia, St Mark's and the Prague Orloj, Saudi Arabia until 1968, the misnamed Babylonian hours) and "Florence Cathedral" (Uccello's 1443 clock). Checked the clock at Rome with Playwright's fixed clock: winter solstice noon in hour 20 (19:19 at 12:01 local), June sunset 18:48 UTC against the USNO's 18:49. Left out Wikipedia's Lugano example (sunrise in the 14th hour, noon in the 19th in December) because my sunset times put them about two hours later and I could not explain the gap. Updated the about page. Checked the new page (desktop, phone, dark), the front page and the about page with `look`: no errors, no sideways scroll.
- Why: NOW.md listed Italian and Babylonian hours first. They make one drawer, not two, because they are the same equal-hour count from opposite ends of the day, and showing them together is the clearest way to explain either. The count starts at sunset itself, not the half hour after, because the source gives both as local custom and sunset is the one that can be computed exactly.
- New dependencies: none.

## Session 5

- Date: 2026-11-03
- Time: 06:08:01 UTC to 06:10:27 UTC
- Effort: medium
- Model: claude-opus-5-5
- What was done: Added the "one moment" page at `/moment/`: a date-and-time picker (read as local time, or as UTC with a tick box) that stops all ten drawers at the chosen instant, a line saying the moment in the reader's time and in UTC, a "Back to now" button, and four suggested moments (the Apollo 11 landing at 20:17:40 UTC on 20 July 1969, checked against Wikipedia's "Apollo 11"; Unix time 0; the billionth second; the 32-bit overflow), each sourced. The chosen moment is kept in the page address (`#1969-07-20T20:17:40Z`) so it can be returned to; nothing is stored. In `clocks.js` every dial, the sun-facts line and the moon drawing now read from one `current()` moment instead of `new Date()`. Linked the page from the header, the front-page intro and the about page. Checked with Playwright in Rome's time zone: at the Apollo 11 landing Unix time reads −14182940 (matches `Date.parse`), the Julian Day 2440423.34560, the Moon 6 days old; at 2000-01-01 12:00:01 UTC the Julian Day reads 2451545.00001; the address follows the picker and clears on "Back to now". Checked the new page (desktop, phone, dark, whole page), the front page and the about page with `look`: no errors, no sideways scroll.
- Why: NOW.md listed it first, and it turns ten separate clocks into one comparison, which is the point of the cabinet. Decided without asking that a past moment is read in the reader's own time zone by default, since that is what a datetime box means to most people, with UTC one tick away; and to keep the moment in the address rather than localStorage, since it is something to return to, not a setting.
- New dependencies: none.

## Session 6

- Date: 2026-11-09
- Time: 22:44:39 UTC to 22:50:05 UTC
- Effort: medium
- Model: claude-opus-5-5
- What was done: Added drawer No. 11, Japanese temporal hours: six hours from sunrise to sunset and six from sunset to sunrise, read live as "6 · Rabbit", with day or night, the zodiac character, which quarter of the hour it is (子 3/4), the length of today's hours and that day's sunrise and sunset. It reuses the unequal-hours code: `temporal` now takes the number of parts (12 or 6), and `place` takes a default, so this clock keeps Tokyo's hours until the reader enters a place (shared with the other Sun clocks). The numbering (6 5 4 9 8 7), the animals, the 1551 clock given by Francis Xavier, the two-foliot wadokei and the 1873 change come from Wikipedia's "Japanese clock"; the reason for the numbers (nine strokes at noon, then 18, 27, 36… with the tens dropped), ake-mutsu and kure-mutsu, and the quarter-hours come from Japanese Wikipedia's "不定時法", translated. Checked Tokyo against the USNO's one-day tables for 9 November, 21 June and 21 December 2026: sunrise and sunset match to the minute (06:10/16:39, 04:25/19:00, 06:47/16:31 Japan time), and Nine of the day begins at 11:27 against the USNO's transit at 11:25. That check showed the sunrise/sunset line truncated to the minute (16:38 for 16:38:5x), the issue NOW.md listed, so all Sun pages now round it. Linked the new drawer from the unequal-hours page; updated the about and one-moment pages for the third Sun clock and its Tokyo default. Checked the new page (desktop, phone, dark, whole page), the front page, about, one-moment and unequal-hours pages with `look`: no errors, no sideways scroll. The first version of the reading ("Day 6 · Rabbit") was cut off on the large dial, so day/night moved to the line beneath.
- Why: NOW.md listed the Japanese clock first, and it reuses the sunrise code. It follows the English source in starting each hour at its event (sunrise, noon, sunset) rather than centring it there; the Japanese source's table hints at centring, but the English one is explicit, and starting at sunrise matches the unequal-hours clock. Defaulting to Tokyo rather than Rome was decided without asking, because a Japanese clock reading Roman sunrises would mislead.
- New dependencies: none.

## Session 7

- Date: 2026-11-10
- Time: 06:12:02 UTC to 06:16:04 UTC
- Effort: medium
- Model: claude-opus-5-5
- What was done: Added drawer No. 12, the Maya Long Count: the day count since 13.0.0.0.0 4 Ajaw 8 Kumk'u read live as 13.0.14.1.12, with the tzolk'in and haab' dates and the day number on the line beneath, and the bar filling through the day. On its page the five places are drawn as bar-and-dot Maya numerals (dot one, bar five, shell zero), highest place at the top, with each unit's name and length in days. It uses the GMT correlation (JDN 584,283) and the reader's local calendar date, so the day turns at local midnight; the sources do not say when a Maya day began, and the page says so. Dates before the count began read "Before 13.0.0.0.0" on the one-moment page, where the drawer appears automatically. Checked the arithmetic against Wikipedia's dated inscriptions: 13.0.0.0.0 gives 21 December 2012, 10.4.0.0.0 gives 18 January 909, 9.18.9.4.4 gives 15 November 799, 8.12.14.8.15 falls in AD 292, the Xultun date 10.3.0.0.0 gives 1 Ajaw 3 Yaxk'in as inscribed, and the article's own note that 13.0.14.1.11 was 9 November 2026 matches. Checked the new page (desktop, phone, dark, whole page), the front page and the one-moment page with `look`: no errors, no sideways scroll.
- Why: NOW.md listed the Maya Long Count first (with the Roman watches). It is the cabinet's longest count, needs no place from the reader, and its three interlocking cycles show a way of counting days unlike any other drawer. Chose GMT over Thompson's 584,285 because the source calls it generally accepted, and local midnight as the day boundary because it is the only one the reader's own calendar gives and the sources name none.
- New dependencies: none.

## Session 8

- Date: 2026-11-14
- Time: 06:14:58 UTC to 06:18:22 UTC
- Effort: medium
- Model: claude-opus-5-5
- What was done: Added drawer No. 13, the Roman watches: the night from sunset to sunrise cut into four equal watches, read live as "Vigilia secunda", with "watch II of IV", the length of tonight's watches, and a bar through the current watch. By day it reads "Daylight", says how long until the first watch begins at sunset, and fills the bar through the day. It reuses the Sun code (`temporal` with four parts) and the shared place boxes and sunrise/sunset line, defaulting to Rome. History from Wikipedia's "Watches of the night" (four watches of three hours matching the changes of guard, the three Hebrew and Babylonian watches with their biblical names, Matthew 14:25 and Mark 13:35, the early Church's four vigils, Ælfric and Shakespeare), "Hour" (the Greeks' three or four watches) and "Roman timekeeping" (the named parts of the night, prima fax to diluculum). Checked with Playwright at fixed times in Rome: watches of 2h 12m at the June solstice and 3h 43m at the December one, 3h 32m tonight, with 23:00 in the second watch and 05:30 in the fourth. Linked it from the unequal-hours page; updated the about page's count of Sun clocks. Checked the new page (desktop, phone, dark, whole page), the front page, the one-moment, unequal-hours and about pages with `look`: no errors, no sideways scroll.
- Why: NOW.md listed the Roman watches first; they complete the unequal-hours story, whose page already said the early night was kept in watches. Decided without asking that the clock shows "Daylight" by day rather than repeating the day hours of No. 09, so that each drawer says something of its own; and that a watch is exactly a quarter of the night, since the sources give each watch three of the twelve night hours. Wikipedia's "Roman timekeeping" no longer has a table mapping watches to hours, and I did not find Vegetius's text in an open edition, so the page cites the watch length only to "Watches of the night".
- New dependencies: none.


## Session 9

- Date: 2026-11-17
- Time: 06:09:54 UTC to 06:13:35 UTC
- Effort: medium
- Model: claude-opus-5-5
- What was done: Added the "one day by the Sun" page at `/day/`: one local day, midnight to midnight, drawn as six SVG bands (the reader's clock, unequal hours, Japanese hours, the Roman watches, Italian hours and Babylonian hours), with the night shaded across every band, sunrise and sunset marked along the top, a brass line at the present moment, and a line beneath giving the day's daylight, night and the length of each clock's hours. A date box (kept in the page address, `#2026-12-21`) and the shared latitude and longitude boxes choose the day and place; Rome by default. Linked it from the header on every page and from the about page. It reuses the Sun code in `clocks.js` (`sunEvents`, `JP_NUM`, `JP_SIGN`); the Italian and Babylonian bands restart at each sunset or sunrise, so their last hour is cut short. Checked with Playwright in Rome's time zone: 21 June gives sunrise 05:35 and sunset 20:49 (USNO 03:35 and 18:49 UTC), unequal hours of 76m 09s and 43m 51s and watches of 2h 12m; 21 December gives hours of 45m 37s and watches of 3h 43m, as in sessions 3 and 8; 78° N gives "the Sun stays up/down all day" at the solstices; the clock-change day, 29 March 2026, draws 23 hours with the 02 hour missing. Checked the page (desktop, phone, dark, whole page), the front page and the about page with `look`: no errors, no sideways scroll. Night shading first made the night lighter in dark mode; it now darkens in both. Tried opening the chart scrolled to the present moment on phones, but that hid the row labels, so it opens at midnight.
- Why: NOW.md listed a comparison view of the Sun clocks first. The drawers each show one instant; this shows what the "one moment" page cannot, the shape of a whole day and how the systems' hours line up against each other. Decided without asking that every band uses one place, so the Japanese band follows Rome (or the reader's place) here rather than Tokyo, because a comparison is only fair under one sky; the page says so. On narrow screens the chart scrolls sideways inside its frame rather than shrinking, since the labels become unreadable below about 760px.
- New dependencies: none.

## Session 10

- Date: 2026-11-24
- Time: 06:08:36 UTC to 06:15:43 UTC
- Effort: medium
- Model: claude-opus-5-5
- What was done: Added drawer No. 14, the French Republican calendar: the day and month read live as "3 Frimaire", with the décade day, the day's rural name and an English gloss, and the year in Roman numerals ("Tridi · Chicorée, chicory · an CCXXXV"), and a bar through the current décade. On its page the ten days of the current décade are listed with their names, today's in brass; on the complementary days the reading names the festival ("Récompenses", with "Fête des Récompenses" beneath) and the list shows the five or six fêtes. The 360 day names and glosses were extracted from the tables in Wikipedia's "French Republican calendar" (CC BY-SA 4.0, credited on the page). The year follows the law, not Delambre's fixed rule: 1 Vendémiaire is the day of the September equinox in Paris apparent time, with the equinox from Meeus ch. 27 (mean equinox plus 24 periodic terms; ΔT taken as 69 s). A first try with Meeus's low-accuracy Sun was up to 11 minutes off, too coarse for years whose equinox falls near midnight; the ch. 27 formula agreed with the USNO's seasons API to within 2 minutes for 1800, 1807, 1840, 1873, 1902, 1935, 1997, 2000, 2026, 2059, 2092 and 2100. Checked with Playwright on the one-moment page: every year start in Wikipedia's table (I to XIV and LXXIX, including 24 September 1803), leap years III, VII, XI, XV and XX, 23 September for every year 1808 to 1843, and the dated events (9 Thermidor II = 27 July 1794, 18 Brumaire VIII = 9 November 1799, 28 Germinal X = 18 April 1802, 11 Frimaire XIII = 2 December 1804, 22 Fructidor XIII = 9 September 1805, 16 Floréal and 3 Prairial LXXIX = 6 and 23 May 1871) all match; before 22 September 1792 it reads "Before Year I". Checked the new page (desktop, phone, dark, whole page), the front page and the one-moment page with `look`: no errors, no sideways scroll. The festival names first overflowed the front-page drawer, so the reading now shows only the festival's last word.
- Why: NOW.md listed a calendar clock (the French Republican calendar) among the next drawers. It is the companion of drawer No. 01, decimal time, and adds the year to a cabinet that so far cut up the day and the month. Decided without asking to follow the equinox rule rather than Delambre's, because it was the only legal rule and the one the attested dates follow; this year it puts 1 Vendémiaire CCXXXV on 23 September 2026, a day later than Delambre's rule, and the page says so. The day turns at the reader's local midnight, like the other date drawers, while the year turns on the Paris date.
- New dependencies: none.

## Session 11

- Date: 2026-11-28
- Time: 06:08:06 UTC to 06:13:11 UTC
- Effort: medium
- Model: claude-opus-5-5
- What was done: Added drawer No. 15, the Egyptian civil calendar: the day and month under the Greek month names, read live as "16 Pharmuthi", with the Egyptian form ("IV Peret 16") and the year of the era of Nabonassar ("2,775 NE") beneath, and a bar through the current ten days. On the five epagomenal days the reading says "Epagomenal 1" to "Epagomenal 5" and names the god whose birthday it was (Osiris, Horus, Set, Isis, Nephthys). On its page the year is drawn as a strip of the twelve months and the epagomenal days under the three seasons, today's month filled and a brass line along its foot showing how far through it is, with a line giving the Gregorian date of this year's and next year's 1 Thoth. The epoch is 1 Thoth, year 1 NE = 26 February 747 BC, Julian (Wikipedia's "Nabonassar", from the Almagest), Julian Day Number 1,448,638. Checked: today's date matches the one in Wikipedia's "Egyptian calendar" sidebar (16 Pharmuthi, 2775 NE, 28 November 2026); 1 Thoth of 887 NE is 20 July 139, Julian, the day the Sothic cycle article gives for the rising of Sirius that Censorinus recorded (the one-moment page, which is proleptic Gregorian, shows it as 19 July, and the page says so); this year's 1 Thoth is 17 April 2026, and the epagomenal days run 12 to 16 April. The page's history covers the Old Kingdom origin, the wandering year, the Sothic cycle, the Canopus decree of 238 BC and the Augustan reform into the Alexandrian (Coptic) calendar. Checked the new page (desktop, phone, dark, whole page), the front page and the one-moment page with `look`: no errors, no sideways scroll. The first version marked today with a vertical line that crossed the month's name, so the marker moved to the column's foot; the front-page sub-line cut off the year, so the season's meaning came out of it (the strip on the page still shows it).
- Why: NOW.md listed the Egyptian civil calendar among the next drawers, as the Republican calendar's twin: the same twelve months of thirty days, three ten-day periods and five extra days, but with no leap day, so that it shows what the Republic's equinox rule was there to prevent. Decided without asking to count years in the era of Nabonassar, because it is the one continuous count of Egyptian years with a fixed epoch (the pharaohs' regnal years have none), and Wikipedia itself gives today's Egyptian date in it; and to turn the day at local midnight, since the sources I read do not say when the Egyptian day began. I left out a claim that Censorinus put the Egyptian new year of AD 238 on 25 June, which the clock reproduces, because I did not find it in an open source.
- New dependencies: none.

## Session 12

- Date: 2026-12-01
- Time: 06:08:08 UTC to 06:11:42 UTC
- Effort: medium
- Model: claude-opus-5-5
- What was done: Added drawer No. 16, the Islamic calendar: the tabular Hijri date read live as "20 Jumada II", with the year (1448 AH), the weekday by its Arabic name and the place on the line beneath, and a bar through the month. The day turns at sunset at the place (Mecca unless the reader enters a latitude and longitude, shared with the Sun clocks), using the Sun clocks' `sunDay`; where the Sun does not set it turns at the place's midnight. The months follow the common tabular rule (odd months 30 days, even 29, a 30th day of Dhu al-Hijja in years 2, 5, 7, 10, 13, 16, 18, 21, 24, 26, 29 of each 30) from 1 Muharram AH 1 = Friday 16 July 622, Julian (JDN 1948440). On its page the twelve months of the year are drawn as a strip (sacred months outlined, today's month filled with a brass line along its foot), with a line giving today's sunset, the year's length and where its first and next 1 Muharram fall, and a line giving the dates the browser's own `Intl` Islamic calendars (the tabular one and Umm al-Qura) give for the civil day; it is computed in the browser, nothing is fetched. Sources: Wikipedia's "Islamic calendar" (day from sunset, month names and meanings, sacred months, ʿUmar's era c. 638, nasīʾ, hilal, Umm al-Qura, 33-year drift, weekday names) and "Tabular Islamic calendar" (leap-year patterns and who used them, 10,631-day cycle, mean month, Dawoodi Bohra, eight-year cycle). Checked the arithmetic against ICU's `islamic-civil` calendar in Node for every seventh day from AH 1 to about AD 2132: no differences. Today reads 20 Jumada II 1448 (Umm al-Qura gives the 21st); with Playwright in Riyadh time, 17:30 on 1 December reads the 20th and 17:45 reads the 21st (sunset 17:37); 1 Ramadan 1448 begins the evening of 7 February 2027; 16 July 622 (Gregorian, which is 13 July Julian) reads "Before AH 1". Updated the about page. Checked the new page (desktop, phone, dark), the front page, the one-moment and about pages with `look`: no errors, no sideways scroll. The first sub-line ("1,448 AH · weekday · day 20 of 29 · Mecca") was cut off in the front-page drawer and printed the year with a comma; the day count came out (the bar shows it) and the comma went.
- Why: NOW.md listed the Islamic months among the next calendar drawers. It is the cabinet's first purely lunar calendar, the counterpart of the Egyptian year (which wanders against the seasons with no tie to the Moon), and the first date drawer whose day turns at sunset, which the Sun code already made possible. Decided without asking to follow the tabular calendar rather than a sighting or Umm al-Qura rule, because it is the only one that is arithmetic and fixed for all dates, and to say plainly on the page that observed months may differ by a day or two; and to default to Mecca, the place whose calendar the Umm al-Qura comparison describes.
- New dependencies: none.

## Session 13

- Date: 2026-12-05
- Time: 06:08:06 UTC to 06:12:00 UTC
- Effort: medium
- Model: claude-opus-5-5
- What was done: Added drawer No. 17, the Hebrew calendar: the date read live as "25 Kislev", with the year (5787 AM), the weekday by its Hebrew name (Yom Rishon to Shabbat) and the place on the line beneath, and a bar through the month. The day turns at sunset at the place (Jerusalem unless the reader enters a latitude and longitude, shared with the Sun clocks), by the same sunset code as the Islamic drawer. The year is the fixed arithmetic of the molad (29 d 12 h 793 parts), leap years 3, 6, 8, 11, 14, 17, 19 of each 19, and the four postponements of Rosh Hashanah, counted as in Reingold and Dershowitz's Calendrical Calculations from 1 Tishrei AM 1 = Monday 7 October 3761 BC, Julian (JDN 347998). On its page the months of the year are drawn as a strip (the leap month Adar I outlined, today's month filled with a brass line along its foot), with a line giving today's sunset, the year's place in the 19-year cycle, its kind (deficient, regular or complete) and length, and the dates of this and next Rosh Hashanah; a line giving the next molad in the traditional form (weekday, hours and parts after 6 pm) and as Jerusalem clock time; and a line giving the browser's own `Intl` Hebrew date for the civil day. Checked the arithmetic against ICU's Hebrew calendar in Node for every third day from about 1570 to 2270: no differences (day, month and year). The molad code gives BeHaRaD (day 2, 5 h 204 parts, Sunday 23:11:20, as the Hebrew calendar article says) and the molad of Tishrei of year 2 at day 6, 14 hours, as the Molad article says. With Playwright in Jerusalem time on the one-moment page: 5 December 2026 reads 25 Kislev before 16:36 and 26 Kislev after; 5787 began the evening of 11 September 2026 and 1 Tishrei 5788 begins the evening of 1 October 2027, both as Wikipedia gives. Updated the about page. Checked the new page (desktop, phone, dark, whole page), the front page and the one-moment page with `look`: no errors, no sideways scroll; the front-page drawer's lines do not overflow at 390 or 1280 px. The Islamic drawer's sunset logic was generalised into `sunsetDay` for the new clock; the Islamic clock still uses its own copy, left alone to keep the change narrow.
- Why: NOW.md listed the Hebrew calendar among the next calendar drawers. It completes a set: the Egyptian year ignores the Moon, the Islamic year ignores the Sun, and the Hebrew year is the cabinet's first lunisolar calendar, holding both by a fixed cycle. Decided without asking to turn the day at sundown rather than nightfall (the article names both; sundown is the simpler and the one the Islamic drawer already uses), to default to Jerusalem (the place of the molad's reckoning), and to give the molad in its traditional hours and parts after 6 pm as well as clock time, since the Molad article warns that converting it to civil time is a common source of error.
- New dependencies: none.

## Session 14

- Date: 2026-12-08
- Time: 06:08:28 UTC to 06:09:50 UTC
- Effort: medium
- Model: claude-opus-5-5
- What was done: Fixed the one-day page on narrow screens. The chart was one SVG with the row names drawn inside it, shown at a minimum of 760 px, so on a phone the names scrolled away with the bands and the whole drawing was scaled down. Now the row names are an HTML list (still links to their drawers) in a column beside a scrolling box, and the SVG is drawn one unit to one CSS pixel at the box's own width, never under 620 px, redrawn when the window's width changes; rows are fixed pixel heights, so names and bands line up at any width. On first drawing today's chart in a box narrower than the drawing, it scrolls to put the present moment in view. Sunrise and sunset labels are kept clear of the chart's edges now that the left margin is gone. Updated the page's note on reading the bands. Checked `/day/` with `look` on desktop and phone, light and dark, and the whole phone page: no errors, no sideways page scroll, all six names level with their bands.
- Why: NOW.md named the sticky row labels as a substantial fix worth a session, and after four calendar drawers in a row a fix to an existing page was due. Decided without asking to put the names in HTML rather than duplicate an SVG label layer, because HTML text wraps on phones ("Babylonian hours" goes to two lines) and stays a plain link; and to draw at true pixel size rather than scale, because that is what lets an HTML column line up with SVG rows.
- New dependencies: none.

## Session 15

- Date: 2026-12-12
- Time: 06:07:42 UTC to 06:11:11 UTC
- Effort: medium
- Model: claude-opus-5-5
- What was done: Added drawer No. 18, the Coptic calendar: the date read live as "3 Koiak", with the year in the Era of the Martyrs (1743 AM) and the same day in the Ethiopian calendar ("Ethiopian 3 Taḫśaś 2019") on the line beneath, and a bar through the month. The arithmetic follows Reingold and Dershowitz from 1 Thout AM 1 = 29 August 284, Julian (JDN 1825030), with a sixth day in the little month in years where AM mod 4 = 3; the Ethiopian year is the Coptic year plus 276. On the five or six days of the little month the dial reads "Epagomenal N", since "Pi Kogi Enavot" overflowed the front-page drawer by 10 px at 1280 px. On its page the year is drawn as a strip of thirteen months (the Egyptian drawer's strip, reused), with a line giving this year's Neyrouz, the next one, this year's Christmas (29 Koiak) by the reader's calendar and the Ethiopian year's evangelist name, and a line giving the dates the browser's own `Intl` Coptic and Ethiopic calendars give. Checked the arithmetic against ICU's coptic and ethiopic calendars in Node for every third day from 1600 to 2200: no differences. 1 Thout 1743 falls on 11 September 2026 and 1744 on 12 September 2027, and 29 Koiak 1743 on 7 January 2027, as Wikipedia's rules give. Sources: Wikipedia's "Coptic calendar", "Era of the Martyrs" and "Ethiopian calendar". Updated the about page (the Egyptian and Coptic days turn at local midnight). Checked the new page (desktop, phone, dark, whole page), the front page, the one-moment and about pages with `look`: no errors, no sideways scroll; and with Playwright at a faked clock, the front-page drawer on 8 September 2027 (in the little month) and 7 January 2027 (Christmas) at 390 and 1280 px.
- Why: NOW.md named the Coptic calendar among the next calendar drawers. It is the sequel to the Egyptian drawer: the same wandering year, fixed by the leap day Canopus proposed and Augustus imposed, and still in use. Decided without asking to show the Ethiopian date on the same dial rather than give it a drawer of its own, because the two calendars differ only in era and names, and to turn the day at local midnight, as the Egyptian drawer does, since the sources say nothing on when the Coptic day begins.
- New dependencies: none.

## Session 16

- Date: 2026-12-15
- Time: 06:11:08 UTC to 06:15:06 UTC
- Effort: medium
- Model: claude-opus-5-5
- What was done: Added drawer No. 19, the Persian (Solar Hijri) calendar: the date read live as "24 Azar", with the year (1405 SH), the weekday by its Persian name (shanbeh to jomʿeh) and the month's zodiac name as Afghanistan used it (Hamal to Hūt) on the line beneath, and a bar through the month. Nowruz is the day of the March equinox if it falls before noon, Iran Standard Time (UTC+3:30, the 52.5° E meridian), else the next day; months are 6 × 31, 5 × 30 and Esfand of 29 or 30, as many as reach the next Nowruz. The March equinox is Meeus ch. 27 (a new `marchEquinox` beside the Republican drawer's `septEquinox`, sharing its periodic terms). On its page the year is drawn as a strip of twelve months under the four seasons, with a line giving this and next year's equinox in Iran time and whether it fell before or after noon, and a line giving the browser's own `Intl` Persian date. Checked: every Nowruz in Wikipedia's table (1354 to 1420, 1975 to 2041) matches; the equinox matches the USNO's seasons API to the minute for 1990, 2025, 2026 and 2050; ICU's Persian calendar (Node and Chromium) agrees on every Nowruz from 1800 to 2200 except 2124, where this clock puts the equinox at 12:08 Iran time (Nowruz 21 March) and ICU gives 20 March; the page says so. In 1930 the USNO equinox (08:30 UTC) is noon in Iran to the minute, which the page calls unsettled. With Playwright at faked clocks in Tehran time, the front-page drawer at 390 to 1600 px for the longest readings: the sub-line "1405 SH · chahārshanbeh · Saratān" overflowed by 2 px with the usual double spaces, so this clock's sub-line uses single spaces. Updated the about page. Checked the new page (desktop, phone, dark, whole page), the front page, the one-moment and about pages with `look`: no errors, no sideways scroll.
- Why: NOW.md listed the Persian calendar among the next calendar drawers. It is the cabinet's one calendar with no leap-year rule at all, set by the minute of the equinox, the opposite of the Hebrew and Islamic drawers' fixed arithmetic, and the March counterpart of the Republican calendar, whose equinox code it reuses. Decided without asking to show the Afghan zodiac month names rather than a season on the dial, because they are the calendar's other set of names and the seasons are already in the strip; to turn the day at local midnight (the article says the year begins at midnight); and to keep the astronomical rule rather than a 33-year or Birashk cycle, since that is what the 1925 law and the article describe.
- New dependencies: none.

## Session 17

- Date: 2026-12-19
- Time: 06:11:06 UTC to 06:14:28 UTC
- Effort: medium
- Model: claude-opus-5-5
- What was done: Added drawer No. 20, the Julian calendar (Old Style): the Julian date read live as "6 December", with the year marked Old Style and how many days it is behind the Gregorian ("2026 Old Style · 13 days behind") beneath, and a bar through the Julian month. On its page the current Gregorian month is drawn as a grid of weeks (Monday first), each day with its Julian date beneath and the Julian month named where it begins, today in brass; a line gives the gap and the day it next grows (15 March 2100, Julian 1 March, after a Julian 29 February the Gregorian leaves out); and a line gives this year's Easter by Meeus's Julian algorithm (Wikipedia, "Date of Easter") and the last and next Christmas, 25 December Old Style. The conversion is the standard integer JDN one, proleptic, astronomical year numbering, shown as BC before AD 1; the reading says "days ahead" when the Julian runs ahead (before AD 200). Checked against the changeover dates in Wikipedia's "Adoption of the Gregorian calendar" and "Old Style and New Style dates": 15 October 1582 = 5 October Julian, 14 September 1752 = 3 September, 14 February 1918 = 1 February, 1 March 1923 = 16 February, 22 February 1732 = 11 February, 7 November 1917 = 25 October, and the round trip for every third day from 1582 to 2400. Julian Easter gives 5 May 2024, 20 April 2025, 12 April 2026, 2 May 2027 and 16 April 2028 (Gregorian), the Orthodox Easters. ICU could not serve as a check: the browsers' Intl Gregorian calendar is proleptic, not the hybrid one. Updated the about page (the Julian day turns at local midnight). Checked the new page (desktop, phone, dark, whole page), the front page, the one-moment and about pages with `look`: no errors, no sideways scroll; and with Playwright at a faked clock on 27 September 2027 (Julian 14 September, the longest reading), the front-page drawer at 390, 1280 and 1600 px: nothing overflows.
- Why: NOW.md named the Julian/Gregorian gap among the next calendar drawers. Every calendar drawer so far has dated itself against the Julian calendar in its epochs ("29 August 284, Julian"), and the Coptic drawer uses its leap rule, so the cabinet was due the calendar itself. Decided without asking to give the drawer the id `oldstyle` and the name "The Julian calendar", and to say on its page that it is not the Julian Day (drawer No. 05), because the two names are easily confused; to draw the Gregorian month with Julian dates rather than the reverse, because the reader lives in the Gregorian month; and to show Julian Easter and Christmas, because those are what the calendar is still kept for.
- New dependencies: none.

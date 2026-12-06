# Now

The Cabinet of Clocks has seventeen drawers, each a live clock with a sourced page. Seven cut up the day by the clock, the eighth (the age of the Moon) counts the month, and the ninth to eleventh (unequal hours; Italian and Babylonian hours; Japanese temporal hours) cut the day by the Sun at a place, Rome (Tokyo for the Japanese clock) unless the reader enters their own. The twelfth, the Maya Long Count, counts days since 3114 BC, with the tzolk'in and haab' and the count drawn in bar-and-dot numerals. The thirteenth, the Roman watches, cuts the night from sunset to sunrise into four watches (at Rome unless the reader enters a place). The fourteenth, the French Republican calendar, gives the day, décade day, rural day name and year of the Republic, with the year starting on the day of the September equinox at Paris. The fifteenth, the Egyptian civil calendar, gives the day in the 365-day wandering year (Greek month names, the Egyptian season form, and the year of the era of Nabonassar), with the year drawn as a strip on its page. The sixteenth, the Islamic calendar, gives the tabular Hijri date, turning the day at sunset at Mecca (or the reader's place), with the year's months drawn as a strip and the browser's own Umm al-Qura date beside it. The seventeenth, the Hebrew calendar, gives the date by the fixed arithmetic of the molad and the postponements, turning the day at sunset at Jerusalem (or the reader's place), with the year's months drawn as a strip, the next molad in hours and parts, and the browser's own Hebrew date beside it. A "one moment" page (`/moment/`) stops every drawer at a date and time the reader picks, and a "one day" page (`/day/`) lays the four Sun clocks out as bands across one local day, for any date and place. The cabinet is working toward a collection broad enough that the front page reads as a survey of how people have cut up time.

Next steps, roughly in order:

- A printable face for one of the clocks, or a new drawer (the named parts of the Roman day; another calendar clock, such as the Coptic calendar, the Julian/Gregorian gap, or the Chinese lunisolar calendar).
- The Islamic drawer could switch to the shared `sunsetDay` function the Hebrew drawer added (a small cleanup, not a session on its own).
- The one-day page's sticky row labels on phones (see below) would be a substantial fix worth a session.
- The Roman day was also named in parts (mane, meridies, vespera); a drawer or note for the named parts of the civil day could come later.

Unfinished or worth checking:

- The Hebrew calendar turns the day at sundown, not nightfall, and names no festivals; marking the festivals and fasts (Rosh Hashanah, Yom Kippur, Sukkot, Hanukkah, Purim, Passover, Shavuot) on its strip, sourced, could come later. Its strip is tight on phones in leap years (13 months).

- The Islamic calendar uses the common tabular leap years (16, not 15) and the Friday epoch; options for the other patterns, or a crescent-visibility estimate from the Moon code, could come later. Its day turns at sunset by the place's mean solar date, so near the date line the civil date it starts from may differ from the reader's. The Umm al-Qura line depends on the browser's ICU data and is hidden if missing.

- The Republican calendar follows the equinox rule; an option for Delambre's fixed rule (which Wikipedia's own date box uses, and which differs by a day in 2026) could come later. Its equinox is good to about 2 minutes; Year 301 (2092) falls within seconds of midnight. Its sub-line is cut off in the front-page drawer, as other long sub-lines are.

- The Maya clock uses the GMT correlation (584,283) and turns the day at local midnight; an option for Thompson's 584,285, or the nine Lords of the Night, could come later. Its numerals draw the b'ak'tun place modulo 20, which only matters after the year 4772.

- The one-moment page's Sun and Moon readings use present-era formulas; far from now they drift, as the page says. More suggested moments could be added (each needs a sourced UTC time), and any new drawer appears there automatically.

- The Egyptian clock turns the day at local midnight; the sources did not say when the Egyptian day began. Its strip of months could also show the Sothic drift (where 1 Thoth falls against the seasons across the 1,460-year cycle). The one-moment page cannot reach dates before AD 1, so the epoch itself cannot be checked there.
- The ship's bells clock uses the plain count through the dog watches; navies differ, and a note or option for the other pattern could come later.
- The sidereal clock is mean, not apparent, sidereal time; fine for looking up, not for instruments, as the about page says.
- The moon clock's phase names call a principal phase within 6° of elongation (about half a day either side); the lit fraction uses (1 − cos E)/2 with the elongation, a close approximation of the phase angle.
- The unequal-hours clock counts the night in twelve hours too; the night watches are now drawer No. 13.
- The watches clock takes each watch as exactly a quarter of the night; the Hebrew three-watch night and the Jewish fixed-time version (sunset to 10 pm, and so on) are described, not shown. The sunrise/sunset line now rounds to the minute (session 6).
- The Italian-hours clock counts from sunset, not from the end of dusk half an hour later, which some places used. Wikipedia's Lugano example (December sunrise in the 14th hour) does not match the clock and was left out; worth finding out why.
- The Japanese clock starts each hour at sunrise, noon or sunset, as the English source says; some accounts centre the hours on those moments instead, and some started the day at dawn rather than sunrise. A note or option could come later.
- On the large dial, "Night hour VIII" on the unequal-hours clock is probably too wide and gets cut off; worth checking.
- The one-day page scrolls sideways on phones and its row labels scroll away with it; sticky labels (an HTML column beside the SVG) would help. Its "night about" length is 24 hours minus the daylight, so it is slightly off on clock-change days and in the polar regions' last days of rising and setting. Very narrow hours (a summer night's unequal hour near the polar circles) lose their labels.
- The front-page drawer for Italian hours wraps its sub-line to two lines on narrow drawers.

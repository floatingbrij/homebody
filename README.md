# homebody.floatingbrij.com

The website for Homebody, a home server for people who have never opened a terminal. Plain HTML, CSS and JavaScript with no build step. Any static file server will run it, for example `python3 -m http.server`.

## What each part is for

- **The house** (`app.js`, `house.js`): what the product can do, room by room.
- **Should you even do this?** (`worth.js`): a sum that can tell people not to bother. Prices and watts are starting points in one table at the top of the file.
- **The fire drill** (`drill.js`, `pictures.js`): an illustration of a feature that is not built yet. The page says so. Remove "Not ready yet" only when the app really does it.
- **What works today**: keep both lists true with every release.

The pages are now edited by hand. The old generator (`brand/build.py`, outside this repository) would overwrite them.

## How it moves, and why

Things people touch run on springs (`motion.js`), so they can be interrupted at any moment. Text and layout never bounce. Visitors who ask for less motion get the same page without it.

| Principle | Where |
|---|---|
| Exaggeration | A lamp flares past full brightness before it settles |
| Origin awareness | The card opens out of the room that was pressed |
| Staggering | The cord lights the house from the attic down |
| Squash and stretch | Rooms and the email button give under a press |
| Rubber banding | The cord gives less the further it is pulled |
| Doherty threshold | The card changes in the same moment as the press |
| Anticipation | A bulb warms while the finger is still down |
| Fitts's law | The whole room is the button, and its name too |
| Slow in, slow out | The sky eases from night to dusk |
| Hick's law | One suggested app per room, with the rest folded away |
| Follow through | Lamps and the cord keep swinging after a press |
| Arcs | A spark flies from the room to the card on a curve |
| Von Restorff effect | Yellow means a light, the open room or the email button |
| Timing | Presses take about 120 ms, cards 260 ms, the sky 1.6 s |
| Interruptible motion | Rooms can be switched faster than they animate |
| Secondary action | The record spins and the cat's tail moves in the open room |
| Solid drawing | Ceilings cast shadows, and the card and button have an edge |
| Frequency of use | The spark and stagger play once per room, then get out of the way |
| Peak-end rule | A fully lit house is the high point, and a door that lights up ends the page |

Bricolage Grotesque is in `fonts/` under the SIL Open Font License. The logo is the letter h drawn as a house: the stem is the chimney and the arch is a lit front door. Files are in `brand/`.

## Lessons
The eight lessons are written in `tools/build.py`. Run `python3 tools/build.py` after changing them, or the menu, which it copies to every page. Edit the results in `learn/` only through it. Their larger parts (the sum, the fire drill and the comparison) are in `tools/parts/`. `stack.js` comes from the app: run `node tools/site-data.mjs <this folder>/stack.js` in homebody-app.

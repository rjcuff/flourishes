# Make a flourish

1. `npx flourishes new cart-added` writes one that works. Change that file.
2. `npx flourishes check <file>` explains mistakes. Fix them all.
3. `npx flourishes strip <file>` draws 24 frames in one svg, with the hit marked. Look at it. You can not judge motion from code.

## One little story

Say it in one sentence first: "It lifts, drops into place, and the color runs down it like ink." If something in the sentence does not cause the next thing, leave it out.

## Rules that make them a family

1. Flat and quiet. Filled, rounded shapes in `currentColor`, with holes cut out by `cut()`, and `TONE` for the quieter part. No gradients, shadows or thickness. It has to be clear at 24 pixels.
2. Color is the news. The icon has the color of the text until the hit, and then turns into its own. The player does that, so never write a color in `draw`.
3. Small moves. 2 to 6 units out of 64, 3 to 10 percent in size, 5 to 12 degrees. Let `spring()` settle with one small overshoot at most, so a grip of 0.4 or more.
4. One part leads. The others follow it 40 to 100 ms later, and smaller. `<g ${move(weigh(time, { hit: 145 }))}>` around everything gives it weight: it dips, hits and springs back up from its base.
5. The first move starts at 0, because it answers the press. It goes a little the other way first.
6. Falling is `during(..., 'in')`, arriving is `'out'`, and `hop()` goes up and comes down.
7. Lines are drawn, with `draw` from 0 to 1. Things that leave travel in a curve.
8. `impact` is the moment of the hit. The loudest sound is about 5 ms before it.
9. The buzz is the fourth number of a sound, in ms: `[145, 'drop', 0.9, 24]`. Light is 10, a normal hit 16 to 24, heavy 26 to 45, and `[10, 60, 20]` is buzz, pause, buzz. It fits what the icon does: a lid that shuts is one heavy buzz, an error is two. If the hit comes within 80 ms, leave the first one out with 0.
10. The hit comes within 250 ms. Only a wait may take longer.
11. No confetti, sparks or drops. It ends in the pose it began with.

`draw(time, id, fill)` gets a time in ms and returns svg for that moment, on a 64 by 64 grid. `fill` goes from 0 to 1 as it gets its color, for shapes that fill up. Start the id of every mask and clip path with `id`. It has to give the same drawing for the same time, so no `Math.random` and no `Date`.

`toggles: true` makes it switch on and off. `keeps: true` leaves it in color when it is over.

## For the community page

A shared one is data instead of code. `npx flourishes new --share checked-in` writes `checked-in.json`, and `check` and `strip` work on it too. When it is good, and the person wants to share it, `npx flourishes share checked-in.json` checks it and says how to send it in. Ask for their name and link, never guess them.

- `parts` are drawn from back to front. Each has a `shape`, the d of an svg path, and is `solid` or a `line`. `holes` are cut out of it, and `tone` makes it quieter.
- `moves` is a list in the order of time: `{ "at": 170, "y": -4, "ease": "out" }` means that by 170 ms it is 4 units up. What a move leaves out stays as it was. There is `x`, `y`, `turn`, `wide`, `high`, `seen` (0 to 1) and `draw` (0 to 1, for lines).
- `ease` is `linear`, `in`, `out`, `inOut`, or `settle` for a small bounce. `around` is the point it turns and grows around.
- End every part where it began.

# Composing the page

Defaults for the sketches and the build. The project's own scale and grid win.

## Section shapes

Choose by content, and use each shape once per page at most:

| Shape | Good for |
| --- | --- |
| Poster: one line fills the width | A name, a promise |
| Index: full-width rows | Many items, read by title |
| Uneven pair: 7 or 8 columns against 3 or 4 | A few strong pictures |
| Wall: mixed sizes, some cells left empty | A body of visual work |
| Strip that scrolls sideways | A real sequence only |
| Sticky picture, text scrolls beside it | Steps, a mechanism |
| Statement: one large paragraph | A point of view |
| Figures | Real numbers only |
| Full-width picture | One image that deserves it |
| Closing footer | The name or the action, large, with real links |

## Structure

- Hang everything from two or three vertical lines, the same ones all the way
  down the page.
- Vary the space between sections on purpose: three or four set amounts, given
  by meaning, not one padding repeated.
- Any frame you stop on should look composed, not only the opening.

## Large type

- Make a real jump between display and text sizes. A gentle scale reads as a
  template.
- Over about 60px: line height 0.9 to 1.05, letter spacing -0.02 to -0.05em.
  Check by eye for each family. Accented capitals (É, À) and descenders are the
  first to be clipped, so test with them.
- A line that must fill a box is sized from the box: `container-type:
  inline-size` on the parent, then `font-size: clamp(3rem, 18cqi, 20rem)`.
- Pull a very large first letter left by a few hundredths of an em so its stem,
  not its side bearing, sits on the column edge.
- Choose the family for the idea. Fraunces, Instrument Serif, Playfair and
  Inter are the reflex picks: use one only for a reason you can state.
- Serve two families at most from the project itself, in `woff2`, only the
  weights used. Check that the licence allows it.

## Phone

Compose it again at 390px, do not shrink the desktop:

- Set the display size again, and make sure a short word never breaks.
- Replace `1fr` rows that push content down with `auto` rows. They leave a hole
  on a tall screen.
- Turn wide strips into native sideways scrolling with snap points.
- Replace anything that needs hover: the preview becomes a thumbnail in the
  row.
- Keep the signature in an adapted form.

Look at 1920px as well: cap the line length and the display size.

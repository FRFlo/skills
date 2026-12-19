# Making the idea move

For a page whose direction includes a signature. `animate` and `choreograph`
own the timings, `animation-performance` the frame rate, `better-accessibility`
the reduced-motion and pause rules. The project's motion tools come first; this
needs no library.

## One value drives everything

When several things express the idea (a light, a shadow, a label, a colour),
compute them from **one** value: the scroll position, the hour, the pointer or
the current chapter. They then always agree.

```js
// apply(value, drift) sets the few elements that carry the idea.
// Returns a cleanup: call it when the page or component goes away.
export function drive(stage, apply, rest = 0) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let visible = false;
  const value = () => {
    const box = stage.getBoundingClientRect();
    const room = box.height - innerHeight;
    return room > 0 ? Math.min(1, Math.max(0, -box.top / room)) : rest;
  };
  const tick = (time) => {
    apply(value(), Math.sin(time / 3000) * 0.01);
    frame = requestAnimationFrame(tick);
  };
  const update = () => {
    cancelAnimationFrame(frame);
    if (reduced.matches) apply(rest, 0);
    else if (visible) frame = requestAnimationFrame(tick);
  };
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  observer.observe(stage);
  reduced.addEventListener('change', update);
  update();
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    reduced.removeEventListener('change', update);
  };
}
```

- Write `transform` and `opacity` on those elements directly. A CSS variable on
  a parent restyles everything inside it on every frame.
- Take labels and light or dark switches from `value` alone. Adding `drift`
  makes them flicker near a threshold.
- Choose `rest` as the most readable and striking state. It is what people see
  with reduced motion.

To let the signature play while the opening is in view, give the opening more
height than the screen and keep its content in place:

```css
.opening { height: 190svh; }
.opening > .stage { position: sticky; top: 0; height: 100svh; overflow: clip; }
@media (prefers-reduced-motion: reduce) { .opening { height: auto; } }
```

## At rest

The thing that carries the idea may keep a slow, small drift, as `drift` does
above. It stops off screen and with reduced motion. Never add a floating shape
to look alive, and never drift blocks of text. Anything prominent that moves by
itself for more than five seconds needs a visible pause button. A page that
stays still is a valid choice.

## Answering the visitor

Choose **one** response per role and use it everywhere. Two or three for the
whole page is plenty.

| Role | Response |
| --- | --- |
| Main action, project link | Moves in the page's verb: a fill, an arrow that travels, a picture that shifts inside its frame |
| Navigation | An underline that draws, a marker that slides |
| Link in a paragraph | Underlined at rest, the line changes on hover |
| Legal, social | A colour change is enough |

Put hover styles inside `@media (hover: hover)` and repeat them on
`:focus-visible`. With reduced motion, keep a visible change and drop the
movement.

A preview that follows the pointer must also close on scroll: `pointerleave`
does not reliably fire when the page moves under a still pointer.

## Between pages

- A clicked thumbnail can grow into the next page's main picture: give both the
  same `view-transition-name`, unique on each page. Without support the
  link still works.
- Add a loading screen only when something must load before the page makes
  sense. It shows real progress, stays under 2.6s in all, and its last frame is
  the first frame of the opening.

## Canvas and WebGL

Only when the idea cannot be shown with HTML, CSS and pictures.

- Keep the real text and `<img>` in the page. The main content never exists
  only in the canvas.
- One canvas, pixel ratio capped at 2, stopped off screen and in a hidden tab.
- Load it after the opening has painted.
- Design the version without it: reduced motion, no WebGL or data saving must
  look finished, not broken.

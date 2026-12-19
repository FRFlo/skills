# Ready to hand over

Faults that show up in finished-looking pages. Check the ones that apply.

## Missing facts

- Keep the page's texts and items in one file when the project has no other
  place for them, so the owner can replace them without touching the markup.
- Mark each sample entry in the data (`placeholder: true`), label it on the
  page, and list it in the report.
- A project or case page tells: what was made and for whom, the problem, the
  decision that solved it, details with captions, what happened. Leave out the
  result when nobody supplied one.

## States people miss

- **Every end.** Scroll each kind of page to its last pixel. Openings get the
  attention; footers and inner pages hide the faults.
- **Changing backgrounds.** All text follows through one colour set at the
  root. Read it at every stage, the 404 included.
- **Fixed elements.** They never cover content and stay readable over pictures.
- **First frame.** Start from the strongest state, not the faint beginning of
  an animation.
- **Short pages.** A scroll value has no meaning when the page cannot scroll:
  give it a set state.
- **No script.** Content stays visible.
- **Touch.** No text says "hover", and nothing is reachable only by hovering.
- **Decorative copies of a word** (shadow, echo) sit outside the heading, with
  `aria-hidden="true"`.

## Public pages

- One `<h1>`, `lang`, and a title and description of their own on every page.
- Canonical link, share image of 1200 by 630 that loads, favicon, sitemap and
  `robots.txt`, all with the production address.
- Structured data (`Person`, `Organization`, `Product`) only for facts shown on
  the page.
- A 404 that returns status 404, speaks in the page's voice and leads back.

## Speed

Measure the production build with a slowed phone profile (4x CPU, slow 4G),
never the development server:

| Measure | Aim |
| --- | --- |
| Main content painted (LCP) | under 2.5s |
| Layout shift (CLS) | under 0.05 |
| Page weight | under 3MB |
| JavaScript, compressed | under 300KB |

Give pictures their dimensions, load the main one first and the ones further
down lazily.

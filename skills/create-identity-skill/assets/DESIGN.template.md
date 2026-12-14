<!-- Template. Replace everything between < >, delete sections with nothing proven to say, then number the rest.
     Small product: keep 1, 3 with 4, 5, 6, 10, 13 and 16, about 100 lines in all.
     Present tense: what the code does today. Pending decisions go in "Governance". -->
# <Product>: identity and design system

This document describes the identity of <Product> on <surfaces>. Values come from `<token files>`. When it differs from the code, the code is right: fix this document in the same change. Pending decisions are in [Governance](#16-governance).

> Last full review: <date>.

## 1. Essence

<Product> <does what> for <whom>, who use it <in which situation>.

| Trait | What it changes on screen |
| --- | --- |
| **<Trait>** | <Observable consequence> |

**It is not**: <anti-reference and the sign that would give it away>.

**Principles**, from strongest to weakest when they conflict:

1. **<Principle>.** <What it decides.>

## 2. Name and logo

Written **<Name>**, never <wrong forms>.

| File | Content | Use |
| --- | --- | --- |
| `<path>` | <version> | <where> |

Size, clear space, dark mode: <rules>. Never: <distortions seen or likely>.

## 3. Colour

Layers: <raw palette> → <semantic roles> → <utilities>. A component only uses roles.

| Role | Light | Dark | Use | Never |
| --- | --- | --- | --- | --- |
| `<token>` | `<value>` | `<value>` | <role> | <neighbouring misuse> |

Dark mode: <trigger, tint, how depth is shown>.

## 4. Contrast

Computed on the rendered colour. Text 4.5:1, large text and controls 3:1.

| Pair | Light | Dark |
| --- | --- | --- |
| `<text>` on `<surface>` | <x.xx> | <x.xx> |
| `<forbidden pair>` (**forbidden**) | <x.xx> | <x.xx> |

## 5. Type

<Family>, loaded from <source>, fallback <stack>.

| Role | Size / line | Weight | Use |
| --- | --- | --- | --- |
| `<role>` | <x / y> | <n> | <where> |

Minimum size: <n>. Figures: <tabular where>. Formats: <helpers>.

## 6. Space and layout

Base <n> px. Inside a group <n>, between groups <n>, between sections <n>. Page widths <…>, breakpoints <…>, control heights <…>.

## 7. Shape, depth and focus

| Element | Radius | Separation |
| --- | --- | --- |
| <controls> | <n> | <border, shadow or tone> |

Focus: <style, offset, contrast>. Layers: <order>.

## 8. Icons and images

<Library>, <size>, <stroke>, <colour>. <Emoji, illustrations, gradients: where, or never.>

## 9. Motion

| Token | Value | Use |
| --- | --- | --- |
| `<token>` | <ms or curve> | <type of movement> |

| Element | Properties | Open / close | Origin |
| --- | --- | --- | --- |
| <dialog> | <opacity, scale> | <a / b ms> | <centre> |

Nothing moves <keyboard, frequent actions>. Reduced motion: <what stays, what goes>.

## 10. Components

In `<folder>`. A look that comes back becomes a variant, not an override.

### <Button>

| Variant | Looks like | When |
| --- | --- | --- |
| `<variant>` | <appearance> | <use> |

## 11. Patterns

| Need | Component | Rule |
| --- | --- | --- |
| Page | `<Page>` | <composition> |
| Empty state | `<…>` | Why it is empty, then the next action |
| Error | `<…>` | <…> |
| Loading | `<…>` | <…> |
| Confirmation | `<…>` | <…> |

## 12. Data

Order of chart colours: <…>. Missing value: <…>. Thresholds: <…>. Status never by colour alone.

## 13. Voice

Language: <…>. Form of address: <…>, except <…>.

| Text | Formula | Real example |
| --- | --- | --- |
| Button | <…> | <…> |
| Error | <…> | <…> |

| Say | Not |
| --- | --- |
| <product term> | <synonym to avoid> |

## 14. Accessibility

Target: <level>. Checked: <what, how, when>. Rules specific to this product: <…>.

## 15. Other surfaces

| Surface | Shared | Different on purpose | Source or command |
| --- | --- | --- | --- |
| <email> | <…> | <…> | `<command>` |

## 16. Governance

- **Add a colour**: <files, themes, measure>.
- **Change the brand colour**: <every mirrored file>.
- **Add a component**: <start from, showcase>.
- **Checks**: `<command>` covers <…>, does not see <…>.

**Keep** (said by the user, quoted): <…>.

**Present, not to be removed without a decision**: <effects and details found>.

| # | Finding | Decision | By | Change to make | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | <measure> | <choice, and the refused option if an agent might propose it again> | user / delegated / agent | <files> | ◇ to confirm / ☐ decided / ☑ applied |

While a line is not ☑, the sections above describe the present. `agent` lines are defaults until the user confirms them.

## 17. Do and avoid

| Do | Avoid |
| --- | --- |
| <right choice> | <mistake really made> |

## 18. File index

| Subject | File |
| --- | --- |
| <tokens> | `<path>` |

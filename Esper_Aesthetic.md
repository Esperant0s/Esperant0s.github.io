# Esper: theme and aesthetic

## Concept: "always watching"

The whole site is built around one image: a spiked, burning eye on a dark, warm
night. Everything else (the fire colors, the rising heat in the background, the
glows) comes from that eye. The mood is a little eerie and playful, closer to a
game than a portfolio template, but still easy to read.

## Pillars

1. **Dark and glowing.** Near-black pages; light comes from glows, not drop
   shadows. Accents read as heat: flame-colored text glow, a pulsing halo, a
   white-hot laser charge.
2. **Pixel-terminal type.** Monocraft (a Minecraft-style monospace) for
   everything. Headings stay at weight 400 with no letter-spacing, so they feel
   like a game menu, not a magazine.
3. **Alive but calm.** Things move on their own, but slowly: ASCII characters
   rise like heat shimmer, the spikes flicker, the halo breathes. Visitors can
   pause all of it, and reduced-motion settings are respected.
4. **Flat, no chrome.** Almost no rounded corners or shadowed cards. Borders are
   thin 1px lines in `--line`. The eye and the background do the decorating.
5. **One thing that reacts.** The eye follows the pointer, likes being petted
   and gets angry (laser lockout) when clicked too fast. Personality lives in
   the eye, not in every button.

## Color system

Each theme is just **seven base colors**; everything else is mixed from them
with `color-mix()` in `style.css`.

| Token | Role | Halloween Glow (default) |
|---|---|---|
| `--bg` | page background | `#0A0A0A` |
| `--bg-2` | raised surfaces | `#1A121A` |
| `--bg-3` | deepest tint, scrollbar | `#3D1A3D` |
| `--text` | body text | `#F7EBDD` |
| `--accent` | hot highlight, eyeball | `#FFB627` |
| `--accent-2` | flame, iris, background characters | `#FF6700` |
| `--pop` | small details, iris center | `#9B1D20` |

Derived from those: `--text-0` (headings), `--muted` and `--dim` (picked to pass
WCAG AA in every theme), `--line` (borders at 3:1 or better), the four flame
steps and the whole eye palette.

Rule: **a new theme sets only these seven**, plus `--accent-text` if the accent
is too dark to use as text. Add it to `style.css` as a `[data-theme="id"]` block
and list it in `js/themes.js`.

Themes (all dark): Halloween Glow (default), Synthwave Night, Luxury Gold,
Midnight Jewel, Noir Neon, Devtool Dark, GitHub Dim, Midnight Violet, Midnight
Teal, Midnight Rose, Midnight Amber, Cyberpunk Glow, Noir Cinema. The default,
and the identity, is warm autumn fire; the rest are variations on it.

## Type and spacing

- One fluid base size, `clamp(0.94rem, 0.5vw + 0.5rem, 3rem)`, with everything
  else in rem/em, so it scales from phones to 4K and follows browser zoom.
- Scale: h1 `2.6rem`, h2 `1.6rem`, h3 `1.15rem`. The home title goes bigger,
  `max(2.6rem, min(7vw, 9vh))`.
- Body line height 1.75, so the monospace has room to breathe.

## Interaction

- Links use text marks: nav links get a `/` slash and a sliding arrow, external
  links get a `↗` that nudges on hover.
- Hover and focus are a glow plus a small movement, never a filled box.
- Transitions are short (0.15–0.25s, ease). Pages slide in the direction of the
  menu order.

## Voice

First person, casual, a bit odd ("unique and always watching"). Short and
friendly, no corporate wording.

## Don'ts

- Light themes or white backgrounds.
- A second typeface.
- Rounded cards, heavy drop shadows, gradient buttons.
- Fast or constant motion that can't be paused.
- Hardcoded hex colors in components; use the derived tokens.

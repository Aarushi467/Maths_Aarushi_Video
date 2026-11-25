# Radical Red Design System
**Project Matrix: Neo-Brutalist × Swiss International Typographic Design**
*Creative Direction & Visual Token Specifications*

---

## 1. Design Philosophy

The visual language of **PROJECT MATRIX** rejects the clichés of contemporary digital education: glowing purple neon curves, floating particle swarms, sci-fi HUDs, and sterile presentation templates. 

Instead, it draws inspiration from:
- **Swiss International Typographic Style (Josef Müller-Brockmann, Wim Crouwel)**: Uncompromising grid systems, flush-left alignment, structured whitespace, asymmetrical weight distribution, and rigorous mathematical clarity.
- **Neo-Brutalism**: High-contrast geometric shapes, bold structural borders (3px–6px solid black), raw functional typography, visible architectural scaffolding, and unapologetic physical presence.
- **Experimental Editorial Motion Graphics**: Hard graphic cuts, oversized kinetic numbering, sliding modular panels, precision cell animations, and electric signal-red interventions that demand attention.

---

## 2. Definitive Colour Palette (The 4 Official Tokens)

No supplementary accent colors are permitted. Every pixel on screen derives strictly from these four tokens:

| Token Name | Hex Code | Semantic Role & Mathematical Purpose |
|---|---|---|
| **BONE WHITE** | `#F4F0E8` | Primary background canvas, inverted cards, high-contrast negative space. |
| **INK BLACK** | `#151515` | Structural borders, mathematical notation, primary typography, grid dividers, inactive matrix brackets. |
| **SIGNAL RED** | `#D92332` | Active operations, highlighted rows/columns, active intermediate calculations, critical dimensional rules. |
| **STONE GREY** | `#A5A49C` | Secondary annotations, background grid lines, dimension badges, inactive entries, index subscripts ($a_{ij}$). |

---

## 3. Typography Scale & Hierarchy

All fonts follow modern grotesk and monospaced geometric traditions.

- **Primary Grotesk**: Space Grotesk / Inter / Helvetica Neue
- **Numerical & Code Monospace**: JetBrains Mono / Space Mono / Courier New

| Level | Size (px) | Weight | Line Height | Letter Spacing | Font Family | Usage |
|---|---|---|---|---|---|---|
| **Display XXL** | 120px | 900 (Black) | 1.0 | -0.04em | Grotesk | Scene title hooks, hero numbers |
| **Display XL** | 80px | 800 (ExtraBold) | 1.05 | -0.03em | Grotesk | Section headers, equation titles |
| **Title L** | 48px | 700 (Bold) | 1.15 | -0.02em | Grotesk | Operation badges, major step calls |
| **Headline M** | 36px | 600 (SemiBold) | 1.25 | -0.01em | Grotesk | Card headers, property titles |
| **Body L** | 24px | 500 (Medium) | 1.4 | normal | Grotesk | Explanatory narrative prose |
| **Matrix Numerals** | 56px | 700 (Bold) | 1.0 | 0.02em | Monospace | Primary matrix numbers ($1, 2, 3, 4$) |
| **Calculation Math** | 36px | 600 (SemiBold) | 1.2 | 0.01em | Monospace | Intermediate math: $(1 \times 2) + (2 \times 1)$ |
| **Micro Dimension** | 18px | 700 (Bold) | 1.0 | 0.08em | Monospace | Dimension tags: `2 × 2`, `m × n` |

---

## 4. The 12-Column Swiss Grid (1920 × 1080)

The canvas is governed by an exact mathematical grid:
- **Canvas Resolution**: $1920 \times 1080$ pixels (16:9).
- **Horizontal Screen Margins**: $96\text{px}$ (left & right).
- **Vertical Screen Margins**: $64\text{px}$ (top & bottom).
- **Active Grid Width**: $1920 - (2 \times 96) = 1728\text{px}$.
- **Active Grid Height**: $1080 - (2 \times 64) = 952\text{px}$.
- **Columns**: 12 equal columns.
- **Column Width**: $114\text{px}$.
- **Gutter Width**: $32\text{px}$ ($12 \times 114 + 11 \times 32 = 1368 + 352 = 1720\text{px} \approx 1728\text{px}$).

---

## 5. Geometric Framing & Neo-Brutalist Component Rules

1. **Brutal Borders**:
   - Primary Cards: `4px solid #151515`.
   - Structural Matrix Enclosures: `4px solid #151515` with crisp `12px` bracket wings.
   - Active Highlighting: `3px solid #D92332` with `#D92332` background tint (or solid red fill with `#F4F0E8` text).
2. **Matrix Brackets**:
   - Custom SVG rectangular bracket ends ($[$ and $]$) with geometric square corners (`strokeWidth: 5px`, `stroke: #151515`).
   - Signal Red brackets trigger when the entire matrix is evaluated or activated.
3. **Badges & Tags**:
   - Rectangular, zero border-radius, `2px solid #151515`.
   - Monospaced, uppercase, bold tracking.

---

## 6. Motion Standards & Easing Physics

In keeping with editorial neo-brutalism, transitions are crisp and assertive:
- **Primary Snappy Spring**:
  `spring({ frame, fps, config: { damping: 15, mass: 0.6, stiffness: 180 } })`
- **Editorial Bezier Curves**:
  - Punch In: `Easing.bezier(0.16, 1, 0.3, 1)` (snappy ease-out, no overshoot)
  - Graphic Cut / Wipe: `Easing.bezier(0.7, 0, 0.84, 0)` (hard acceleration)
- **Cell Reveal Timing**:
  - Entry reveal: 8 frames ($0.26\text{s}$)
  - Calculation expansion: 12 frames ($0.4\text{s}$)
  - Hold duration: Minimum 45 frames ($1.5\text{s}$) per mathematical deduction.

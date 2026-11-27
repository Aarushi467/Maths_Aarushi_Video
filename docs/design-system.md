# Radical Red Design System
**Project Matrix: Neo-Brutalist × Swiss International Typographic Design**  
*Creative Direction & Visual Token Specifications (Phase 2 Enhanced)*

---

## 1. Design Philosophy

The visual language of **PROJECT MATRIX** rejects the clichés of contemporary digital education: glowing purple neon curves, floating particle swarms, sci-fi HUDs, and sterile presentation templates. 

Instead, it draws inspiration from:
- **Swiss International Typographic Style (Josef Müller-Brockmann, Wim Crouwel)**: Uncompromising grid systems, flush-left alignment, structured whitespace, asymmetrical weight distribution, and rigorous mathematical clarity.
- **Neo-Brutalism**: High-contrast geometric shapes, bold structural borders (3px–6px solid black), raw functional typography, visible architectural scaffolding, and unapologetic physical presence.
- **Experimental Editorial Motion Graphics & Animation Grammars (Phase 2 Research Integration)**:
  - **3Blue1Brown Math Grammar (`huashu-art-motion/t1_3b1b`)**: Invariant concept-to-color semantic binding, smooth quintic transformation easing, and zero drift during cognitive pauses ("Wait时静止").
  - **Vox Editorial Collage (`huashu-art-motion/y2_vox`)**: Tactile paper cards, high-contrast ink stamps, technical measurement brackets, and registration crosshairs (`+`).
  - **Lemo-Opuscar Directing Grammar (`lemo-opuscar`)**: The 3-second hook rule, single-turn narrative arc, climactic "Native Move" (3D basis vector morphing and non-commutativity collision), and -14 LUFS audio mastering.
  - **HyperFrames Transition System (`hyperframes`)**: Deterministic dual-blade and split-shutter wipes.
  - **React-Three-Fiber / Three.js Math Space**: Angled 2.5D isometric coordinate transformations mapping unit basis vectors $\hat{i}$ and $\hat{j}$.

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
- **Columns**: 12 equal columns ($114\text{px}$ width with $32\text{px}$ gutters).
- **Brutalist Borders**: $4\text{px}$ solid Ink Black outlines with $8\text{px} \times 8\text{px}$ solid drop shadows.

---

## 5. Animation Physics & Mathematical Easing Curves

1. **Quintic Smootherstep Function ($S_2$)**:
   $$S_2(t) = 6t^5 - 15t^4 + 10t^3, \quad t \in [0, 1]$$
   - First and second derivatives are zero at endpoints ($S_2'(0) = S_2'(1) = 0$, $S_2''(0) = S_2''(1) = 0$).
   - Applied to basis vector morphing and smooth spatial shears.
2. **Remotion Spring Physics**:
   - `snappy`: `{ damping: 15, mass: 0.6, stiffness: 180 }` (cards, brackets).
   - `punchy`: `{ damping: 12, mass: 0.4, stiffness: 220 }` (floating numbers, stamps).
   - `gentle`: `{ damping: 20, mass: 1.0, stiffness: 120 }` (camera tracking).
3. **Dual-Blade Cinematic Wipe Transition**:
   - Skewed angular polygon blade ($-16^\circ$ slant) in Signal Red sweeping across canvas, trailing an Ink Black opaque curtain.
   - 25-frame duration separating major architectural sections.

---

## 6. Sound Architecture & Foley Synchronization

- **Mastering Target**: -14 LUFS integrated loudness with -1.0 dBFS true peak.
- **Ambient Bed**: Subtle low-frequency electronic drone (`ambient_grid.mp3`) at 10% volume.
- **Procedural Foley Events**:
  - `whoosh.mp3`: Scene openings, dynamic wipes, major section changes.
  - `snap.mp3`: Matrix bracket locks, row/column scanning changes, addition pairings.
  - `stamp.mp3`: Computation completion stamps, dimension validation seals, non-commutativity warning.

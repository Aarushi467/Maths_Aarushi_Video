# PROJECT MATRIX
## THE ART OF MATHEMATICAL STRUCTURE
### An Educational Animation Film on Matrices & Matrix Operations

[![Radical Red](https://img.shields.io/badge/Art%20Direction-Radical%20Red-D92332.svg)](#)
[![Format](https://img.shields.io/badge/Format-1080p%2030fps%20MP4-151515.svg)](#)
[![Academic Level](https://img.shields.io/badge/Curriculum-Linear%20Algebra%20%28M3%29-A5A49C.svg)](#)
[![Engine](https://img.shields.io/badge/Engine-Remotion%20%2F%20React%20%2F%20TypeScript-F4F0E8.svg)](#)

---

## 1. Overview & Learning Objectives

**PROJECT MATRIX** is a five-minute, motion-designed educational mathematics film conceptualized and engineered to demystify matrices, dimension compatibility, and matrix operations for undergraduate Linear Algebra and Calculus students.

Rejecting generic presentation slides, glowing sci-fi templates, and screen-recorded lectures, the film adopts an uncompromising **Neo-Brutalist × Swiss International Typographic Style** aesthetic named **Radical Red**.

### Key Pedagogical Topics Taught:
1. **Matrix Definition**: Rectangular arrays organizing numbers into horizontal rows and vertical columns.
2. **Dimensions & Entries**: $m \times n$ dimensionality and formal coordinate indexing ($a_{ij}$).
3. **Matrix Addition ($A + B$)**: Dimension identity requirement and entrywise arithmetic.
4. **Scalar Multiplication ($2A$)**: Uniform scaling of every internal entry.
5. **Matrix Multiplication ($AB$)**: The centerpiece sequence explaining *why* inner dimensions must match, demonstrating the row-by-column dot product procedure, and calculating every intermediate term.
6. **Non-Commutativity ($AB \neq BA$)**: Geometric and algebraic proof that multiplication order matters.
7. **Mathematical Interpretation**: Viewing matrices as geometric operators and linear transformations rather than static data grids.

---

## 2. Canonical Worked Examples

All operations in the film utilize the canonical matrices:

$$
A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}, \quad B = \begin{pmatrix} 2 & 0 \\ 1 & 2 \end{pmatrix}
$$

### Verified Results:
- **Addition**:
  $$A + B = \begin{pmatrix} 1+2 & 2+0 \\ 3+1 & 4+2 \end{pmatrix} = \begin{pmatrix} 3 & 2 \\ 4 & 6 \end{pmatrix}$$
- **Scalar Multiplication**:
  $$2A = \begin{pmatrix} 2 \cdot 1 & 2 \cdot 2 \\ 2 \cdot 3 & 2 \cdot 4 \end{pmatrix} = \begin{pmatrix} 2 & 4 \\ 6 & 8 \end{pmatrix}$$
- **Matrix Multiplication ($AB$)**:
  $$AB = \begin{pmatrix} (1 \cdot 2) + (2 \cdot 1) & (1 \cdot 0) + (2 \cdot 2) \\ (3 \cdot 2) + (4 \cdot 1) & (3 \cdot 0) + (4 \cdot 2) \end{pmatrix} = \begin{pmatrix} 4 & 4 \\ 10 & 8 \end{pmatrix}$$
- **Non-Commutativity Demonstration ($BA$)**:
  $$BA = \begin{pmatrix} (2 \cdot 1) + (0 \cdot 3) & (2 \cdot 2) + (0 \cdot 4) \\ (1 \cdot 1) + (2 \cdot 3) & (1 \cdot 2) + (2 \cdot 4) \end{pmatrix} = \begin{pmatrix} 2 & 4 \\ 7 & 10 \end{pmatrix} \neq AB$$

---

## 3. Definitive Visual Identity: Radical Red

The film enforces a strict four-token color system:

| Token Name | Hex Code | Role |
|---|---|---|
| **Bone White** | `#F4F0E8` | Primary background canvas and inverted cards |
| **Ink Black** | `#151515` | Typography, structural borders, matrix brackets, grid lines |
| **Signal Red** | `#D92332` | Active operations, highlighted rows/columns, calculations |
| **Stone Grey** | `#A5A49C` | Secondary notes, inactive elements, coordinate subscripts |

---

## 4. Repository Structure

```
├── docs/
│   ├── design-system.md              # Radical Red tokens, Swiss grid, typography
│   ├── mathematical-verification.md   # Mathematical proofs and step-by-step arithmetic
│   ├── repository-research.md        # Vendor repository deep dive & skills report
│   ├── storyboard.md                 # 6-scene master timeline and storyboard
│   ├── storyboard.pdf                # Rendered PDF storyboard document
│   └── credits-and-disclosure.md     # Production credits and AI disclosure
├── public/
│   ├── audio/                        # Sound effects (snap, whoosh, stamp)
│   └── music/                        # Ambient grid soundtrack
├── renders/
│   ├── ProjectMatrix.mp4             # Complete 5-minute final film (1080p30)
│   ├── Scene04_Prototype_Clip.mp4    # Visual prototype clip of Scene 04
│   └── *.png                         # High-resolution test stills of every scene
├── src/
│   ├── components/                   # Reusable matrix & typography components
│   ├── mathematics/                  # Canonical matrices & verified math engine
│   ├── scenes/                       # Scene 01 through Scene 06 implementations
│   ├── styles/                       # Centralized color, grid, and typography tokens
│   ├── audio/                        # Audio timeline synchronization config
│   ├── ProjectMatrix.tsx             # Master 9000-frame film composition
│   ├── Root.tsx                      # Remotion Root registrations
│   └── index.ts                      # Remotion entry point
└── tooling/
    └── vendor/
        ├── brag/                     # Cloned from latent-spaces/brag
        └── remotion-skills/          # Cloned from remotion-dev/skills
```

---

## 5. Quickstart & Rendering

### Prerequisites
- Node.js >= 18
- npm >= 9
- FFmpeg (for media handling)

### Installation
```bash
npm install
```

### Preview in Remotion Studio
```bash
npm run dev
```

### Render Full Film (1920 × 1080 @ 30 FPS, 5 Minutes)
```bash
npm run render
```

### Render Scene 04 Visual Prototype
```bash
npm run render:proto
```

---

## 6. Verification & Quality Assurance

- **Mathematical Consistency**: Rigorously verified via unit tests and SymPy/NumPy scripts.
- **Rendering Performance**: Headless Chromium Angle renderer executing at 6x concurrency.
- **Strict Color Tokens**: 100% compliant with Radical Red palette.

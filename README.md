# PROJECT MATRIX
## THE ART OF MATHEMATICAL STRUCTURE
### An Educational Animation Film on Matrices & Matrix Operations (Phase 2 Master Edition)

[![Radical Red](https://img.shields.io/badge/Art%20Direction-Radical%20Red-D92332.svg)](#)
[![Format](https://img.shields.io/badge/Format-1080p%2030fps%20MP4-151515.svg)](#)
[![Academic Level](https://img.shields.io/badge/Curriculum-Linear%20Algebra%20%28M3%29-A5A49C.svg)](#)
[![Engine](https://img.shields.io/badge/Engine-Remotion%20%2F%20React%20%2F%20TypeScript-F4F0E8.svg)](#)
[![Research Toolkit](https://img.shields.io/badge/Research-5%20Animation%20Repositories-blue.svg)](#)

---

## 1. Overview & Learning Objectives

**PROJECT MATRIX** is a five-minute, motion-designed educational mathematics film conceptualized, engineered, and rendered to demystify matrices, dimension compatibility, and matrix operations for undergraduate Linear Algebra and Calculus students.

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
- **Determinant & Orientation**:
  $$\det(A) = (1)(4) - (2)(3) = 4 - 6 = -2$$
  *(Signed area = 2 with spatial orientation inversion)*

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

## 4. Animation Engineering & The Five Research Repositories

In Phase 2, the production pipeline was upgraded through deep research into five animation toolkits housed under `tooling/animation-research/`:

1. **`huashu-art-motion`**:
   - **3Blue1Brown Math Grammar (`t1_3b1b`)**: Invariant concept-to-color semantic binding, Quintic Smootherstep ($S_2(t) = 6t^5 - 15t^4 + 10t^3$), and resting immobility during cognitive absorption ("Wait时静止").
   - **Vox Editorial Motion (`y2_vox`)**: Tactile paper cards, brutalist stamps, measurement indicators, and registration crosshairs.
2. **`lemo-opuscar`**:
   - **Directing Method (`DIRECTOR.md`)**: The 3-second hook rule, single-turn narrative arc, climactic "Native Move" (3D basis vector transformation), and -14 LUFS loudness mastering.
3. **`OpenMontage`**:
   - **Remotion Explainer Architecture**: Modular components (`HeroTitle`, `CalloutBox`, `ComparisonCard`), tuned spring physics (`damping: 15, stiffness: 180`).
4. **`hyperframes`**:
   - **Deterministic Transitions**: Dual-blade and split-shutter wipes (`CinematicWipe.tsx`), seam loops, and frame-accurate timing.
5. **`react-three-fiber`**:
   - **3D Spatial Geometry**: 2.5D isometric coordinate transformations mapping unit basis vectors $\hat{i} \to \begin{pmatrix} 1 \\ 3 \end{pmatrix}$ and $\hat{j} \to \begin{pmatrix} 2 \\ 4 \end{pmatrix}$ with signed parallelogram area display.

---

## 5. Master Render Outputs

All production milestones and master versions are permanently preserved in `renders/`:
- **Definitive Vocal Master Film**: `renders/project-matrix-voiceover-final.mp4` (5:55.00 @ 30 FPS, 10,650 frames, 32.9 MB)
  - Features the creator's real voice-over with professional 6-stage studio audio restoration.
  - Frame-perfect synchronization across all 6 scenes.
  - Broadcast standard mastering: `-15.8 LUFS` integrated loudness, `-1.0 dBFS` true peak, ambient soundtrack ducked at $-28\text{ dB}$ (4% volume).
  - 100% human authenticity (zero AI voice generation or cloning).
- **Living Geometry Visual Enhanced Video**: `renders/project-matrix-enhanced.mp4` (5:00.00 @ 30 FPS, 9,000 frames, 27.8 MB)
- **Enhanced Phase 2 Master Video**: `renders/project-matrix-final.mp4` (5:00.00 @ 30 FPS, 9,000 frames, 17.4 MB)
- **Original Phase 1 Video**: `renders/project-matrix-original.mp4` (5:00.01 @ 30 FPS, 9,000 frames, 16.9 MB)

---

## 6. Audio Engineering & Voice Restoration

The creator's original recording (`audio/matrix_voiceover.m4a`) was preserved 100% untouched and enhanced through a professional non-destructive restoration pipeline documented in `audio/audio-processing-notes.md`:

1. **Subsonic Highpass Filter (85 Hz, 24 dB/oct)**: Eliminates room rumble, desk thumps, and electrical hum below the vocal fundamental.
2. **FFT Noise Reduction (`afftdn`, 12 dB)**: Removes steady air hiss without introducing watery phase artifacts.
3. **Parametric Vocal Equalization**:
   - `+1.8 dB @ 220 Hz` (Q=1.2): Restores chest warmth and vocal body.
   - `-1.8 dB @ 500 Hz` (Q=1.5): Removes hollow cardboard room boxiness.
   - `+2.5 dB @ 3,200 Hz` (Q=1.4): Enhances speech intelligibility and consonant crispness.
   - `+1.5 dB @ 10,000 Hz`: Adds smooth broadcast air sheen.
4. **Precision De-Esser**: Tames sibilant 's' and 'sh' transients between 5.5 kHz and 7.5 kHz.
5. **Transparent Dynamic Compression**: 10ms attack / 150ms release smooths vocal transients while preserving natural breaths.
6. **Two-Pass EBU R128 Mastering**: Normalizes output to `-16.0 LUFS` integrated loudness and `-1.0 dBTP` true peak limit.

Master vocal deliverable: `audio/matrix_voiceover-enhanced.wav` (48 kHz, 24-bit PCM WAV).

---

## 7. Repository Structure

```
├── audio/
│   ├── matrix_voiceover.m4a            # Original raw creator vocal recording (untouched)
│   ├── matrix_voiceover-enhanced.wav   # Studio-restored vocal master (-16 LUFS, 48kHz 24-bit)
│   └── audio-processing-notes.md       # Audio engineering & restoration report
├── docs/
│   ├── script.md                       # Approved spoken narration script with cues
│   ├── living-geometry-enhancement.md  # Master Living Geometry post-production report
│   ├── phase-2-initial-audit.md        # Comprehensive Phase 1 audit & baseline
│   ├── animation-repository-research.md # 5-repository post-production research report
│   ├── scene-by-scene-enhancement.md   # Scene-by-scene post-production roadmap
│   ├── design-system.md                # Radical Red tokens, Swiss grid, easing curves
│   ├── mathematical-verification.md    # Rigorous proofs and arithmetic steps
│   ├── credits-and-disclosure.md       # Audio, font, and tool disclosures
│   └── storyboard.md                   # 6-scene master timeline
├── tooling/
│   └── animation-research/             # Cloned research repositories
│       ├── huashu-art-motion/
│       ├── lemo-opuscar/
│       ├── OpenMontage/
│       ├── hyperframes/
│       └── react-three-fiber/
├── renders/
│   ├── project-matrix-voiceover-final.mp4 # Definitive vocal master film (355s, 10,650 frames)
│   ├── project-matrix-enhanced.mp4     # Living Geometry visual master
│   ├── project-matrix-final.mp4        # Enhanced Phase 2 master film
│   └── project-matrix-original.mp4     # Preserved Phase 1 output
├── src/
│   ├── components/                     # Reusable Neo-Brutalist & Swiss components
│   ├── scenes/                         # Six scene compositions (01 Hook to 06 Conclusion)
│   ├── mathematics/                    # Pure matrix calculations and types
│   ├── styles/                         # Colors, grid, typography, tokens
│   ├── ProjectMatrix.tsx               # Remotion Series composition (10,650 frames)
│   └── Root.tsx                        # Remotion Root registration
└── package.json
```

---

## 8. Build & Render Commands

```bash
# Typecheck source code
npx tsc --noEmit

# Render still QA frame
npx remotion still src/index.ts ProjectMatrix renders/frame_500.png --frame=500 --gl=angle

# Render full master video with creator voiceover (5m 55s, 10,650 frames)
npx remotion render src/index.ts ProjectMatrix renders/project-matrix-voiceover-final.mp4 --concurrency=6 --gl=angle
```

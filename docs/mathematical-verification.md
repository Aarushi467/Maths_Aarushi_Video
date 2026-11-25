# Mathematical Verification Document
**Project Matrix: The Art of Mathematical Structure**
*Academic Context: Linear Algebra & Calculus (M3)*

---

## 1. Primary Mathematical Objects

All worked examples in **PROJECT MATRIX** are based on the canonical $2 \times 2$ real matrices:

$$
A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}, \quad B = \begin{pmatrix} 2 & 0 \\ 1 & 2 \end{pmatrix}
$$

### Structural Definitions:
- **Dimensions**: Both $A$ and $B$ have dimension $m \times n = 2 \times 2$ ($2$ rows, $2$ columns).
- **Entry Coordinates**:
  - $A$: $a_{11} = 1$, $a_{12} = 2$, $a_{21} = 3$, $a_{22} = 4$.
  - $B$: $b_{11} = 2$, $b_{12} = 0$, $b_{21} = 1$, $b_{22} = 2$.

---

## 2. Operation I: Matrix Addition ($A + B$)

### Mathematical Condition:
Two matrices $M$ and $N$ can be added if and only if they possess identical dimensions:
$$
\dim(M) = \dim(N) = m \times n
$$
Here, $\dim(A) = 2 \times 2$ and $\dim(B) = 2 \times 2$. Dimension compatibility is satisfied.

### Entrywise Definition:
$$(A + B)_{ij} = a_{ij} + b_{ij}$$

### Step-by-Step Calculation:
- **Cell (1, 1)**: $a_{11} + b_{11} = 1 + 2 = 3$
- **Cell (1, 2)**: $a_{12} + b_{12} = 2 + 0 = 2$
- **Cell (2, 1)**: $a_{21} + b_{21} = 3 + 1 = 4$
- **Cell (2, 2)**: $a_{22} + b_{22} = 4 + 2 = 6$

### Verified Result:
$$
A + B = \begin{pmatrix} 1+2 & 2+0 \\ 3+1 & 4+2 \end{pmatrix} = \begin{pmatrix} 3 & 2 \\ 4 & 6 \end{pmatrix}
$$
**Dimensionality of Output**: $2 \times 2$. Verified.

---

## 3. Operation II: Scalar Multiplication ($2A$)

### Mathematical Definition:
Let $c \in \mathbb{R}$ be a scalar ($c = 2$) and $A \in \mathbb{R}^{m \times n}$. The product $cA$ scales every entry uniformly:
$$(cA)_{ij} = c \cdot a_{ij}$$

### Step-by-Step Calculation:
- **Cell (1, 1)**: $2 \cdot a_{11} = 2 \cdot 1 = 2$
- **Cell (1, 2)**: $2 \cdot a_{12} = 2 \cdot 2 = 4$
- **Cell (2, 1)**: $2 \cdot a_{21} = 2 \cdot 3 = 6$
- **Cell (2, 2)**: $2 \cdot a_{22} = 2 \cdot 4 = 8$

### Verified Result:
$$
2A = \begin{pmatrix} 2 \cdot 1 & 2 \cdot 2 \\ 2 \cdot 3 & 2 \cdot 4 \end{pmatrix} = \begin{pmatrix} 2 & 4 \\ 6 & 8 \end{pmatrix}
$$
**Dimensionality of Output**: $2 \times 2$. Verified.

---

## 4. Operation III: Matrix Multiplication ($AB$) — Primary Feature

### Dimension Compatibility Rule:
For the matrix product $C = AB$ to be well-defined:
$$\text{If } A \in \mathbb{R}^{m \times n} \text{ and } B \in \mathbb{R}^{n \times p}, \text{ then } C \in \mathbb{R}^{m \times p}$$
- Inner dimension of $A$ (number of columns) $= 2$.
- Inner dimension of $B$ (number of rows) $= 2$.
- Inner dimensions match ($2 = 2$).
- Output dimensions $= m \times p = 2 \times 2$.

### The Row-by-Column Inner Product Formula:
$$c_{ij} = \sum_{k=1}^{n} a_{ik} b_{kj} = a_{i1} b_{1j} + a_{i2} b_{2j}$$

### Independent Verification of All Intermediate Terms:

#### 1. Calculating $c_{11}$ (Row 1 of $A$ $\times$ Column 1 of $B$):
- Components: $\begin{pmatrix} 1 & 2 \end{pmatrix} \cdot \begin{pmatrix} 2 \\ 1 \end{pmatrix}$
- Pairwise products: $(1 \cdot 2) + (2 \cdot 1) = 2 + 2 = 4$
- **Result**: $c_{11} = 4$

#### 2. Calculating $c_{12}$ (Row 1 of $A$ $\times$ Column 2 of $B$):
- Components: $\begin{pmatrix} 1 & 2 \end{pmatrix} \cdot \begin{pmatrix} 0 \\ 2 \end{pmatrix}$
- Pairwise products: $(1 \cdot 0) + (2 \cdot 2) = 0 + 4 = 4$
- **Result**: $c_{12} = 4$

#### 3. Calculating $c_{21}$ (Row 2 of $A$ $\times$ Column 1 of $B$):
- Components: $\begin{pmatrix} 3 & 4 \end{pmatrix} \cdot \begin{pmatrix} 2 \\ 1 \end{pmatrix}$
- Pairwise products: $(3 \cdot 2) + (4 \cdot 1) = 6 + 4 = 10$
- **Result**: $c_{21} = 10$

#### 4. Calculating $c_{22}$ (Row 2 of $A$ $\times$ Column 2 of $B$):
- Components: $\begin{pmatrix} 3 & 4 \end{pmatrix} \cdot \begin{pmatrix} 0 \\ 2 \end{pmatrix}$
- Pairwise products: $(3 \cdot 0) + (4 \cdot 2) = 0 + 8 = 8$
- **Result**: $c_{22} = 8$

### Verified Result Matrix:
$$
AB = \begin{pmatrix} (1 \cdot 2) + (2 \cdot 1) & (1 \cdot 0) + (2 \cdot 2) \\ (3 \cdot 2) + (4 \cdot 1) & (3 \cdot 0) + (4 \cdot 2) \end{pmatrix} = \begin{pmatrix} 2+2 & 0+4 \\ 6+4 & 0+8 \end{pmatrix} = \begin{pmatrix} 4 & 4 \\ 10 & 8 \end{pmatrix}
$$
**Dimensionality of Output**: $2 \times 2$. Verified.

---

## 5. Non-Commutativity Demonstration ($BA \neq AB$)

To demonstrate that matrix multiplication is non-commutative in general:
$$
B = \begin{pmatrix} 2 & 0 \\ 1 & 2 \end{pmatrix}, \quad A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}
$$

### Calculations for $BA$:
- $d_{11} = (2 \cdot 1) + (0 \cdot 3) = 2 + 0 = 2$
- $d_{12} = (2 \cdot 2) + (0 \cdot 4) = 4 + 0 = 4$
- $d_{21} = (1 \cdot 1) + (2 \cdot 3) = 1 + 6 = 7$
- $d_{22} = (1 \cdot 2) + (2 \cdot 4) = 2 + 8 = 10$

### Verified $BA$:
$$
BA = \begin{pmatrix} 2 & 4 \\ 7 & 10 \end{pmatrix}
$$

### Comparative Evaluation:
$$
AB = \begin{pmatrix} 4 & 4 \\ 10 & 8 \end{pmatrix} \neq \begin{pmatrix} 2 & 4 \\ 7 & 10 \end{pmatrix} = BA
$$
**Conclusion**: Matrix multiplication order matters. $AB \neq BA$. Verified.

---

## 6. Automated Code Verification Script
All mathematical statements herein are covered by automated unit assertions in `src/mathematics/verification.ts` executing via automated tests to guarantee zero discrepancy between code and visual rendering.

export const TYPOGRAPHY = {
  fontFamily: {
    display: '"Space Grotesk", "Helvetica Neue", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    body: '"Inter", "Helvetica Neue", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    mono: '"JetBrains Mono", "Space Mono", "Courier New", monospace',
  },
  fontSize: {
    hero: 110,
    titleXL: 72,
    titleL: 48,
    headingM: 36,
    subheading: 26,
    body: 22,
    matrixNumeral: 54,
    calcMath: 32,
    micro: 16,
  },
  fontWeight: {
    black: 900,
    extraBold: 800,
    bold: 700,
    semiBold: 600,
    medium: 500,
    regular: 400,
  },
  letterSpacing: {
    tight: '-0.04em',
    condensed: '-0.02em',
    normal: '0em',
    wide: '0.04em',
    widest: '0.12em',
  },
} as const;

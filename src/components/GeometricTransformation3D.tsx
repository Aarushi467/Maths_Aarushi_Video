import React from 'react';
import { COLORS } from '../styles/colors';
import { TYPOGRAPHY } from '../styles/typography';
import { MatrixData } from '../mathematics/matrices';

interface GeometricTransformation3DProps {
  matrix: MatrixData; // [[a, b], [c, d]]
  progress: number; // 0 = identity grid, 1 = fully transformed grid
  width?: number;
  height?: number;
  label?: string;
}

export const GeometricTransformation3D: React.FC<GeometricTransformation3DProps> = ({
  matrix,
  progress,
  width = 540,
  height = 420,
  label = 'GEOMETRIC TRANSFORMATION OF BASIS VECTORS',
}) => {
  // Current interpolated matrix transformation
  // M(t) = (1 - t) * I + t * M
  const a = (1 - progress) * 1 + progress * matrix[0][0];
  const b = (1 - progress) * 0 + progress * matrix[0][1];
  const c = (1 - progress) * 0 + progress * matrix[1][0];
  const d = (1 - progress) * 1 + progress * matrix[1][1];

  // Origin point in SVG viewport
  const originX = width * 0.42;
  const originY = height * 0.72;

  // Isometric projection angle and scale
  // We project 2D Cartesian plane (x, y) into a 2.5D / isometric perspective
  const scale = 36;
  const cosIso = Math.cos(Math.PI / 6); // 30 deg
  const sinIso = Math.sin(Math.PI / 6);

  const project = (x: number, y: number) => {
    // Apply linear matrix transformation first:
    const tx = a * x + b * y;
    const ty = c * x + d * y;

    // Project onto 3D angled plane:
    const px = originX + (tx * cosIso - ty * cosIso * 0.5) * scale;
    const py = originY - (tx * sinIso * 0.5 + ty * sinIso) * scale;
    return { x: px, y: py };
  };

  // Generate grid lines (-1 to 4)
  const gridLines = [];
  const rangeMin = -1;
  const rangeMax = 4;

  for (let i = rangeMin; i <= rangeMax; i++) {
    // Horizontal lines (y = i, x from rangeMin to rangeMax)
    const pStartH = project(rangeMin, i);
    const pEndH = project(rangeMax, i);
    gridLines.push({
      key: `h-${i}`,
      x1: pStartH.x,
      y1: pStartH.y,
      x2: pEndH.x,
      y2: pEndH.y,
      isAxis: i === 0,
    });

    // Vertical lines (x = i, y from rangeMin to rangeMax)
    const pStartV = project(i, rangeMin);
    const pEndV = project(i, rangeMax);
    gridLines.push({
      key: `v-${i}`,
      x1: pStartV.x,
      y1: pStartV.y,
      x2: pEndV.x,
      y2: pEndV.y,
      isAxis: i === 0,
    });
  }

  // Unit square / Parallelogram corners
  const p00 = project(0, 0);
  const p10 = project(1, 0);
  const p11 = project(1, 1);
  const p01 = project(0, 1);

  const polygonPoints = `${p00.x},${p00.y} ${p10.x},${p10.y} ${p11.x},${p11.y} ${p01.x},${p01.y}`;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: COLORS.BONE_WHITE,
        border: `4px solid ${COLORS.INK_BLACK}`,
        boxShadow: `8px 8px 0px ${COLORS.INK_BLACK}`,
        boxSizing: 'border-box',
        overflow: 'hidden',
        width,
      }}
    >
      {/* Top Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: COLORS.INK_BLACK,
          color: COLORS.BONE_WHITE,
          padding: '10px 16px',
        }}
      >
        <span
          style={{
            fontFamily: TYPOGRAPHY.fontFamily.mono,
            fontSize: TYPOGRAPHY.fontSize.micro,
            fontWeight: TYPOGRAPHY.fontWeight.bold,
            letterSpacing: TYPOGRAPHY.letterSpacing.widest,
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontFamily: TYPOGRAPHY.fontFamily.mono,
            fontSize: TYPOGRAPHY.fontSize.micro,
            color: COLORS.SIGNAL_RED,
            fontWeight: TYPOGRAPHY.fontWeight.bold,
          }}
        >
          {Math.round(progress * 100)}% TRANSFORMED
        </span>
      </div>

      {/* SVG Canvas */}
      <svg
        width={width}
        height={height - 80}
        style={{ overflow: 'visible', backgroundColor: '#F8F6F0' }}
      >
        <defs>
          {/* Arrowhead markers */}
          <marker
            id="arrow-red"
            viewBox="0 0 10 10"
            refX="6"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill={COLORS.SIGNAL_RED} />
          </marker>
          <marker
            id="arrow-black"
            viewBox="0 0 10 10"
            refX="6"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill={COLORS.INK_BLACK} />
          </marker>
        </defs>

        {/* Transformed Grid Mesh */}
        {gridLines.map((line) => (
          <line
            key={line.key}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke={line.isAxis ? COLORS.INK_BLACK : COLORS.STONE_GREY}
            strokeWidth={line.isAxis ? 2.5 : 1}
            strokeOpacity={line.isAxis ? 0.9 : 0.4}
            strokeDasharray={line.isAxis ? undefined : '4 4'}
          />
        ))}

        {/* Transformed Unit Area (Parallelogram) */}
        <polygon
          points={polygonPoints}
          fill={COLORS.SIGNAL_RED}
          fillOpacity={0.18}
          stroke={COLORS.SIGNAL_RED}
          strokeWidth={2}
          strokeDasharray="6 3"
        />

        {/* Basis Vector i (Transforms to first column: [a, c]) */}
        <line
          x1={p00.x}
          y1={p00.y}
          x2={p10.x}
          y2={p10.y}
          stroke={COLORS.SIGNAL_RED}
          strokeWidth={4.5}
          markerEnd="url(#arrow-red)"
        />

        {/* Basis Vector j (Transforms to second column: [b, d]) */}
        <line
          x1={p00.x}
          y1={p00.y}
          x2={p01.x}
          y2={p01.y}
          stroke={COLORS.INK_BLACK}
          strokeWidth={4.5}
          markerEnd="url(#arrow-black)"
        />

        {/* Origin Circle */}
        <circle cx={p00.x} cy={p00.y} r={5} fill={COLORS.INK_BLACK} />

        {/* Vector i Label */}
        <text
          x={p10.x + 10}
          y={p10.y - 6}
          fontFamily={TYPOGRAPHY.fontFamily.mono}
          fontSize="14"
          fontWeight="bold"
          fill={COLORS.SIGNAL_RED}
        >
          i-hat → [{a.toFixed(1)}, {c.toFixed(1)}]
        </text>

        {/* Vector j Label */}
        <text
          x={p01.x - 20}
          y={p01.y - 12}
          fontFamily={TYPOGRAPHY.fontFamily.mono}
          fontSize="14"
          fontWeight="bold"
          fill={COLORS.INK_BLACK}
        >
          j-hat → [{b.toFixed(1)}, {d.toFixed(1)}]
        </text>
      </svg>

      {/* Footer Info Badge */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '8px 16px',
          backgroundColor: COLORS.BONE_WHITE,
          borderTop: `2px solid ${COLORS.INK_BLACK}`,
          fontFamily: TYPOGRAPHY.fontFamily.mono,
          fontSize: TYPOGRAPHY.fontSize.micro,
          color: COLORS.INK_BLACK,
        }}
      >
        <span>
          COL 1 = <strong style={{ color: COLORS.SIGNAL_RED }}>[{matrix[0][0]}, {matrix[1][0]}]</strong> (where i lands)
        </span>
        <span>
          COL 2 = <strong>[{matrix[0][1]}, {matrix[1][1]}]</strong> (where j lands)
        </span>
      </div>
    </div>
  );
};

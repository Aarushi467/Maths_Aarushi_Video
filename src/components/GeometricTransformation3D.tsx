import React from 'react';
import { COLORS } from '../styles/colors';
import { TYPOGRAPHY } from '../styles/typography';
import { MatrixData } from '../mathematics/matrices';
import { smootherstep } from './CinematicWipe';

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
  width = 640,
  height = 460,
  label = 'GEOMETRIC TRANSFORMATION OF BASIS VECTORS',
}) => {
  // Smooth the interpolation using 3b1b Quintic smootherstep
  const t = smootherstep(progress);

  // Current interpolated matrix transformation
  // M(t) = (1 - t) * I + t * M
  const a = (1 - t) * 1 + t * matrix[0][0];
  const b = (1 - t) * 0 + t * matrix[0][1];
  const c = (1 - t) * 0 + t * matrix[1][0];
  const d = (1 - t) * 1 + t * matrix[1][1];

  // Determinant: ad - bc
  const currentDet = a * d - b * c;
  const targetDet = matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];

  // Origin point in SVG viewport
  const originX = width * 0.44;
  const originY = height * 0.70;

  // Isometric projection angle and scale
  // Projecting 2D Cartesian plane (x, y) into a 2.5D angled perspective
  const scale = 40;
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
          padding: '12px 18px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span
            style={{
              backgroundColor: COLORS.SIGNAL_RED,
              color: COLORS.BONE_WHITE,
              fontFamily: TYPOGRAPHY.fontFamily.mono,
              fontSize: 12,
              fontWeight: TYPOGRAPHY.fontWeight.bold,
              padding: '2px 8px',
            }}
          >
            SPATIAL MAP
          </span>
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
        </div>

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
        height={height - 90}
        style={{ overflow: 'visible', backgroundColor: '#F8F6F0' }}
      >
        <defs>
          {/* Arrowhead markers */}
          <marker
            id="arrow-red"
            viewBox="0 0 10 10"
            refX="6"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill={COLORS.SIGNAL_RED} />
          </marker>
          <marker
            id="arrow-black"
            viewBox="0 0 10 10"
            refX="6"
            refY="5"
            markerWidth="7"
            markerHeight="7"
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
            strokeWidth={line.isAxis ? 3 : 1.2}
            strokeOpacity={line.isAxis ? 0.95 : 0.4}
            strokeDasharray={line.isAxis ? undefined : '5 4'}
          />
        ))}

        {/* Transformed Unit Area (Parallelogram) */}
        <polygon
          points={polygonPoints}
          fill={COLORS.SIGNAL_RED}
          fillOpacity={0.22}
          stroke={COLORS.SIGNAL_RED}
          strokeWidth={2.5}
          strokeDasharray="6 3"
        />

        {/* Basis Vector i (Transforms to first column: [a, c]) */}
        <line
          x1={p00.x}
          y1={p00.y}
          x2={p10.x}
          y2={p10.y}
          stroke={COLORS.SIGNAL_RED}
          strokeWidth={5}
          markerEnd="url(#arrow-red)"
        />

        {/* Basis Vector j (Transforms to second column: [b, d]) */}
        <line
          x1={p00.x}
          y1={p00.y}
          x2={p01.x}
          y2={p01.y}
          stroke={COLORS.INK_BLACK}
          strokeWidth={5}
          markerEnd="url(#arrow-black)"
        />

        {/* Origin Circle */}
        <circle cx={p00.x} cy={p00.y} r={6} fill={COLORS.INK_BLACK} />
        <circle cx={p00.x} cy={p00.y} r={3} fill={COLORS.BONE_WHITE} />

        {/* Vector i Label */}
        <g transform={`translate(${p10.x + 12}, ${p10.y - 8})`}>
          <rect
            x={-4}
            y={-14}
            width={130}
            height={22}
            fill={COLORS.SIGNAL_RED}
            rx={2}
          />
          <text
            x={4}
            y={2}
            fontFamily={TYPOGRAPHY.fontFamily.mono}
            fontSize="12"
            fontWeight="bold"
            fill={COLORS.BONE_WHITE}
          >
            î → [{a.toFixed(1)}, {c.toFixed(1)}]
          </text>
        </g>

        {/* Vector j Label */}
        <g transform={`translate(${p01.x - 130}, ${p01.y - 14})`}>
          <rect
            x={-4}
            y={-14}
            width={130}
            height={22}
            fill={COLORS.INK_BLACK}
            rx={2}
          />
          <text
            x={4}
            y={2}
            fontFamily={TYPOGRAPHY.fontFamily.mono}
            fontSize="12"
            fontWeight="bold"
            fill={COLORS.BONE_WHITE}
          >
            ĵ → [{b.toFixed(1)}, {d.toFixed(1)}]
          </text>
        </g>
      </svg>

      {/* Footer Info Badge */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '10px 18px',
          backgroundColor: COLORS.BONE_WHITE,
          borderTop: `2px solid ${COLORS.INK_BLACK}`,
          fontFamily: TYPOGRAPHY.fontFamily.mono,
          fontSize: TYPOGRAPHY.fontSize.micro,
          color: COLORS.INK_BLACK,
        }}
      >
        <span>
          <strong>COLUMN 1:</strong> î lands at <span style={{ color: COLORS.SIGNAL_RED, fontWeight: 'bold' }}>[{matrix[0][0]}, {matrix[1][0]}]</span>
        </span>
        <span>
          <strong>COLUMN 2:</strong> ĵ lands at <span style={{ fontWeight: 'bold' }}>[{matrix[0][1]}, {matrix[1][1]}]</span>
        </span>
        <span
          style={{
            backgroundColor: COLORS.INK_BLACK,
            color: COLORS.BONE_WHITE,
            padding: '2px 8px',
            borderRadius: 2,
            fontWeight: 'bold',
          }}
        >
          det(A) = {currentDet.toFixed(1)} {progress >= 0.95 ? `(Area = 2, Inverted)` : ''}
        </span>
      </div>
    </div>
  );
};

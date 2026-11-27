import React from 'react';
import { useCurrentFrame } from 'remotion';
import { COLORS } from '../../styles/colors';
import { TYPOGRAPHY } from '../../styles/typography';

interface Selective3DEnvironmentProps {
  opacity?: number;
  speed?: number;
  centerX?: number;
  centerY?: number;
  size?: number;
}

/**
 * Selective 3D Environmental Geometry (Category D)
 * Renders a slowly rotating 3D isometric coordinate wireframe cube and axes
 * in the far background, creating tangible depth without clutter.
 */
export const Selective3DEnvironment: React.FC<Selective3DEnvironmentProps> = ({
  opacity = 0.07,
  speed = 1.0,
  centerX = 1580,
  centerY = 280,
  size = 110,
}) => {
  const frame = useCurrentFrame();

  // Rotation angles (radians)
  const rotY = (frame * 0.008 * speed) % (Math.PI * 2);
  const rotX = Math.sin(frame * 0.005 * speed) * 0.3 + 0.5; // slight pitch

  // 8 Vertices of a 3D unit cube centered at origin
  const vertices3D = [
    [-1, -1, -1],
    [1, -1, -1],
    [1, 1, -1],
    [-1, 1, -1],
    [-1, -1, 1],
    [1, -1, 1],
    [1, 1, 1],
    [-1, 1, 1],
  ];

  // 12 Edges connecting vertices
  const edges = [
    [0, 1], [1, 2], [2, 3], [3, 0], // back face
    [4, 5], [5, 6], [6, 7], [7, 4], // front face
    [0, 4], [1, 5], [2, 6], [3, 7], // connecting edges
  ];

  // 3D rotation and perspective projection
  const project3D = (x: number, y: number, z: number) => {
    // Rotate around Y axis
    const x1 = x * Math.cos(rotY) + z * Math.sin(rotY);
    const z1 = -x * Math.sin(rotY) + z * Math.cos(rotY);

    // Rotate around X axis
    const y2 = y * Math.cos(rotX) - z1 * Math.sin(rotX);
    const z2 = y * Math.sin(rotX) + z1 * Math.cos(rotX);

    // Weak perspective projection
    const distance = 4.5;
    const fov = distance / (distance + z2);

    return {
      px: centerX + x1 * size * fov,
      py: centerY - y2 * size * fov,
      depth: z2,
    };
  };

  const projectedVertices = vertices3D.map(([x, y, z]) => project3D(x, y, z));

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
        opacity,
        overflow: 'hidden',
      }}
    >
      <svg width="1920" height="1080" style={{ position: 'absolute', top: 0, left: 0 }}>
        {/* Wireframe Edges */}
        {edges.map(([i1, i2], idx) => {
          const p1 = projectedVertices[i1];
          const p2 = projectedVertices[i2];
          const isAccent = idx === 4 || idx === 8;
          return (
            <line
              key={idx}
              x1={p1.px}
              y1={p1.py}
              x2={p2.px}
              y2={p2.py}
              stroke={isAccent ? COLORS.SIGNAL_RED : COLORS.INK_BLACK}
              strokeWidth={isAccent ? 2 : 1.5}
              strokeDasharray={isAccent ? undefined : '6 6'}
            />
          );
        })}

        {/* Vertex Markers */}
        {projectedVertices.map((p, idx) => (
          <circle
            key={idx}
            cx={p.px}
            cy={p.py}
            r={idx % 3 === 0 ? 3.5 : 2}
            fill={idx % 3 === 0 ? COLORS.SIGNAL_RED : COLORS.INK_BLACK}
          />
        ))}

        {/* Subtle 3D Coordinate Axis Indicator Label */}
        <text
          x={centerX}
          y={centerY + size + 28}
          textAnchor="middle"
          fontFamily={TYPOGRAPHY.fontFamily.mono}
          fontSize="11"
          fontWeight="bold"
          letterSpacing="0.1em"
          fill={COLORS.STONE_GREY}
        >
          BASIS PROJECTION ℝ³
        </text>
      </svg>
    </div>
  );
};

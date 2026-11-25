import React from 'react';
import { COLORS } from '../styles/colors';
import { TYPOGRAPHY } from '../styles/typography';

interface HeaderBannerProps {
  sceneNumber: string;
  category: string;
  title: string;
  subtitle?: string;
}

export const HeaderBanner: React.FC<HeaderBannerProps> = ({
  sceneNumber,
  category,
  title,
  subtitle,
}) => {
  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        marginBottom: 36,
        borderBottom: `4px solid ${COLORS.INK_BLACK}`,
        paddingBottom: 20,
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          marginBottom: 8,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span
            style={{
              backgroundColor: COLORS.SIGNAL_RED,
              color: COLORS.BONE_WHITE,
              fontFamily: TYPOGRAPHY.fontFamily.mono,
              fontSize: TYPOGRAPHY.fontSize.micro,
              fontWeight: TYPOGRAPHY.fontWeight.bold,
              padding: '4px 10px',
              letterSpacing: TYPOGRAPHY.letterSpacing.wide,
            }}
          >
            {sceneNumber}
          </span>
          <span
            style={{
              fontFamily: TYPOGRAPHY.fontFamily.mono,
              fontSize: TYPOGRAPHY.fontSize.micro,
              fontWeight: TYPOGRAPHY.fontWeight.bold,
              color: COLORS.STONE_GREY,
              letterSpacing: TYPOGRAPHY.letterSpacing.widest,
              textTransform: 'uppercase',
            }}
          >
            {category}
          </span>
        </div>

        <span
          style={{
            fontFamily: TYPOGRAPHY.fontFamily.mono,
            fontSize: TYPOGRAPHY.fontSize.micro,
            fontWeight: TYPOGRAPHY.fontWeight.semiBold,
            color: COLORS.STONE_GREY,
          }}
        >
          M3 // LINEAR ALGEBRA & CALCULUS
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'baseline', gap: 24 }}>
        <h1
          style={{
            margin: 0,
            fontFamily: TYPOGRAPHY.fontFamily.display,
            fontSize: TYPOGRAPHY.fontSize.titleXL,
            fontWeight: TYPOGRAPHY.fontWeight.black,
            color: COLORS.INK_BLACK,
            letterSpacing: TYPOGRAPHY.letterSpacing.tight,
            lineHeight: 1,
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <span
            style={{
              fontFamily: TYPOGRAPHY.fontFamily.body,
              fontSize: TYPOGRAPHY.fontSize.subheading,
              fontWeight: TYPOGRAPHY.fontWeight.medium,
              color: COLORS.STONE_GREY,
            }}
          >
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
};

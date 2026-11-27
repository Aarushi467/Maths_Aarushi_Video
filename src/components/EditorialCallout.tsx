import React from 'react';
import { COLORS } from '../styles/colors';
import { TYPOGRAPHY } from '../styles/typography';

interface EditorialCalloutProps {
  category: string;
  headline: string;
  body: string;
  theme?: 'dark' | 'light' | 'signal_red';
  accentBorder?: boolean;
  maxWidth?: number;
}

export const EditorialCallout: React.FC<EditorialCalloutProps> = ({
  category,
  headline,
  body,
  theme = 'light',
  accentBorder = false,
  maxWidth = 600,
}) => {
  let bgColor: string = COLORS.BONE_WHITE;
  let textColor: string = COLORS.INK_BLACK;
  let borderColor: string = accentBorder ? COLORS.SIGNAL_RED : COLORS.INK_BLACK;
  let catBg: string = COLORS.INK_BLACK;
  let catColor: string = COLORS.BONE_WHITE;

  if (theme === 'dark') {
    bgColor = COLORS.INK_BLACK;
    textColor = COLORS.BONE_WHITE;
    borderColor = accentBorder ? COLORS.SIGNAL_RED : COLORS.BONE_WHITE;
    catBg = COLORS.SIGNAL_RED;
    catColor = COLORS.BONE_WHITE;
  } else if (theme === 'signal_red') {
    bgColor = COLORS.SIGNAL_RED;
    textColor = COLORS.BONE_WHITE;
    borderColor = COLORS.INK_BLACK;
    catBg = COLORS.INK_BLACK;
    catColor = COLORS.BONE_WHITE;
  }

  return (
    <div
      style={{
        backgroundColor: bgColor,
        color: textColor,
        border: `4px solid ${borderColor}`,
        boxShadow: `8px 8px 0px ${accentBorder ? COLORS.SIGNAL_RED : COLORS.INK_BLACK}`,
        padding: '24px 28px',
        maxWidth,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      {/* Category Tag */}
      <div style={{ display: 'flex' }}>
        <span
          style={{
            backgroundColor: catBg,
            color: catColor,
            fontFamily: TYPOGRAPHY.fontFamily.mono,
            fontSize: TYPOGRAPHY.fontSize.micro,
            fontWeight: TYPOGRAPHY.fontWeight.bold,
            letterSpacing: TYPOGRAPHY.letterSpacing.widest,
            padding: '3px 8px',
            textTransform: 'uppercase',
          }}
        >
          {category}
        </span>
      </div>

      {/* Headline */}
      <div
        style={{
          fontFamily: TYPOGRAPHY.fontFamily.display,
          fontSize: TYPOGRAPHY.fontSize.subheading,
          fontWeight: TYPOGRAPHY.fontWeight.extraBold,
          lineHeight: 1.25,
          letterSpacing: TYPOGRAPHY.letterSpacing.condensed,
        }}
      >
        {headline}
      </div>

      {/* Body */}
      <div
        style={{
          fontFamily: TYPOGRAPHY.fontFamily.body,
          fontSize: TYPOGRAPHY.fontSize.body,
          lineHeight: 1.45,
          opacity: 0.9,
        }}
      >
        {body}
      </div>
    </div>
  );
};

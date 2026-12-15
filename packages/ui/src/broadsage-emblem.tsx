'use client';

import React from 'react';
import {
  MARK_200_TOP,
  MARK_200_BOTTOM,
  HORIZ_MARK_TOP,
  HORIZ_MARK_BOTTOM,
  WORDMARK_440,
} from './brand-geometry.mjs';
import { brand } from '@broadsage/tokens/brand';

export interface BroadsageEmblemProps {
  variant?:
    | 'mark'
    | 'avatar'
    | 'horizontal'
    | 'horizontal-light'
    | 'horizontal-auto'
    | 'horizontal-mono-black'
    | 'horizontal-mono-white'
    | 'favicon'
    | 'monochrome-black'
    | 'monochrome-white'
    | 'app-icon';
  size?: number | string;
  className?: string;
  id?: string;
  cropped?: boolean;
}

interface FoldedBMarkProps {
  fill?: string;
}

/** Two-plane folded "b" monogram preventing evenodd self-intersection artifacts. */
const FoldedBMark: React.FC<FoldedBMarkProps> = ({ fill = brand.crimson }) => (
  <g fill={fill}>
    <path d={MARK_200_TOP} />
    <path d={MARK_200_BOTTOM} />
  </g>
);

export const BroadsageEmblem: React.FC<BroadsageEmblemProps> = ({
  variant = 'mark',
  size,
  className = '',
  id,
  cropped = false,
}) => {
  const baseStyle: React.CSSProperties = {
    display: 'block',
    maxWidth: '100%',
    height: 'auto',
  };

  if (variant === 'avatar') {
    return (
      <svg
        id={id}
        viewBox="0 0 160 160"
        width={size || '100%'}
        height={size || '100%'}
        shapeRendering="geometricPrecision"
        className={className}
        style={baseStyle}
      >
        <circle cx="80" cy="80" r="78" fill={brand.charcoal} stroke={brand.crimson} strokeWidth="4" />
        <g transform="translate(20, 20) scale(0.6)">
          <FoldedBMark fill={brand.crimson} />
        </g>
      </svg>
    );
  }

  if (variant === 'favicon') {
    return (
      <svg
        id={id}
        viewBox="0 0 32 32"
        width={size || '100%'}
        height={size || '100%'}
        shapeRendering="geometricPrecision"
        className={className}
        style={baseStyle}
      >
        <rect width="32" height="32" rx="7" fill={brand.charcoal} />
        <g transform="translate(2, 2) scale(0.14)">
          <FoldedBMark fill={brand.crimson} />
        </g>
      </svg>
    );
  }

  if (variant === 'app-icon') {
    return (
      <svg
        id={id}
        viewBox="0 0 1024 1024"
        width={size || '100%'}
        height={size || '100%'}
        shapeRendering="geometricPrecision"
        className={className}
        style={baseStyle}
      >
        <defs>
          <linearGradient id="appTileBgReact" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={brand.white} stopOpacity="0.05" />
            <stop offset="100%" stopColor={brand.white} stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect
          x="64"
          y="64"
          width="896"
          height="896"
          rx="224"
          fill={brand.charcoal}
          stroke={brand.white}
          strokeOpacity="0.1"
          strokeWidth="4"
        />
        <rect x="64" y="64" width="896" height="896" rx="224" fill="url(#appTileBgReact)" />
        <g transform="translate(152, 152) scale(3.6)">
          <FoldedBMark fill={brand.crimson} />
        </g>
      </svg>
    );
  }

  if (
    variant === 'horizontal' ||
    variant === 'horizontal-light' ||
    variant === 'horizontal-auto' ||
    variant === 'horizontal-mono-black' ||
    variant === 'horizontal-mono-white'
  ) {
    const vb = cropped ? '20 16 400 88' : '0 0 440 120';
    const wAttr = cropped && typeof size === 'number' ? size : size || '100%';
    const hAttr =
      cropped && typeof size === 'number' ? Math.round(size * (88 / 400)) : size || '100%';

    let markFill = brand.crimson;
    let wordFill: string | undefined = brand.white;
    let wordClassName: string | undefined;

    if (variant === 'horizontal-auto') {
      wordFill = undefined;
      wordClassName = 'fill-ink';
    } else if (variant === 'horizontal-light') {
      wordFill = brand.charcoal;
    } else if (variant === 'horizontal-mono-black') {
      markFill = brand.charcoal;
      wordFill = brand.charcoal;
    } else if (variant === 'horizontal-mono-white') {
      markFill = brand.white;
      wordFill = brand.white;
    }

    return (
      <svg
        id={id}
        viewBox={vb}
        width={wAttr}
        height={hAttr}
        shapeRendering="geometricPrecision"
        className={className}
        style={{ display: 'block', maxWidth: '100%', ...(cropped ? {} : { height: 'auto' }) }}
      >
        <g fill={markFill}>
          <path d={HORIZ_MARK_TOP} />
          <path d={HORIZ_MARK_BOTTOM} />
        </g>
        <path d={WORDMARK_440} fill={wordFill} className={wordClassName} />
      </svg>
    );
  }

  if (variant === 'mark' && cropped) {
    const heightVal = typeof size === 'number' ? size : 28;
    const widthVal = Math.round(heightVal * (96 / 156));
    return (
      <svg
        id={id}
        viewBox="52 22 96 156"
        width={typeof size === 'string' ? size : widthVal}
        height={typeof size === 'string' ? size : heightVal}
        shapeRendering="geometricPrecision"
        className={className}
        style={{ display: 'block', aspectRatio: '96 / 156' }}
        aria-hidden="true"
      >
        <FoldedBMark fill="currentColor" />
      </svg>
    );
  }

  const markFill =
    variant === 'monochrome-black'
      ? brand.charcoal
      : variant === 'monochrome-white'
        ? brand.white
        : brand.crimson;

  return (
    <svg
      id={id}
      viewBox="0 0 200 200"
      width={size || '100%'}
      height={size || '100%'}
      shapeRendering="geometricPrecision"
      className={className}
      style={baseStyle}
    >
      <FoldedBMark fill={markFill} />
    </svg>
  );
};

export default BroadsageEmblem;

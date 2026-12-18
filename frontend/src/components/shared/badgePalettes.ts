import type { CSSProperties } from 'react';

export type BadgeVariant = 'success' | 'warning' | 'danger' | 'neutral';

// Badge colors shared by StatusBadge and VerifiedBadge.
/* TODO confirm tokens - same as toasts */
export const badgePalettes = {
  success: {
    '--wa-color-fill-normal': 'var(--hot-color-success-50)',
    '--wa-color-on-normal': 'var(--hot-color-success-900)',
    borderColor: 'var(--hot-color-success-200)',
  },
  warning: {
    '--wa-color-fill-normal': 'var(--hot-color-warning-50)',
    '--wa-color-on-normal': 'var(--hot-color-gray-950)',
    borderColor: 'var(--hot-color-warning-200)',
  },
  danger: {
    '--wa-color-fill-normal': 'var(--hot-color-red-50)',
    '--wa-color-on-normal': 'var(--hot-color-red-700)',
    borderColor: 'var(--hot-color-red-200)',
  },
  neutral: {
    '--wa-color-fill-normal': 'var(--hot-color-gray-100)',
    '--wa-color-on-normal': 'var(--hot-color-gray-700)',
    borderColor: 'var(--hot-color-gray-200)',
  },
} as Record<BadgeVariant, CSSProperties>;

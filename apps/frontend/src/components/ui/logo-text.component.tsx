'use client';

import React from 'react';
import { useVariables } from '@gitroom/react/helpers/variable.context';

/** Wordmark used on customer-facing connect screens (and shared auth chrome). */
export const LogoTextComponent = () => {
  const { brandName } = useVariables();
  return (
    <span className="inline-flex items-center gap-[8px] font-semibold tracking-tight">
      <span
        className="inline-grid place-items-center w-[28px] h-[28px] rounded-[7px] text-[12px] font-bold"
        style={{ background: '#e8a33d', color: '#1f2a24' }}
        aria-hidden
      >
        SA
      </span>
      <span>{brandName || 'Publisher'}</span>
    </span>
  );
};

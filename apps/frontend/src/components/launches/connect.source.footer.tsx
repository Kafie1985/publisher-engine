'use client';

import { FC } from 'react';

const SOURCE_URL = 'https://github.com/Kafie1985/publisher-engine';

/** AGPL source offer on customer-facing connect / OAuth screens. */
export const ConnectSourceFooter: FC = () => (
  <div className="mt-[12px] text-center text-[12px] text-[#9C9C9C]">
    <a
      href={SOURCE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="underline underline-offset-2 hover:text-white transition-colors"
    >
      Source code
    </a>
  </div>
);

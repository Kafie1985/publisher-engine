import { Metadata } from 'next';
import { ReactNode } from 'react';
import { getBrandName } from '@gitroom/helpers/utils/brand.name';

const brandName = getBrandName();

export const metadata: Metadata = {
  title: `Connect Channel | ${brandName}`,
  applicationName: brandName,
};

export default async function ConnectLinkLayout({
  children,
}: {
  children: ReactNode;
}) {
  // w-full: the page can be taller than a small window, and w-screen then adds
  // a horizontal scrollbar next to the vertical one
  return (
    <div className="bg-[#0B0A0A] flex flex-1 min-h-screen w-full publisher-connect">
      {children}
    </div>
  );
}

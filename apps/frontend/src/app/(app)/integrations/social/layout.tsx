import { Metadata } from 'next';
import { ReactNode } from 'react';
import { getBrandName } from '@gitroom/helpers/utils/brand.name';

const brandName = getBrandName();

export const metadata: Metadata = {
  title: `Connect Channel | ${brandName}`,
  applicationName: brandName,
};

export default async function IntegrationLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="bg-[#0B0A0A] flex flex-1 min-h-screen w-screen publisher-connect">
      {children}
    </div>
  );
}

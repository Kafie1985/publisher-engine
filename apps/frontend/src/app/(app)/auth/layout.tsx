export const dynamic = 'force-dynamic';
import { ReactNode } from 'react';
import loadDynamic from 'next/dynamic';
import { AttributionComponent } from '@gitroom/frontend/components/auth/attribution.component';
import { LogoTextComponent } from '@gitroom/frontend/components/ui/logo-text.component';
import { MantineWrapper } from '@gitroom/react/helpers/mantine.wrapper';
import { Toaster } from '@gitroom/react/toaster/toaster';
import { getBrandName } from '@gitroom/helpers/utils/brand.name';
const ReturnUrlComponent = loadDynamic(() => import('./return.url.component'));
export default async function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  const brand = getBrandName();

  return (
    <MantineWrapper>
      <Toaster />
      {/* Publisher accents on auth primary buttons (bg-forth → gold, dark text) */}
      <style>{`
        .publisher-auth {
          --color-forth: #e8a33d;
        }
        .publisher-auth .bg-forth {
          color: #1d1d1b;
        }
      `}</style>
      <div className="publisher-auth bg-[#0E0E0E] flex flex-1 p-[12px] gap-[12px] min-h-screen w-screen text-white">
        {/*<style>{`html, body {overflow-x: hidden;}`}</style>*/}
        <ReturnUrlComponent />
        <AttributionComponent />
        <div className="flex flex-col py-[40px] px-[20px] flex-1 lg:w-[600px] lg:flex-none rounded-[12px] text-white p-[12px] bg-[#1A1919]">
          <div className="w-full max-w-[440px] mx-auto justify-center gap-[20px] h-full flex flex-col text-white">
            <LogoTextComponent />
            <div className="flex">{children}</div>
          </div>
        </div>
        <div className="text-[36px] flex-1 pt-[88px] hidden lg:flex flex-col items-center justify-center px-[40px]">
          <div className="text-center max-w-[520px] leading-[1.25]">
            {brand} — post everywhere from one place
          </div>
        </div>
      </div>
    </MantineWrapper>
  );
}

export const dynamic = 'force-dynamic';
import { Metadata } from 'next';
import { Automations } from '@gitroom/frontend/components/automations/automations';
import { isGeneralServerSide } from '@gitroom/helpers/utils/is.general.server.side';
import { getBrandName } from '@gitroom/helpers/utils/brand.name';
import { automationsEnabled } from '@gitroom/helpers/utils/automations.enabled';
import { redirect } from 'next/navigation';
export const metadata: Metadata = {
  title: `${isGeneralServerSide() ? getBrandName() : 'Gitroom'} Automations`,
  description: '',
};
export default async function Index() {
  // hidden from the menu while automations are off or only the webhooks are
  // answered
  if (!automationsEnabled()) {
    return redirect('/launches');
  }
  return <Automations />;
}

import { Metadata } from 'next';
import { getBrandName } from '@gitroom/helpers/utils/brand.name';
import { redirect } from 'next/navigation';

export const metadata: Metadata = {
  title: `${getBrandName()} - Agent`,
  description: '',
};

export default async function Page() {
  return redirect('/agents/new');
}

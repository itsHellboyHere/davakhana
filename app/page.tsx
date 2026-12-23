import type { Metadata } from 'next';
import { Hero } from '@/components/Hero';
import { CategoryShelf } from '@/components/CategoryShelf';
import { MostAsked } from '@/components/MostAsked';
import { RedLine } from '@/components/RedLine';
import { LicenceDetails } from '@/components/LicenceDetails';
import { VisitShop } from '@/components/VisitShop';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryShelf />
      <MostAsked />
      <RedLine />
      <LicenceDetails />
      <VisitShop />
    </>
  );
}

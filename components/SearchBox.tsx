import { medicines } from '@/lib/medicines';
import { SearchField } from './SearchField';

// Sends the browser only what suggestions need, not the whole catalogue.
export function SearchBox({ initial = '' }: { initial?: string }) {
  const index = medicines.map(({ id, name, strength, use, price }) => ({ id, name, strength, use, price }));
  return <SearchField index={index} initial={initial} />;
}

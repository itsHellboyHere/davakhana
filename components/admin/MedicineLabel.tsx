import Image from 'next/image';
import { photoOf, type Medicine } from '@/lib/query';
import ui from './ui.module.css';

export function MedicineLabel({ medicine: m }: { medicine: Medicine }) {
  return (
    <span className={ui.item}>
      <Image src={photoOf(m)} alt="" width={52} height={52} />
      <span><strong>{m.name}</strong><small>{m.strength}, {m.pack}</small></span>
    </span>
  );
}

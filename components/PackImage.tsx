import Image from 'next/image';
import { photoOf, type Medicine } from '@/lib/query';
import styles from './PackImage.module.css';

type Props = { medicine: Pick<Medicine, 'id' | 'name' | 'strength' | 'rx' | 'stock' | 'photo'>; sizes: string; priority?: boolean };

// The red line is the same mark printed on prescription packs.
export function PackImage({ medicine: m, sizes, priority }: Props) {
  return (
    <div className={styles.frame} data-rx={m.rx} data-out={m.stock === 0}>
      <Image src={photoOf(m)} alt={`${m.name} ${m.strength} pack`} width={800} height={800} sizes={sizes} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} />
      {m.rx && <span className={styles.rx} title="Prescription needed">Rx<span className="sr">, prescription needed</span></span>}
    </div>
  );
}

'use client';

import { useRef, useState } from 'react';
import { photoOf, type Medicine } from '@/lib/query';
import { shrinkPhoto } from '@/lib/packPhoto';
import styles from './PhotoField.module.css';
import ui from './ui.module.css';

type Props = { medicine: Medicine; isNew: boolean; onChange: (photo: string) => void };

export function PhotoField({ medicine, isNew, onChange }: Props) {
  const input = useRef<HTMLInputElement>(null);
  const [failed, setFailed] = useState(false);
  const has = !isNew || medicine.photo;

  const take = async (file?: File) => {
    if (!file) return;
    try { onChange(await shrinkPhoto(file)); setFailed(false); } catch { setFailed(true); }
  };

  return (
    <div className={styles.row} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); take(e.dataTransfer.files[0]); }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <div className={styles.frame}>{has && <img src={photoOf(medicine)} alt="Current pack" />}</div>
      <div>
        <button type="button" className={ui.plain} onClick={() => input.current?.click()}><span className="trim">{has ? 'Change photo' : 'Upload photo'}</span></button>
        <p className={failed ? ui.error : undefined}>{failed ? 'That file isn’t a photo we can open. Use a JPG or PNG.' : has ? 'Shown on the website' : 'Leave it empty and we’ll draw a pack with the name on it'}</p>
      </div>
      <input ref={input} type="file" accept="image/*" hidden onChange={(e) => { take(e.target.files?.[0]); e.target.value = ''; }} />
    </div>
  );
}

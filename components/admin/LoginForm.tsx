'use client';

import Image from 'next/image';
import { useState } from 'react';
import { demoLogin, signIn } from '@/lib/adminSession';
import { Logo } from '../Logo';
import styles from './LoginForm.module.css';
import ui from './ui.module.css';

export function LoginForm() {
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  return (
    <div className={styles.screen}>
      <div className={styles.top}><Logo /></div>
      <form className={styles.form} onSubmit={(e) => { e.preventDefault(); setError(!signIn(id, password)); }}>
        <h1>Sign in to manage stock</h1>
        <label className={ui.field}><span>User ID</span><input value={id} onChange={(e) => { setId(e.target.value); setError(false); }} autoComplete="username" autoCapitalize="none" required /></label>
        <label className={ui.field}><span>Password</span><input type="password" value={password} onChange={(e) => { setPassword(e.target.value); setError(false); }} autoComplete="current-password" required /></label>
        {error && <p role="alert" className={ui.error}>That ID and password don’t match. Check both and try again.</p>}
        <button className="btn" type="submit"><span>Sign in</span></button>
        <p className={styles.demo}>
          Demo login: <b>{demoLogin.id}</b> and <b>{demoLogin.password}</b>{' '}
          <button type="button" onClick={() => { setId(demoLogin.id); setPassword(demoLogin.password); setError(false); }}>Fill it in</button>
        </p>
      </form>
      <Image className={styles.shelf} src="/shelf.webp" alt="" width={3200} height={380} sizes="(max-width: 760px) 1100px, 100vw" loading="eager" />
    </div>
  );
}

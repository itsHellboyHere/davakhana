'use client';

import { useSyncExternalStore } from 'react';

// DEMO LOGIN. It only shows the flow and protects nothing.
// A real client site must check the password on the server.
export const demoLogin = { id: 'admin', password: 'demo1234' };

const KEY = 'davalane-admin';
const listeners = new Set<() => void>();
const read = () => { try { return sessionStorage.getItem(KEY) === '1' ? 'in' : 'out'; } catch { return 'out'; } };
const emit = () => listeners.forEach((l) => l());

export function signIn(id: string, password: string) {
  if (id.trim().toLowerCase() !== demoLogin.id || password !== demoLogin.password) return false;
  sessionStorage.setItem(KEY, '1'); emit();
  return true;
}
export function signOut() { sessionStorage.removeItem(KEY); emit(); }

export const useSession = () => useSyncExternalStore<'in' | 'out' | 'checking'>(
  (l) => { listeners.add(l); return () => { listeners.delete(l); }; }, read, () => 'checking');

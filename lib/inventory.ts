'use client';

import { useSyncExternalStore } from 'react';
import type { Medicine } from './query';

// DEMO STORAGE. Stock is kept in this browser (localStorage), so there is no server to set up.
// For the real project, replace read() and saveInventory() with calls to your backend.
export type LogEntry = { id: string; at: string; title: string; detail: string };
export type Schedule = 'week' | 'month';
export type Inventory = { medicines: Medicine[]; log: LogEntry[]; every: Schedule; lastUpdate: string };

const KEY = 'davalane-inventory';
const listeners = new Set<() => void>();
let cacheText: string | null = null;
let cache: Inventory | null = null;

function read(): Inventory | null {
  try {
    const text = localStorage.getItem(KEY);
    if (text !== cacheText) { cache = text ? JSON.parse(text) : null; cacheText = text; }
  } catch { cache = null; }
  return cache;
}

/** Returns false when the browser has no room left (usually too many photos). */
export function saveInventory(next: Inventory | null) {
  try {
    if (next) localStorage.setItem(KEY, JSON.stringify(next)); else localStorage.removeItem(KEY);
  } catch { return false; }
  listeners.forEach((l) => l());
  return true;
}

function subscribe(l: () => void) {
  listeners.add(l);
  window.addEventListener('storage', l); // other tabs update at once
  return () => { listeners.delete(l); window.removeEventListener('storage', l); };
}

/** Stock saved by the admin, or null when nothing has been changed yet. */
export const useInventory = () => useSyncExternalStore(subscribe, read, () => null);

"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * =============================================================================
 * MEMBER ACCESS (demo version)
 * =============================================================================
 * Lessons are locked until a family enters an access key. Once a key works it
 * is remembered on that device, so kids can jump straight back in.
 *
 * DEMO ONLY: the key is checked in the browser against the list below. That
 * is fine for showing the idea, but it is NOT real security — anyone who
 * reads the site's code can find the key. Real per-family keys checked by a
 * server come with the full platform.
 *
 * To change the demo key, edit DEMO_KEYS (keep it uppercase).
 * =============================================================================
 */
export const DEMO_KEYS = ["BABES-DEMO-2026"];

/** The key shown in the "demo only" hints. */
export const DEMO_KEY = DEMO_KEYS[0];

const STORAGE_KEY = "babesworld-member-key";
const CHANGE_EVENT = "babesworld-member-change";

/** Formats typing: uppercase, letters/numbers/dashes only, max 20 chars. */
export function formatKey(raw: string) {
  return raw
    .toUpperCase()
    .replace(/[^A-Z0-9-]/g, "")
    .slice(0, 20);
}

export function isValidKey(key: string) {
  return DEMO_KEYS.includes(formatKey(key));
}

/** Backup for browsers that block storage (some private modes). */
let memoryKey: string | null = null;

function readUnlocked() {
  let saved: string | null = memoryKey;
  try {
    saved = window.localStorage.getItem(STORAGE_KEY) ?? memoryKey;
  } catch {
    // storage blocked: use the in-memory copy
  }
  return saved ? isValidKey(saved) : false;
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/**
 * Whether this device is unlocked, plus `unlock(key)` and `lock()`.
 * Every component using this hook updates together.
 */
export function useMemberAccess() {
  const unlocked = useSyncExternalStore(subscribe, readUnlocked, () => false);

  /** Saves the key if it is valid. Returns true when it worked. */
  const unlock = useCallback((key: string) => {
    if (!isValidKey(key)) return false;
    memoryKey = formatKey(key);
    try {
      window.localStorage.setItem(STORAGE_KEY, formatKey(key));
    } catch {
      // Private browsing can block storage; fall through and still notify.
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
    return true;
  }, []);

  const lock = useCallback(() => {
    memoryKey = null;
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  return { unlocked, unlock, lock };
}

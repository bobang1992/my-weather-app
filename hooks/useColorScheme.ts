// hooks/useColorScheme.ts
import { useEffect, useState } from 'react';
import { useColorScheme as rnUseColorScheme } from 'react-native';

/**
 * Simple hydration-safe color scheme hook.
 * Returns 'light' or 'dark' (string).
 */
export function useColorScheme() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);
  const rs = rnUseColorScheme();
  return hydrated ? rs ?? 'light' : 'light';
}

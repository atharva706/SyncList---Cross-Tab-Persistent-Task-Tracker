import { useEffect, useState } from 'react';

/**
 * Reusable hook that syncs React state with localStorage and other browser tabs.
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item !== null ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {
      // Ignore storage quota or private-mode write errors
    }
  }, [key, storedValue]);

  useEffect(() => {
    const onStorage = (event) => {
      if (event.key !== key) return;
      try {
        setStoredValue(event.newValue !== null ? JSON.parse(event.newValue) : initialValue);
      } catch {
        // Ignore malformed external storage values
      }
    };

    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [key, initialValue]);

  return [storedValue, setStoredValue];
}

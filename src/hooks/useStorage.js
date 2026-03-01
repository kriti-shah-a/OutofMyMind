import { useState, useCallback, useEffect } from 'react';
import { load, save } from '../utils/storage';

export function useStorage(key, fallback = null) {
  const [value, setValueState] = useState(() => load(key, fallback));

  useEffect(() => {
    setValueState(load(key, fallback));
  }, [key]);

  const setValue = useCallback(
    (next) => {
      const resolved = typeof next === 'function' ? next(load(key, fallback)) : next;
      save(key, resolved);
      setValueState(resolved);
    },
    [key, fallback]
  );

  return [value, setValue];
}

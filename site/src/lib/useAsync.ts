import { useEffect, useState } from 'react';

export interface AsyncState<T> {
  data?: T;
  failed: boolean;
}

export function useAsync<T>(load: () => Promise<T>, key: string): AsyncState<T> {
  const [state, setState] = useState<AsyncState<T> & { key: string }>({ key, failed: false });

  useEffect(() => {
    let active = true;
    load().then(
      (data) => active && setState({ key, data, failed: false }),
      () => active && setState({ key, failed: true }),
    );
    return () => {
      active = false;
    };
    // `key` identifies the request; `load` is a new closure on every render.
  }, [key]);

  return state.key === key ? state : { failed: false };
}

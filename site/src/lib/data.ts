import type { Catalog, Release, Stats } from '../types';

const cache = new Map<string, Promise<string>>();

/** Fetches a generated file once; a failed request is not cached. */
export function loadText(path: string): Promise<string> {
  let request = cache.get(path);
  if (!request) {
    request = fetch(`${import.meta.env.BASE_URL}${path}`).then((response) => {
      if (!response.ok) throw new Error(`${path}: ${response.status}`);
      return response.text();
    });
    request.catch(() => cache.delete(path));
    cache.set(path, request);
  }
  return request;
}

const loadJson = async <T>(path: string): Promise<T> => JSON.parse(await loadText(path)) as T;

export const loadCatalog = () => loadJson<Catalog>('index.json');
export const loadReleases = () => loadJson<Release[]>('releases.json');
export const loadStats = () => loadJson<Stats>('stats.json');

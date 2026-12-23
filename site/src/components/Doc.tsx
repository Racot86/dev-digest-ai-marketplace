import { loadText } from '../lib/data';
import { useAsync } from '../lib/useAsync';
import { Markdown } from './Markdown';
import { Status } from './Status';

/** Loads a generated markdown file and renders it. */
export function Doc({ path, baseUrl }: { path: string; baseUrl?: string }) {
  const { data, failed } = useAsync(() => loadText(path), path);
  return data === undefined ? <Status failed={failed} /> : <Markdown source={data} baseUrl={baseUrl} />;
}

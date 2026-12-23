import { useMemo } from 'react';
import { renderMarkdown } from '../lib/markdown';

export function Markdown({ source, baseUrl }: { source: string; baseUrl?: string }) {
  const html = useMemo(() => renderMarkdown(source, baseUrl), [source, baseUrl]);
  return <div className="markdown" dangerouslySetInnerHTML={{ __html: html }} />;
}

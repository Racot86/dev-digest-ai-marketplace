import MiniSearch from 'minisearch';
import type { Catalog } from '../types';
import { loadText } from './data';

export interface SearchDoc {
  id: string;
  href: string;
  kind: string;
  name: string;
  description: string;
  keywords: string;
  text: string;
}

const body = (path: string) => (path ? loadText(path).catch(() => '') : Promise.resolve(''));

async function documents(catalog: Catalog): Promise<SearchDoc[]> {
  const docs = catalog.plugins.flatMap((plugin) => [
    body(plugin.docs.readme).then((text) => ({
      id: plugin.name,
      href: `#/plugin/${encodeURIComponent(plugin.name)}`,
      kind: 'plugin',
      name: plugin.name,
      description: plugin.description,
      keywords: plugin.keywords.join(' '),
      text,
    })),
    ...plugin.components.map((component) =>
      body(component.body).then((text) => ({
        id: component.id,
        href: `#/artifact/${encodeURIComponent(component.id)}`,
        kind: component.type,
        name: component.name,
        description: component.description,
        keywords: '',
        text,
      })),
    ),
  ]);
  return Promise.all(docs);
}

export async function buildSearch(catalog: Catalog) {
  const index = new MiniSearch<SearchDoc>({
    fields: ['name', 'description', 'keywords', 'text'],
    storeFields: ['href', 'kind', 'name', 'description'],
    searchOptions: { prefix: true, fuzzy: 0.2, boost: { name: 4, keywords: 2, description: 2 } },
  });
  index.addAll(await documents(catalog));
  return index;
}

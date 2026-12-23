import { Doc } from '../components/Doc';
import { t } from '../i18n/en';
import { GITHUB_BLOB } from '../lib/constants';
import type { Catalog } from '../types';

export function ArtifactPage({ catalog, id }: { catalog: Catalog; id: string }) {
  const plugin = catalog.plugins.find((candidate) => candidate.components.some((c) => c.id === id));
  const component = plugin?.components.find((candidate) => candidate.id === id);
  if (!plugin || !component) return <p className="muted">{t.status.notFound}</p>;

  const sourceUrl = `${GITHUB_BLOB}/${plugin.source}/${component.path}`;

  return (
    <>
      <h1>
        {component.name} <span className="badge">{t.componentType[component.type]}</span>
      </h1>
      <p>{component.description}</p>
      <p className="muted">
        {t.artifact.partOf} <a href={`#/plugin/${encodeURIComponent(plugin.name)}`}>{plugin.name}</a>
        {component.model && ` · ${t.artifact.model}: ${component.model}`}
        {' · '}
        <a href={sourceUrl} rel="noreferrer">
          {t.artifact.source}
        </a>
      </p>
      {component.body && <Doc path={component.body} baseUrl={sourceUrl} />}
    </>
  );
}

import { Command } from '../components/Command';
import { Doc } from '../components/Doc';
import { PluginMeta } from '../components/PluginMeta';
import { ResultCard } from '../components/ResultCard';
import { t } from '../i18n/en';
import { ADD_COMMAND, GITHUB_BLOB, installCommand } from '../lib/constants';
import type { Catalog } from '../types';

export function PluginPage({ catalog, name }: { catalog: Catalog; name: string }) {
  const plugin = catalog.plugins.find((candidate) => candidate.name === name);
  if (!plugin) return <p className="muted">{t.status.notFound}</p>;

  const baseUrl = `${GITHUB_BLOB}/${plugin.source}/`;
  const docs = [
    [t.plugin.readme, plugin.docs.readme],
    [t.plugin.compatibility, plugin.docs.compatibility],
    [t.plugin.changelog, plugin.docs.changelog],
  ] as const;

  return (
    <>
      <h1>{plugin.name}</h1>
      <p>{plugin.description}</p>
      <PluginMeta plugin={plugin} />

      <h2>{t.plugin.install}</h2>
      <p className="muted">{t.plugin.addMarketplace}</p>
      <Command text={ADD_COMMAND} />
      <p className="muted">{t.plugin.installPlugin}</p>
      <Command text={installCommand(plugin.name)} label={t.copy.install} />

      <h2>{t.plugin.components}</h2>
      <div className="list">
        {plugin.components.map((component) => (
          <ResultCard
            key={component.id}
            href={`#/artifact/${encodeURIComponent(component.id)}`}
            name={component.name}
            kind={t.componentType[component.type]}
            description={component.description}
          />
        ))}
      </div>

      {docs.map(
        ([title, path]) =>
          path && (
            <details key={title} open={title === t.plugin.readme}>
              <summary>{title}</summary>
              <Doc path={path} baseUrl={baseUrl} />
            </details>
          ),
      )}
    </>
  );
}

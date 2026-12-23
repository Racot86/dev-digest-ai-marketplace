import { t } from '../i18n/en';
import type { Plugin } from '../types';

export function PluginMeta({ plugin }: { plugin: Plugin }) {
  return (
    <dl className="meta">
      <dt>{t.plugin.version}</dt>
      <dd>{plugin.version}</dd>
      <dt>{t.plugin.owner}</dt>
      <dd>{plugin.owner}</dd>
      <dt>{t.plugin.license}</dt>
      <dd>{plugin.license}</dd>
      <dt>{t.plugin.keywords}</dt>
      <dd>{plugin.keywords.join(', ')}</dd>
      <dt>{t.plugin.dependencies}</dt>
      <dd>
        {plugin.dependencies.length === 0 && t.plugin.noDependencies}
        {plugin.dependencies.map(({ name, version }) => (
          <div key={name}>
            <a href={`#/plugin/${encodeURIComponent(name)}`}>{name}</a> {version}
          </div>
        ))}
      </dd>
    </dl>
  );
}

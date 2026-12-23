import type { Plugin } from '../types';

export function PluginCard({ plugin }: { plugin: Plugin }) {
  return (
    <a className="card" href={`#/plugin/${encodeURIComponent(plugin.name)}`}>
      <h2>
        {plugin.name} <span className="badge">{plugin.version}</span>
      </h2>
      <p>{plugin.description}</p>
    </a>
  );
}

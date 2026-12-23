import { PluginCard } from '../components/PluginCard';
import { t } from '../i18n/en';
import { loadStats } from '../lib/data';
import { useAsync } from '../lib/useAsync';
import type { Catalog } from '../types';

export function HomePage({ catalog }: { catalog: Catalog }) {
  const { data: stats } = useAsync(loadStats, 'stats');
  const labels = Object.entries(t.home.stats) as [keyof typeof t.home.stats, string][];

  return (
    <>
      <h1>{t.brand}</h1>
      <p className="muted">{catalog.description}</p>
      {stats && (
        <p className="stats">
          {labels.map(([key, label]) => (
            <span key={key}>
              <strong>{stats[key]}</strong> {label}
            </span>
          ))}
        </p>
      )}
      <div className="grid">
        {catalog.plugins.map((plugin) => (
          <PluginCard key={plugin.name} plugin={plugin} />
        ))}
      </div>
    </>
  );
}

import { useState } from 'react';
import { ResultCard } from '../components/ResultCard';
import { Status } from '../components/Status';
import { t } from '../i18n/en';
import { buildSearch } from '../lib/search';
import { useAsync } from '../lib/useAsync';
import type { Catalog } from '../types';

export function SearchPage({ catalog }: { catalog: Catalog }) {
  const [query, setQuery] = useState('');
  const { data: index, failed } = useAsync(() => buildSearch(catalog), 'search');
  const results = index && query.trim() ? index.search(query) : [];

  return (
    <>
      <h1>{t.search.title}</h1>
      <input
        type="search"
        autoFocus
        value={query}
        placeholder={t.search.placeholder}
        aria-label={t.search.placeholder}
        onChange={(event) => setQuery(event.target.value)}
      />
      {!index && <Status failed={failed} />}
      {index && query.trim() !== '' && results.length === 0 && <p className="muted">{t.search.empty}</p>}
      <div className="list">
        {results.map((result) => (
          <ResultCard
            key={result.id}
            href={result.href}
            name={result.name}
            kind={result.kind}
            description={result.description}
          />
        ))}
      </div>
    </>
  );
}

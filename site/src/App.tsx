import { useEffect } from 'react';
import { Header } from './components/Header';
import { Status } from './components/Status';
import { loadCatalog } from './lib/data';
import { useAsync } from './lib/useAsync';
import { useHashRoute } from './lib/useHashRoute';
import { ArtifactPage } from './pages/ArtifactPage';
import { GettingStartedPage } from './pages/GettingStartedPage';
import { HomePage } from './pages/HomePage';
import { PluginPage } from './pages/PluginPage';
import { SearchPage } from './pages/SearchPage';
import { WhatsNewPage } from './pages/WhatsNewPage';
import { t } from './i18n/en';
import type { Catalog } from './types';

function Page({ route, catalog }: { route: string[]; catalog: Catalog }) {
  const [section = '', param = ''] = route;
  switch (section) {
    case '':
      return <HomePage catalog={catalog} />;
    case 'search':
      return <SearchPage catalog={catalog} />;
    case 'plugin':
      return <PluginPage key={param} catalog={catalog} name={param} />;
    case 'artifact':
      return <ArtifactPage catalog={catalog} id={param} />;
    case 'whats-new':
      return <WhatsNewPage />;
    case 'getting-started':
      return <GettingStartedPage />;
    default:
      return <p className="muted">{t.status.notFound}</p>;
  }
}

export function App() {
  const route = useHashRoute();
  const catalog = useAsync(loadCatalog, 'catalog');
  const path = route.join('/');

  useEffect(() => {
    // Braces matter: scrollTo can return a promise, which React would call as a cleanup function.
    window.scrollTo(0, 0);
  }, [path]);

  return (
    <>
      <Header section={route[0] ?? ''} />
      <main>
        {catalog.data ? <Page route={route} catalog={catalog.data} /> : <Status failed={catalog.failed} />}
      </main>
    </>
  );
}

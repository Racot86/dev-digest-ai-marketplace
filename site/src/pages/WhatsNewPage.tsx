import { Markdown } from '../components/Markdown';
import { Status } from '../components/Status';
import { t } from '../i18n/en';
import { loadReleases } from '../lib/data';
import { useAsync } from '../lib/useAsync';

export function WhatsNewPage() {
  const { data: releases, failed } = useAsync(loadReleases, 'releases');

  return (
    <>
      <h1>{t.whatsNew.title}</h1>
      {!releases && <Status failed={failed} />}
      {releases?.length === 0 && <p className="muted">{t.whatsNew.empty}</p>}
      {releases?.map((release) => (
        <section key={`${release.plugin}@${release.version}`} className="release">
          <h2>
            <a href={`#/plugin/${encodeURIComponent(release.plugin)}`}>{release.plugin}</a>{' '}
            <span className="badge">{release.version}</span>
          </h2>
          <p className="muted">{release.date || t.whatsNew.undated}</p>
          <Markdown source={release.notes} />
        </section>
      ))}
    </>
  );
}

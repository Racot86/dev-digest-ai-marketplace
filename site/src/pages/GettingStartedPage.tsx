import { Command } from '../components/Command';
import { t } from '../i18n/en';
import { ADD_COMMAND, GITHUB_BLOB, MARKETPLACE, installCommand } from '../lib/constants';

export function GettingStartedPage() {
  return (
    <>
      <h1>{t.start.title}</h1>
      <h2>{t.start.add}</h2>
      <Command text={ADD_COMMAND} />
      <h2>{t.start.install}</h2>
      <Command text={installCommand('sdd-engineering')} />
      <h2>{t.start.update}</h2>
      <Command text={`/plugin marketplace update ${MARKETPLACE}`} />
      <p className="muted">{t.start.reload}</p>
      <p>
        <a href={`${GITHUB_BLOB}/docs/RELEASES.md`} rel="noreferrer">
          {t.start.docs}
        </a>
      </p>
    </>
  );
}

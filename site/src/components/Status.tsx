import { t } from '../i18n/en';

export function Status({ failed }: { failed: boolean }) {
  return (
    <p className="muted" role="status">
      {failed ? t.status.error : t.status.loading}
    </p>
  );
}

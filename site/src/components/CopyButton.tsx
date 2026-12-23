import { useState } from 'react';
import { t } from '../i18n/en';

export function CopyButton({ text, label = t.copy.idle }: { text: string; label?: string }) {
  const [result, setResult] = useState<'done' | 'failed' | null>(null);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setResult('done');
    } catch {
      setResult('failed');
    }
    setTimeout(() => setResult(null), 2000);
  };

  return (
    <button type="button" onClick={copy} aria-live="polite">
      {result ? t.copy[result] : label}
    </button>
  );
}

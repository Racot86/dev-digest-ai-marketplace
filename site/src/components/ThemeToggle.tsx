import { t } from '../i18n/en';
import { useTheme } from '../lib/useTheme';

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button type="button" onClick={toggle}>
      {theme === 'dark' ? t.theme.toLight : t.theme.toDark}
    </button>
  );
}

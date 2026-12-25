import { eventElement } from './dom';

const root = document.documentElement;
const THEME_KEY = 'theme_override';

function syncThemeColor(): void {
  const auto = root.dataset.theme === 'auto';
  const color = getComputedStyle(document.body).backgroundColor;
  for (const meta of document.querySelectorAll<HTMLMetaElement>(
    'meta[name="theme-color"]',
  )) {
    meta.dataset.auto ??= meta.content;
    meta.content = auto ? meta.dataset.auto : color;
  }
}

export function initTheme(): void {
  const group = document.querySelector('[data-theme-group]');
  if (!group) return;
  const buttons = [
    ...group.querySelectorAll<HTMLButtonElement>('[data-theme-set]'),
  ];
  const mark = () => {
    for (const button of buttons)
      button.setAttribute(
        'aria-pressed',
        String(button.dataset.themeSet === root.dataset.theme),
      );
  };
  let saved = true;
  const restore = () => {
    if (!saved) return;
    let stored: string | null;
    try {
      stored = localStorage.getItem(THEME_KEY);
    } catch {
      return;
    }
    root.dataset.theme =
      stored === 'light' || stored === 'dark' ? stored : 'auto';
    syncThemeColor();
    mark();
  };
  addEventListener('pageshow', (event) => {
    if (event.persisted) restore();
  });
  addEventListener('storage', restore);
  group.addEventListener('click', (event) => {
    const theme =
      eventElement(event)?.closest<HTMLButtonElement>('[data-theme-set]')
        ?.dataset.themeSet;
    if (!theme) return;
    root.dataset.theme = theme;
    try {
      if (theme === 'auto') localStorage.removeItem(THEME_KEY);
      else localStorage.setItem(THEME_KEY, theme);
      saved = true;
    } catch {
      saved = false;
    }
    syncThemeColor();
    mark();
  });
  mark();
}

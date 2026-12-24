import { eventElement } from './dom';

export function initZoom(): void {
  const dialog = document.querySelector<HTMLDialogElement>('[data-zoom-view]');
  const image = dialog?.querySelector('img');
  if (!dialog || !image) return;
  document.addEventListener('click', (event) => {
    const target = eventElement(event);
    const link =
      target?.closest<HTMLAnchorElement>('a[data-zoom]') ??
      target
        ?.closest('.photo > picture')
        ?.parentElement?.querySelector<HTMLAnchorElement>(':scope > .zoom');
    if (
      !link ||
      event.button !== 0 ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    link.focus({ preventScroll: true });
    image.src = link.href;
    image.alt =
      link.dataset.zoom ||
      link
        .closest('figure')
        ?.querySelector('figcaption')
        ?.textContent?.trim() ||
      '';
    dialog.showModal();
  });
  dialog.addEventListener('click', (event) => {
    if (event.target !== image) dialog.close();
  });
  image.addEventListener('error', () => dialog.close());
  image.addEventListener('load', () => {
    image.style.setProperty('--w', String(image.naturalWidth));
    image.style.setProperty(
      '--ratio',
      String(image.naturalWidth / image.naturalHeight),
    );
  });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    image.removeAttribute('src');
    image.removeAttribute('style');
    const link = document.activeElement;
    if (!link?.matches('a[data-zoom]')) return;
    const revealLink = () => {
      if (document.activeElement !== link) return;
      const photo = link.closest('.photo') ?? link;
      const { top, bottom } = photo.getBoundingClientRect();
      const header = document.querySelector('[data-menu]');
      if (
        top >= innerHeight ||
        bottom <= (header?.getBoundingClientRect().bottom ?? 0)
      )
        link.scrollIntoView({
          block: 'center',
          inline: 'nearest',
          behavior: 'instant',
        });
    };
    requestAnimationFrame(() => requestAnimationFrame(revealLink));
  });
}

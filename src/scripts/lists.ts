export function initDates(): void {
  const today = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Berlin',
  }).format(new Date());
  for (const list of document.querySelectorAll('[data-dates]')) {
    const events = list.querySelector<HTMLTemplateElement>('[data-events]');
    const empty = list.querySelector<HTMLElement>('[data-dates-empty]');
    const message = empty?.querySelector('template');
    if (!events || !empty || !message) continue;
    for (const item of events.content.querySelectorAll<HTMLElement>(
      '[data-until]',
    ))
      if ((item.dataset.until ?? '') < today) item.remove();
    empty.hidden = events.content.childElementCount > 0;
    empty.replaceChildren(message.content);
    events.replaceWith(events.content);
  }
}

export function initCounts(): void {
  for (const feed of document.querySelectorAll('[data-count]')) {
    const rows = [...feed.querySelectorAll<HTMLElement>('[data-kind]')];
    for (const counter of feed.querySelectorAll<HTMLElement>('[data-n]')) {
      const kind = counter.dataset.n;
      counter.textContent = String(
        rows.filter((row) => kind === 'alle' || row.dataset.kind === kind)
          .length,
      );
    }
  }
}

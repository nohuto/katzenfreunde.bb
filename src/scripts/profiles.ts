export function initProfiles(): void {
  for (const list of document.querySelectorAll<HTMLElement>(
    '[data-profiles]',
  )) {
    const cards = [...list.querySelectorAll<HTMLElement>(':scope > .profile')];
    let frame = 0;

    const layout = () => {
      frame = 0;
      const style = getComputedStyle(list);
      const multipleColumns = style.gridTemplateColumns.split(' ').length > 1;
      const gap = parseFloat(style.columnGap);
      list.classList.toggle('profiles--masonry', multipleColumns);

      // One-pixel grid rows let each card follow the shortest column.
      const spans = cards.map((card) =>
        Math.ceil(card.getBoundingClientRect().height + gap),
      );
      cards.forEach((card, index) => {
        if (multipleColumns) {
          card.style.gridRowEnd = `span ${spans[index]}`;
        } else {
          card.style.removeProperty('grid-row-end');
        }
      });
    };

    const observer = new ResizeObserver(() => {
      if (!frame) frame = requestAnimationFrame(layout);
    });
    observer.observe(list);
    cards.forEach((card) => observer.observe(card));
    layout();
  }
}

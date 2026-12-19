import { giroCode } from '../lib/girocode';

const QR_DELAY_MS = 150;
const TIP_CLOSE_MS = 200;

const euro = new Intl.NumberFormat('de-DE', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const parseAmount = (raw: string) => {
  const text = raw.trim().replace(/^€|€$/, '').trim();
  const grouped = /^[1-9]\d{0,2}\.\d{3}(,\d{1,2})?$/.test(text);
  if (!grouped && !/^\d{1,6}([.,]\d{1,2})?$/.test(text)) return null;
  const digits = grouped ? text.replace('.', '') : text;
  const value = Number(digits.replace(',', '.'));
  return value > 0 ? value : null;
};

function initGiroCode(give: HTMLElement) {
  const input = give.querySelector<HTMLInputElement>('#betrag-eingabe');
  const qr = give.querySelector<HTMLElement>('[data-qr]');
  const tiers = [...give.querySelectorAll<HTMLElement>('[data-tier]')];
  const error = give.querySelector<HTMLElement>('[data-amount-error]');
  const qrError = give.querySelector<HTMLElement>('[data-qr-error]');
  const hint = input?.getAttribute('aria-describedby') ?? '';
  const blank = qr?.querySelector('img');
  if (!input || !qr || !blank) return;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let request = 0;

  const markTier = (amount: number | null) => {
    const tier = amount
      ? tiers.filter((el) => Number(el.dataset.tier) <= amount).at(-1)
      : undefined;
    for (const el of tiers) el.classList.toggle('is-on', el === tier);
  };

  const drawCode = async (amount: number, mine: number) => {
    let svg: string;
    try {
      svg = await giroCode(amount);
    } catch {
      if (mine !== request) return;
      if (qrError) qrError.hidden = false;
      return;
    }
    if (mine !== request) return;
    qr.innerHTML = svg.replace(
      '<svg ',
      `<svg role="img" aria-label="GiroCode für eine Spende von ${euro.format(amount)}\u00A0€" width="140" height="140" `,
    );
  };

  const updateAmount = () => {
    const amount = parseAmount(input.value);
    const invalid = input.value.trim() !== '' && amount === null;
    if (invalid) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
    input.setAttribute(
      'aria-describedby',
      invalid && error ? `${error.id} ${hint}` : hint,
    );
    if (error) error.hidden = !invalid;
    markTier(amount);
    clearTimeout(timer);
    const mine = ++request;
    if (qrError) qrError.hidden = true;
    if (qr.firstElementChild !== blank) qr.replaceChildren(blank);
    if (amount !== null)
      timer = setTimeout(() => void drawCode(amount, mine), QR_DELAY_MS);
  };
  input.addEventListener('input', updateAmount);
  input.addEventListener('blur', () => {
    const amount = parseAmount(input.value);
    if (amount) input.value = euro.format(amount);
  });
  if (input.value) updateAmount();
}

function initTip(tip: HTMLElement) {
  const buttons = [
    ...document.querySelectorAll<HTMLElement>('[popovertarget="betrag-info"]'),
  ];
  const [first] = buttons;
  if (!first) return;
  const place = () => {
    const button = buttons.find((el) => el.getClientRects().length) ?? first;
    const r = button.getBoundingClientRect();
    const left = Math.max(
      16,
      Math.min(r.left - 12, innerWidth - tip.offsetWidth - 16),
    );
    const below = r.bottom + 8;
    tip.style.left = `${left}px`;
    tip.style.top = `${below + tip.offsetHeight > innerHeight - 8 ? Math.max(8, r.top - tip.offsetHeight - 8) : below}px`;
  };
  const isOpen = () => tip.matches(':popover-open');
  tip.addEventListener('toggle', (event) => {
    if (event.newState === 'open') place();
    else byHover = false;
  });
  addEventListener('scroll', () => isOpen() && place());
  addEventListener('resize', () => isOpen() && place());
  const hover = matchMedia('(hover: hover) and (pointer: fine)');
  let byHover = false;
  let closer: ReturnType<typeof setTimeout> | undefined;
  const open = () => {
    clearTimeout(closer);
    if (!hover.matches || isOpen()) return;
    tip.showPopover();
    byHover = true;
  };
  const close = () => {
    clearTimeout(closer);
    if (byHover) closer = setTimeout(() => tip.hidePopover(), TIP_CLOSE_MS);
  };
  for (const el of [...buttons, tip]) {
    el.addEventListener('pointerenter', open);
    el.addEventListener('pointerleave', close);
  }
  for (const button of buttons)
    button.addEventListener('click', (event) => {
      if (!byHover) return;
      event.preventDefault();
      clearTimeout(closer);
      byHover = false;
    });
}

export function initGive(): void {
  const give = document.querySelector<HTMLElement>('[data-give]');
  if (give) initGiroCode(give);
  const tip = document.getElementById('betrag-info');
  if (tip) initTip(tip);
}

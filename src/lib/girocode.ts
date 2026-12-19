import { bank } from '../data/site';

export async function giroCode(amount?: number): Promise<string> {
  const payment = [
    'BCD',
    '002',
    '1',
    'SCT',
    bank.bic,
    bank.name,
    bank.iban,
    amount === undefined ? '' : `EUR${amount.toFixed(2)}`,
    '',
    '',
    'Spende',
  ].join('\n');
  const { toString } = await import('qrcode');
  return toString(payment, {
    type: 'svg',
    errorCorrectionLevel: 'M',
    margin: 4,
    color: { dark: '#1c2519', light: '#ffffff' },
  });
}

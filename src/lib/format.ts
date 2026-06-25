export const DEFAULT_CURRENCY_SYMBOL = 'රු.';
export const DEFAULT_FREE_SHIPPING_THRESHOLD = 10000;

export function formatPrice(amount: number, currencySymbol: string = DEFAULT_CURRENCY_SYMBOL): string {
  return `${currencySymbol} ${amount.toLocaleString('en-LK', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

export function formatNumber(amount: number): string {
  return amount.toLocaleString('en-LK');
}

export function formatDate(isoString: string): string {
  return new Date(isoString).toLocaleDateString('en-LK', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export const FREE_SHIPPING_THRESHOLD = DEFAULT_FREE_SHIPPING_THRESHOLD;

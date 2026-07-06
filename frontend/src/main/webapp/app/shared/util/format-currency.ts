export const formatPrice = (amount: number): string => amount.toLocaleString('it-IT', { style: 'currency', currency: 'VND' });

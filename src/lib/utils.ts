import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(value: number | string) {
  const numericValue = typeof value === 'string' ? parseInt(value.replace(/\D/g, '')) : value;
  if (isNaN(numericValue)) return 'Rp 0';
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(numericValue);
}

export function formatNumber(value: number | string) {
  const numericValue = typeof value === 'string' ? parseInt(value.replace(/\D/g, '')) : value;
  if (isNaN(numericValue)) return '0';
  return new Intl.NumberFormat('id-ID').format(numericValue);
}

export function parseNumeric(value: string) {
  return parseInt(value.replace(/\D/g, '')) || 0;
}

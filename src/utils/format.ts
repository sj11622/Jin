import { Coupon, SelectedOption } from '../types/delivery';

export function formatPrice(amount: number): string {
  return `${Math.max(0, Math.round(amount)).toLocaleString('ko-KR')}원`;
}

export function formatNumber(value: number): string {
  return value.toLocaleString('ko-KR');
}

export function buildCartItemKey(menuId: string, selectedOptions: SelectedOption[]): string {
  const sortedIds = [...selectedOptions]
    .map((opt) => `${opt.groupId}:${opt.choiceId}`)
    .sort()
    .join('|');
  return `${menuId}__${sortedIds}`;
}

export function calculateUnitPrice(basePrice: number, selectedOptions: SelectedOption[]): number {
  const optionsSum = selectedOptions.reduce((sum, opt) => sum + opt.price, 0);
  return basePrice + optionsSum;
}

export function calculateCouponDiscount(
  coupon: Coupon | null,
  subtotal: number,
  deliveryFee: number
): number {
  if (!coupon) return 0;
  if (subtotal < coupon.minOrderAmount) return 0;

  if (coupon.type === 'fixed') {
    return Math.min(coupon.value, subtotal);
  }

  if (coupon.type === 'free_delivery') {
    return deliveryFee;
  }

  if (coupon.type === 'percent') {
    const raw = Math.floor((subtotal * coupon.value) / 100);
    const capped = coupon.maxDiscount ? Math.min(raw, coupon.maxDiscount) : raw;
    return Math.min(capped, subtotal);
  }

  return 0;
}

export function isCouponEligible(coupon: Coupon, subtotal: number): boolean {
  return subtotal >= coupon.minOrderAmount;
}

export function formatOrderTime(date: Date): string {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function generateOrderNumber(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `HK-${suffix}`;
}

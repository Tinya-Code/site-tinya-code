export function buildWhatsAppUrl(phone: string, message: string): string {
  const digits = String(phone || '51924932128').replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function formatPen(amount: number): string {
  return `S/ ${Number(amount || 0).toLocaleString('es-PE')}`;
}

export function calcDiscountPercent(price: number, oldPrice?: number): number {
  if (!oldPrice || oldPrice <= price) return 0;
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

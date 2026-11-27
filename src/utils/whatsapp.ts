import { brandConfig } from '../config/brandConfig';
import type { CartItem, CustomerOrderDetails, Product, ProductOption } from '../types';

/**
 * Formats South African Rand (ZAR) prices strictly as R20.00, R30.00, R50.00, etc.
 */
export function formatPrice(amount: number): string {
  return `${brandConfig.currencySymbol}${amount.toFixed(2)}`;
}

export function getCleanWhatsAppNumber(): string {
  return brandConfig.whatsapp.number.replace(/\D/g, '');
}

export function isWhatsAppConfigured(): boolean {
  return getCleanWhatsAppNumber().length >= 7;
}

export function buildWhatsAppUrl(message?: string): string {
  const cleanNumber = getCleanWhatsAppNumber();
  const baseUrl = `https://wa.me/${cleanNumber}`;
  if (!message || !message.trim()) {
    return baseUrl;
  }
  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildSingleProductWhatsAppMessage(
  product: Product,
  option: ProductOption,
  quantity = 1
): string {
  const unitFormatted = formatPrice(option.price);
  if (quantity <= 1) {
    return `Hello GC ZOBO, I would like to order ${product.name}, ${option.size}, ${unitFormatted} each. Please assist me with my order.`;
  }
  const lineTotal = formatPrice(option.price * quantity);
  return `Hello GC ZOBO, I would like to order ${quantity} × ${product.name}, ${option.size}, ${unitFormatted} each (Total: ${lineTotal}). Please assist me with my order.`;
}

export function buildSingleProductWhatsAppUrl(
  product: Product,
  option: ProductOption,
  quantity = 1
): string {
  return buildWhatsAppUrl(buildSingleProductWhatsAppMessage(product, option, quantity));
}

export function buildCartQuickWhatsAppMessage(items: CartItem[], orderTotal: number): string {
  const lines: string[] = [
    `Hello ${brandConfig.brandName}, I would like to place the following order:`,
    '',
  ];

  items.forEach((item, index) => {
    const lineSubtotal = formatPrice(item.unitPrice * item.quantity);
    lines.push(
      `${index + 1}. ${item.productName} (${item.size}) — Qty: ${item.quantity} × ${formatPrice(item.unitPrice)} = ${lineSubtotal}`
    );
  });

  lines.push('', `Total Order Amount: ${formatPrice(orderTotal)}`, '', 'Please assist me with confirming my order.');
  return lines.join('\n');
}

export function buildWhatsAppOrderMessage(
  items: CartItem[],
  customer: CustomerOrderDetails,
  orderTotal: number,
  draftRef: string
): string {
  const lines: string[] = [
    `*${brandConfig.brandName} — ORDER (${draftRef})*`,
    '',
    '*Selected Items:*',
  ];

  items.forEach((item, index) => {
    const lineSubtotal = formatPrice(item.unitPrice * item.quantity);
    lines.push(
      `${index + 1}. ${item.productName}`,
      `   Size: ${item.size}`,
      `   Qty: ${item.quantity} × ${formatPrice(item.unitPrice)} = ${lineSubtotal}`
    );
  });

  lines.push(
    '',
    `*Total Order Amount:* ${formatPrice(orderTotal)}`,
    '',
    '*Customer Delivery Details:*',
    `Name: ${customer.fullName.trim()}`,
    `Phone: ${customer.phone.trim()}`
  );

  if (customer.email.trim()) {
    lines.push(`Email: ${customer.email.trim()}`);
  }

  lines.push(`Delivery Address: ${customer.deliveryAddress.trim()}`);

  if (customer.orderNotes.trim()) {
    lines.push(`Order Notes: ${customer.orderNotes.trim()}`);
  }

  lines.push('', '_Sent via the GC ZOBO website._');

  return lines.join('\n');
}

export function generateDraftOrderRef(): string {
  const now = new Date();
  const y = String(now.getFullYear()).slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `GCZ-${y}${m}${d}-${rand}`;
}

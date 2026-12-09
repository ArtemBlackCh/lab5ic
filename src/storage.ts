import type { Order } from './types';

const KEY = 'sklopromOrders';

export function loadOrders(): Order[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Order[]) : [];
  } catch {
    return [];
  }
}

export function saveOrders(orders: Order[]): void {
  localStorage.setItem(KEY, JSON.stringify(orders));
}

export function nextOrderId(orders: Order[]): number {
  return orders.reduce((max, order) => Math.max(max, order.id), 0) + 1;
}

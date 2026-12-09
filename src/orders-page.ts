import { formatNumber } from './format';
import { loadOrders, saveOrders } from './storage';
import type { Catalog, Order } from './types';

function describe(order: Order): string {
  return `${order.width}×${order.height} мм, ${order.chambers} кам., ${order.quantity} шт., ${order.glass}, ${order.frame}, ${order.filling}`;
}

function cell(label: string, content: string | HTMLElement): HTMLTableCellElement {
  const td = document.createElement('td');
  td.dataset.label = label;
  td.append(content);
  return td;
}

function statusSelect(order: Order, catalog: Catalog, orders: Order[]): HTMLSelectElement {
  const select = document.createElement('select');
  select.className = `input status status--${order.status}`;
  select.name = `status-${order.id}`;
  const current = catalog.statuses.findIndex((item) => item.id === order.status);

  catalog.statuses.forEach((status, index) => {
    const option = new Option(status.name, status.id, false, index === current);
    option.disabled = index !== current && index !== current + 1;
    select.append(option);
  });

  select.addEventListener('change', () => {
    order.status = select.value;
    saveOrders(orders);
    renderOrders(catalog);
  });
  return select;
}

export function renderOrders(catalog: Catalog): void {
  const body = document.getElementById('orders-body');
  const empty = document.getElementById('orders-empty');
  const wrap = document.getElementById('orders-table');
  if (!body || !empty || !wrap) {
    return;
  }

  const orders = loadOrders();
  body.replaceChildren();
  empty.hidden = orders.length > 0;
  wrap.hidden = orders.length === 0;

  for (const order of orders) {
    const row = document.createElement('tr');
    row.append(
      cell('№', String(order.id)),
      cell('Клієнт', order.client),
      cell('Параметри', describe(order)),
      cell('Вартість', `${formatNumber(order.cost)} грн`),
      cell('Статус', statusSelect(order, catalog, orders)),
    );
    body.append(row);
  }
}

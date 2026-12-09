import './scss/main.scss';
import { loadCatalog } from './catalog';
import { initOrderPage } from './order-page';
import { renderOrders } from './orders-page';

async function start(): Promise<void> {
  const catalog = await loadCatalog();

  if (document.getElementById('order-form')) {
    initOrderPage(catalog);
  }
  if (document.getElementById('orders-body')) {
    renderOrders(catalog);
  }
}

start().catch((error: unknown) => {
  console.error(error);
});

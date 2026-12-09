import { calcCost } from './calc/cost';
import { calcMaterials } from './calc/materials';
import { formatNumber } from './format';
import { loadOrders, nextOrderId, saveOrders } from './storage';
import type { Catalog, GlassUnitParams, Order } from './types';
import { validateField, type FieldId } from './validation';

const FIELDS: FieldId[] = ['width', 'height', 'glass', 'chambers', 'frame', 'filling', 'quantity', 'client', 'phone'];
const EMPTY = '—';

function byId<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) {
    throw new Error(`Елемент #${id} не знайдено`);
  }
  return element as T;
}

function control(id: FieldId): HTMLInputElement | HTMLSelectElement {
  return byId<HTMLInputElement | HTMLSelectElement>(id);
}

function fillSelect(id: FieldId, items: { id: string; name: string }[]): void {
  const select = control(id);
  for (const item of items) {
    select.append(new Option(item.name, item.id));
  }
}

function showError(id: FieldId, message: string | null): void {
  byId(`${id}-error`).textContent = message ?? '';
  control(id).closest('.field')?.classList.toggle('has-error', message !== null);
}

export function initOrderPage(catalog: Catalog): void {
  fillSelect('glass', catalog.glass);
  fillSelect('chambers', catalog.chambers);
  fillSelect('frame', catalog.frames);
  fillSelect('filling', catalog.fillings);

  const message = byId('save-message');

  const hasError = (id: FieldId): boolean => validateField(id, control(id).value, catalog.limits) !== null;

  const readParams = (): GlassUnitParams | null => {
    const calcFields: FieldId[] = ['width', 'height', 'chambers', 'quantity', 'glass', 'frame', 'filling'];
    if (calcFields.some(hasError)) {
      return null;
    }
    const chambers = catalog.chambers.find((item) => item.id === control('chambers').value);
    if (!chambers) {
      return null;
    }
    return {
      width: Number(control('width').value),
      height: Number(control('height').value),
      chambers: chambers.value,
      quantity: Number(control('quantity').value),
    };
  };

  const findPrice = (items: { id: string; price: number }[], id: string): number =>
    items.find((item) => item.id === id)?.price ?? 0;

  const recalculate = (): void => {
    const params = readParams();
    if (!params) {
      byId('area').textContent = EMPTY;
      byId('glass-need').textContent = EMPTY;
      byId('frame-length').textContent = EMPTY;
      byId('cost').textContent = EMPTY;
      return;
    }
    const materials = calcMaterials(params);
    const cost = calcCost(params, {
      glass: findPrice(catalog.glass, control('glass').value),
      frame: findPrice(catalog.frames, control('frame').value),
      filling: findPrice(catalog.fillings, control('filling').value),
      work: catalog.workPrice,
    });
    byId('area').textContent = formatNumber(materials.area);
    byId('glass-need').textContent = formatNumber(materials.glassNeed);
    byId('frame-length').textContent = formatNumber(materials.frameLength);
    byId('cost').textContent = formatNumber(cost);
  };

  const validateOne = (id: FieldId): boolean => {
    const error = validateField(id, control(id).value, catalog.limits);
    showError(id, error);
    return error === null;
  };

  for (const id of FIELDS) {
    const element = control(id);
    element.addEventListener('blur', () => validateOne(id));
    element.addEventListener('input', () => {
      if (element.closest('.field')?.classList.contains('has-error')) {
        validateOne(id);
      }
      message.textContent = '';
      recalculate();
    });
    element.addEventListener('change', () => {
      if (element instanceof HTMLSelectElement) {
        validateOne(id);
      }
      recalculate();
    });
  }

  byId('save').addEventListener('click', () => {
    const results = FIELDS.map((id) => validateOne(id));
    if (results.includes(false)) {
      message.textContent = 'Виправте помилки у формі';
      message.className = 'notice notice--error';
      return;
    }
    const params = readParams();
    if (!params) {
      return;
    }
    const materials = calcMaterials(params);
    const prices = {
      glass: findPrice(catalog.glass, control('glass').value),
      frame: findPrice(catalog.frames, control('frame').value),
      filling: findPrice(catalog.fillings, control('filling').value),
      work: catalog.workPrice,
    };
    const nameOf = (items: { id: string; name: string }[], id: string): string =>
      items.find((item) => item.id === id)?.name ?? '';

    const orders = loadOrders();
    const order: Order = {
      id: nextOrderId(orders),
      client: control('client').value.trim(),
      phone: control('phone').value.trim(),
      width: params.width,
      height: params.height,
      chambers: params.chambers,
      quantity: params.quantity,
      glass: nameOf(catalog.glass, control('glass').value),
      frame: nameOf(catalog.frames, control('frame').value),
      filling: nameOf(catalog.fillings, control('filling').value),
      area: materials.area,
      glassNeed: materials.glassNeed,
      frameLength: materials.frameLength,
      cost: calcCost(params, prices),
      status: catalog.statuses[0].id,
    };
    orders.push(order);
    saveOrders(orders);

    byId<HTMLFormElement>('order-form').reset();
    for (const id of FIELDS) {
      showError(id, null);
    }
    recalculate();
    message.textContent = `Замовлення № ${order.id} збережено`;
    message.className = 'notice notice--ok';
  });
}

import type { Limits } from './types';

export type FieldId =
  | 'width'
  | 'height'
  | 'glass'
  | 'chambers'
  | 'frame'
  | 'filling'
  | 'quantity'
  | 'client'
  | 'phone';

const INTEGER = /^\d+$/;
const PHONE = /^\+380\d{9}$/;

export function validateInteger(raw: string, min: number, max: number, unit: string): string | null {
  const value = raw.trim();
  if (!INTEGER.test(value)) {
    return `Введіть ціле число від ${min} до ${max}${unit}`;
  }
  const number = Number(value);
  if (number > max) {
    return `Перевищено максимум: ${max}${unit}`;
  }
  if (number < min) {
    return `Допустимий діапазон: від ${min} до ${max}${unit}`;
  }
  return null;
}

export function validateField(id: FieldId, raw: string, limits: Limits): string | null {
  switch (id) {
    case 'width':
    case 'height':
      return validateInteger(raw, limits.sizeMin, limits.sizeMax, ' мм');
    case 'quantity':
      return validateInteger(raw, limits.quantityMin, limits.quantityMax, ' шт.');
    case 'glass':
      return raw ? null : 'Оберіть тип скла';
    case 'chambers':
      return raw ? null : 'Оберіть кількість камер';
    case 'frame':
      return raw ? null : 'Оберіть дистанційну рамку';
    case 'filling':
      return raw ? null : 'Оберіть наповнення камер';
    case 'client':
      return raw.trim() ? null : 'Введіть ПІБ клієнта';
    case 'phone':
      return PHONE.test(raw.trim()) ? null : 'Формат: +380XXXXXXXXX';
  }
}

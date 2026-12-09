import type { Catalog } from './types';

export async function loadCatalog(): Promise<Catalog> {
  const response = await fetch(`${import.meta.env.BASE_URL}data/catalog.json`);
  if (!response.ok) {
    throw new Error('Не вдалося завантажити довідник');
  }
  return (await response.json()) as Catalog;
}

import type { GlassUnitParams, Materials } from '../types';

export function calcMaterials(params: GlassUnitParams): Materials {
  const { width, height, chambers, quantity } = params;
  const area = (width * height) / 1_000_000;
  const perimeter = (2 * (width + height)) / 1000;
  const glassNeed = area * (chambers + 1) * quantity;
  const frameLength = perimeter * chambers * quantity;

  return { area, perimeter, glassNeed, frameLength };
}

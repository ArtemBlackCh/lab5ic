import type { GlassUnitParams, Prices } from '../types';
import { calcMaterials } from './materials';

export function calcCost(params: GlassUnitParams, prices: Prices): number {
  const { area, glassNeed, frameLength } = calcMaterials(params);
  const { chambers, quantity } = params;

  return (
    glassNeed * prices.glass +
    frameLength * prices.frame +
    area * chambers * quantity * prices.filling +
    area * quantity * prices.work
  );
}

export interface Limits {
  sizeMin: number;
  sizeMax: number;
  quantityMin: number;
  quantityMax: number;
}

export interface PricedItem {
  id: string;
  name: string;
  price: number;
}

export interface ChamberItem {
  id: string;
  name: string;
  value: number;
}

export interface StatusItem {
  id: string;
  name: string;
}

export interface Catalog {
  limits: Limits;
  workPrice: number;
  chambers: ChamberItem[];
  glass: PricedItem[];
  frames: PricedItem[];
  fillings: PricedItem[];
  statuses: StatusItem[];
}

export interface GlassUnitParams {
  width: number;
  height: number;
  chambers: number;
  quantity: number;
}

export interface Materials {
  area: number;
  perimeter: number;
  glassNeed: number;
  frameLength: number;
}

export interface Prices {
  glass: number;
  frame: number;
  filling: number;
  work: number;
}

export interface Order {
  id: number;
  client: string;
  phone: string;
  width: number;
  height: number;
  chambers: number;
  quantity: number;
  glass: string;
  frame: string;
  filling: string;
  area: number;
  glassNeed: number;
  frameLength: number;
  cost: number;
  status: string;
}

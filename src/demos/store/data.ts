// Made-up phones for the demo. No real products, prices or brands.
export type Product = {
  id: string;
  name: string;
  brand: 'Nimbus' | 'Orbit' | 'Kite';
  price: number; // base price for the first storage option
  mrp: number;
  rating: number;
  popularity: number;
  colour: string;
  storage: { label: string; extra: number }[];
};

export const products: Product[] = [
  { id: 'n1', name: 'Nimbus Air', brand: 'Nimbus', price: 18999, mrp: 22999, rating: 4.3, popularity: 92, colour: '#6C7CF5', storage: [{ label: '128 GB', extra: 0 }, { label: '256 GB', extra: 3000 }] },
  { id: 'n2', name: 'Nimbus Pro', brand: 'Nimbus', price: 34999, mrp: 39999, rating: 4.6, popularity: 88, colour: '#2F3A57', storage: [{ label: '256 GB', extra: 0 }, { label: '512 GB', extra: 6000 }] },
  { id: 'o1', name: 'Orbit Lite', brand: 'Orbit', price: 11499, mrp: 13999, rating: 4.1, popularity: 97, colour: '#2BB3A0', storage: [{ label: '64 GB', extra: 0 }, { label: '128 GB', extra: 1500 }] },
  { id: 'o2', name: 'Orbit Max', brand: 'Orbit', price: 27999, mrp: 31999, rating: 4.4, popularity: 81, colour: '#E58A2B', storage: [{ label: '128 GB', extra: 0 }, { label: '256 GB', extra: 2500 }] },
  { id: 'k1', name: 'Kite Mini', brand: 'Kite', price: 8999, mrp: 10499, rating: 3.9, popularity: 85, colour: '#E3567B', storage: [{ label: '64 GB', extra: 0 }] },
  { id: 'k2', name: 'Kite Fold', brand: 'Kite', price: 64999, mrp: 74999, rating: 4.5, popularity: 64, colour: '#7A4FD6', storage: [{ label: '256 GB', extra: 0 }, { label: '512 GB', extra: 8000 }] },
];

export const brands = ['Nimbus', 'Orbit', 'Kite'] as const;

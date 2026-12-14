import type { Product } from '@/types';

export const createProduct = (overrides: Partial<Product> = {}): Product => ({
  id: 1,
  category: 'phones',
  itemId: 'apple-iphone-14-128gb-black',
  name: 'Apple iPhone 14 128GB Black',
  fullPrice: 899,
  price: 799,
  screen: "6.1' OLED",
  capacity: '128GB',
  color: 'black',
  ram: '6GB',
  year: 2022,
  image: 'img/iphone.webp',
  ...overrides,
});

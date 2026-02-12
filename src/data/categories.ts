import type { Category } from '../types';

export const categories: Category[] = [
  {
    id: 'electronics',
    name: 'Электроника',
    icon: 'smartphone',
    color: '#6C5CE7',
    productCount: 15420,
    subcategories: [
      { id: 'smartphones', name: 'Смартфоны', productCount: 3200 },
      { id: 'laptops', name: 'Ноутбуки', productCount: 2100 },
      { id: 'tablets', name: 'Планшеты', productCount: 980 },
      { id: 'headphones', name: 'Наушники', productCount: 4500 },
      { id: 'smartwatches', name: 'Смарт-часы', productCount: 1200 },
      { id: 'accessories', name: 'Аксессуары', productCount: 3440 },
    ],
  },
  {
    id: 'fashion',
    name: 'Одежда',
    icon: 'shirt',
    color: '#E84393',
    productCount: 28500,
    subcategories: [
      { id: 'women', name: 'Женская', productCount: 12000 },
      { id: 'men', name: 'Мужская', productCount: 9500 },
      { id: 'kids-clothes', name: 'Детская', productCount: 4000 },
      { id: 'shoes', name: 'Обувь', productCount: 3000 },
    ],
  },
  {
    id: 'beauty',
    name: 'Красота',
    icon: 'sparkles',
    color: '#FD79A8',
    productCount: 19200,
    subcategories: [
      { id: 'perfume', name: 'Парфюмерия', productCount: 5600 },
      { id: 'skincare', name: 'Уход', productCount: 7200 },
      { id: 'makeup', name: 'Макияж', productCount: 4400 },
    ],
  },
  {
    id: 'home',
    name: 'Дом',
    icon: 'sofa',
    color: '#00B894',
    productCount: 22100,
    subcategories: [
      { id: 'furniture', name: 'Мебель', productCount: 6700 },
      { id: 'kitchen', name: 'Кухня', productCount: 5400 },
      { id: 'decor', name: 'Декор', productCount: 4800 },
    ],
  },
  {
    id: 'sports',
    name: 'Спорт',
    icon: 'dumbbell',
    color: '#0984E3',
    productCount: 11800,
  },
  {
    id: 'auto',
    name: 'Авто',
    icon: 'car',
    color: '#636E72',
    productCount: 8900,
  },
  {
    id: 'kids',
    name: 'Детям',
    icon: 'baby',
    color: '#FDCB6E',
    productCount: 14300,
  },
  {
    id: 'food',
    name: 'Продукты',
    icon: 'apple',
    color: '#E17055',
    productCount: 9700,
  },
];

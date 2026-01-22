
import { Category, Product } from './types';

export const PHONE_NUMBER = '255766606080';
export const DISPLAY_PHONE = '0766 606 080';
export const CURRENCY = 'TZS';
export const DELIVERY_FEE = 3000;

export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/zion_bakery_mbeya/',
  tiktok: 'https://www.tiktok.com/@zionbakerytz',
  maps: 'https://maps.app.goo.gl/9tMFS2X9jR8sQN4R9'
};

export const BUSINESS_HOURS = 'Daily: 8:00 AM – 10:00 PM';

export const PRODUCTS: Product[] = [
  // CAKES
  {
    id: 'c1',
    name: 'Red Velvet Royale',
    description: 'Ultra-moist red velvet layers with smooth cream cheese frosting.',
    price: 45000,
    category: Category.CAKES,
    image: 'https://images.unsplash.com/photo-1586788680434-30d3246718d0?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'c2',
    name: 'Chocolate Truffle',
    description: 'Decadent dark chocolate layers with Belgian ganache.',
    price: 50000,
    category: Category.CAKES,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'c3',
    name: 'Fruit Garden Cake',
    description: 'Light sponge topped with seasonal fresh fruits.',
    price: 35000,
    category: Category.CAKES,
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=500&q=80'
  },
  // PIZZA
  {
    id: 'p1',
    name: 'Zion Signature Pizza',
    description: 'Pepperoni, beef, peppers, and our secret herb mix.',
    price: 18000,
    category: Category.PIZZA,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'p2',
    name: 'Cheesy Margherita',
    description: 'Double mozzarella with fresh basil and tomatoes.',
    price: 15000,
    category: Category.PIZZA,
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=500&q=80'
  },
  // BURGERS
  {
    id: 'b1',
    name: 'Zion Monster Burger',
    description: 'Double beef patty, bacon, egg, and cheddar cheese.',
    price: 12000,
    category: Category.BURGERS,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'b2',
    name: 'Crispy Chicken Burger',
    description: 'Zesty breaded chicken breast with fresh slaw.',
    price: 10000,
    category: Category.BURGERS,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=500&q=80'
  },
  // COOKIES
  {
    id: 'ck1',
    name: 'Choco Chip Giants',
    description: 'Soft-baked cookies loaded with chocolate chunks.',
    price: 5000,
    category: Category.COOKIES,
    image: 'https://images.unsplash.com/photo-1499636136210-65422ff04a52?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'ck2',
    name: 'Oat & Raisin',
    description: 'Healthy-ish hearty cookies with a cinnamon kick.',
    price: 4500,
    category: Category.COOKIES,
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=500&q=80'
  },
  // JUICE
  {
    id: 'j1',
    name: 'Mbeya Mixed Passion',
    description: 'Freshly squeezed passion, mango, and orange.',
    price: 3000,
    category: Category.JUICE,
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'j2',
    name: 'Cooling Watermelon',
    description: 'Pure watermelon juice with a hint of mint.',
    price: 2500,
    category: Category.JUICE,
    image: 'https://images.unsplash.com/photo-1543644574-1972d701e375?auto=format&fit=crop&w=500&q=80'
  },
  // FOOD
  {
    id: 'f1',
    name: 'Pilau Special',
    description: 'Spiced rice served with kachumbari and beef.',
    price: 8000,
    category: Category.FOOD,
    image: 'https://images.unsplash.com/photo-1626777553735-48197a55f5e2?auto=format&fit=crop&w=500&q=80'
  }
];

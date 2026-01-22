
export enum Category {
  ALL = 'All',
  CAKES = 'Cakes',
  PIZZA = 'Pizza',
  BURGERS = 'Burgers',
  COOKIES = 'Cookies',
  JUICE = 'Juice',
  FOOD = 'Food'
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
  instructions?: string;
}

export interface OrderDetails {
  name: string;
  location: string;
  phone: string;
  method: 'delivery' | 'pickup';
}

export type OrderStatus = 'pending' | 'preparing' | 'delivery' | 'completed' | 'cancelled';
export type PaymentStatus = 'pending' | 'paid' | 'failed';
export type PaymentMethod = 'mpesa' | 'tigopesa' | 'airtelmoney' | 'halo-pesa' | 'cash';

export interface OrderRecord {
  id: string;
  date: string;
  details: OrderDetails;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  paymentPhone?: string;
}

export type AdminRole = 'super' | 'staff';

export interface AdminUser {
  id: string;
  name: string;
  username: string;
  role: AdminRole;
  password?: string;
  lastActive?: string;
}

export interface ActivityLog {
  id: string;
  adminId: string;
  adminName: string;
  action: string;
  targetId: string;
  timestamp: string;
}

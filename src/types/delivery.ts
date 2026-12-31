export type Category = '전체' | '치킨' | '피자' | '한식' | '분식' | '카페/디저트';

export interface OptionChoice {
  id: string;
  name: string;
  price: number;
}

export interface OptionGroup {
  id: string;
  title: string;
  required: boolean;
  maxSelect?: number;
  choices: OptionChoice[];
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  isPopular?: boolean;
  optionGroups: OptionGroup[];
}

export interface Store {
  id: string;
  name: string;
  category: Exclude<Category, '전체'>;
  rating: number;
  reviewCount: number;
  deliveryTimeMin: number;
  deliveryTimeMax: number;
  minOrderAmount: number;
  deliveryFee: number;
  imageUrl: string;
  address: string;
  tagline: string;
  menus: MenuItem[];
}

export interface SelectedOption {
  groupId: string;
  groupTitle: string;
  choiceId: string;
  choiceName: string;
  price: number;
}

export interface CartItem {
  key: string;
  storeId: string;
  storeName: string;
  menuId: string;
  menuName: string;
  basePrice: number;
  quantity: number;
  selectedOptions: SelectedOption[];
  unitPrice: number;
}

export type CouponType = 'fixed' | 'percent' | 'free_delivery';

export interface Coupon {
  id: string;
  title: string;
  description: string;
  type: CouponType;
  value: number;
  minOrderAmount: number;
  maxDiscount?: number;
}

export type DeliveryStep = 0 | 1 | 2 | 3;

export interface ActiveOrder {
  orderNumber: string;
  storeId: string;
  storeName: string;
  storeImage: string;
  address: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  couponTitle: string | null;
  couponDiscount: number;
  pointsUsed: number;
  finalTotal: number;
  estimatedMinutes: string;
  createdAt: string;
}

export interface DeliveryAddress {
  id: string;
  label: string;
  detail: string;
}

export type AppView = 'home' | 'store' | 'cart' | 'delivery';

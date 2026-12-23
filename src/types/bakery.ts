export type CakeCategory = 'all' | 'classic' | 'special' | 'wedding';

export type CakeSizeId = 'small' | 'medium' | 'large';

export type CreamFlavorId = 'vanilla' | 'chocolate' | 'pistachio' | 'coffee';

export type DeliveryMethodId = 'pickup' | 'courier';

export type PaymentMethodId = 'card' | 'interac' | 'cod';

export interface CakeItem {
  id: string;
  name: string;
  category: Exclude<CakeCategory, 'all'>;
  categoryLabel: string;
  servingNote: string;
  description: string;
  basePrice: number;
  image: string;
  defaultFlavor: CreamFlavorId;
  fallbackTone: string;
}

export interface SizeOption {
  id: CakeSizeId;
  label: string;
  servings: string;
  extraPrice: number;
  priceNote: string;
}

export interface FlavorOption {
  id: CreamFlavorId;
  label: string;
  swatchHex: string;
}

export interface DeliveryMethodOption {
  id: DeliveryMethodId;
  label: string;
  description: string;
  fee: number;
}

export interface PaymentMethodOption {
  id: PaymentMethodId;
  label: string;
  description: string;
}

export interface CartItem {
  cartItemId: string;
  cake: CakeItem;
  size: SizeOption;
  flavor: FlavorOption;
  cakeText: string;
  deliveryDate: string;
  deliveryTime: string;
  quantity: number;
  unitPrice: number;
}

export interface CustomerFormData {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
  paymentMethod: PaymentMethodId;
}

export interface CustomerFormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  address?: string;
}

export interface OrderReceipt {
  orderId: string;
  createdAt: string;
  items: CartItem[];
  deliveryMethod: DeliveryMethodId;
  subtotal: number;
  deliveryFee: number;
  total: number;
  customer: CustomerFormData;
  emailStatus: 'sent' | 'failed';
  emailErrorMessage?: string;
  formattedOrderText: string;
}

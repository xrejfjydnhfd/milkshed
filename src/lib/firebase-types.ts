// Firebase Database Types for Doodh Wala App

export interface FirebaseUser {
  uid: string;
  email: string | null;
  phone: string | null;
  displayName: string | null;
  photoURL: string | null;
  role: 'customer' | 'seller' | 'admin';
  createdAt: number;
  updatedAt: number;
}

export interface CustomerProfile {
  uid: string;
  name: string;
  email: string;
  phone: string;
  businessCategory?: string;
  panNumber?: string;
  avatar?: string;
  walletBalance: number;
  addresses: Address[];
  preferredPaymentMethod?: string;
  notificationsEnabled: boolean;
  language: string;
  createdAt: number;
  updatedAt: number;
}

export interface SellerProfile {
  uid: string;
  businessName: string;
  ownerName: string;
  email: string;
  phone: string;
  address: string;
  logo?: string;
  description: string;
  isVerified: boolean;
  isActive: boolean;
  rating: number;
  totalOrders: number;
  totalEarnings: number;
  withdrawableBalance: number;
  bankDetails?: BankDetails;
  createdAt: number;
  updatedAt: number;
}

export interface BankDetails {
  accountHolderName: string;
  accountNumber: string;
  ifscCode: string;
  bankName: string;
}

export interface Address {
  id: string;
  label: string;
  houseNo: string;
  street: string;
  area: string;
  city: string;
  pincode: string;
  isDefault: boolean;
}

export interface FirebaseProduct {
  id: string;
  sellerId: string;
  name: string;
  description: string;
  category: 'doodh' | 'dahi' | 'paneer' | 'ghee' | 'sweets' | 'vegetable' | 'other';
  subCategory?: string;
  price: number;
  unit: string;
  dailyQuantity: number;
  image?: string;
  isActive: boolean;
  stockQuantity: number;
  minOrderQty: number;
  isSubscriptionAvailable: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface FirebaseOrder {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  sellerId: string;
  sellerName: string;
  items: OrderItem[];
  subtotal: number;
  deliveryCharge: number;
  totalAmount: number;
  paymentMode: 'upi' | 'phonepe' | 'googlepay' | 'paytm' | 'wallet' | 'cod';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  orderStatus: 'pending' | 'accepted' | 'preparing' | 'out_for_delivery' | 'delivered' | 'cancelled';
  deliveryAddress: Address;
  deliveryNotes?: string;
  createdAt: number;
  updatedAt: number;
  acceptedAt?: number;
  deliveredAt?: number;
  cancelledAt?: number;
  cancelReason?: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  unit: string;
}

export interface FirebaseSubscription {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  sellerId: string;
  sellerName: string;
  productId: string;
  productName: string;
  quantity: number;
  pricePerDelivery: number;
  frequency: 'daily' | 'alternate' | 'weekly';
  deliveryTime: string;
  deliveryAddress: Address;
  startDate: number;
  endDate?: number;
  nextDeliveryDate: number;
  status: 'active' | 'paused' | 'cancelled' | 'completed';
  pausedUntil?: number;
  totalDeliveries: number;
  completedDeliveries: number;
  totalAmount: number;
  paidAmount: number;
  createdAt: number;
  updatedAt: number;
}

export interface Withdrawal {
  id: string;
  sellerId: string;
  amount: number;
  bankDetails: BankDetails;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  requestedAt: number;
  processedAt?: number;
  transactionId?: string;
  remarks?: string;
}

export interface FirebaseNotification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'order' | 'subscription' | 'payment' | 'system';
  isRead: boolean;
  referenceId?: string;
  createdAt: number;
}

// Default product prices
export const DEFAULT_PRICES = {
  buffaloMilk: 65, // ₹65 per litre
  cowMilk: 55,     // ₹55 per litre
};

export const PRODUCT_CATEGORIES = [
  { id: 'doodh', label: 'Doodh (Milk)', icon: '🥛' },
  { id: 'dahi', label: 'Dahi (Curd)', icon: '🥣' },
  { id: 'paneer', label: 'Paneer', icon: '🧀' },
  { id: 'ghee', label: 'Ghee', icon: '🫒' },
  { id: 'sweets', label: 'Sweets', icon: '🍬' },
  { id: 'vegetable', label: 'Vegetable', icon: '🥬' },
  { id: 'other', label: 'Other', icon: '📦' },
] as const;

export const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI', icon: '📱' },
  { id: 'phonepe', label: 'PhonePe', icon: '💜' },
  { id: 'googlepay', label: 'Google Pay', icon: '🔵' },
  { id: 'paytm', label: 'Paytm', icon: '🔷' },
  { id: 'wallet', label: 'Wallet', icon: '👛' },
  { id: 'cod', label: 'Cash on Delivery', icon: '💵' },
] as const;

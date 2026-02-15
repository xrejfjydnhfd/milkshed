// Mock Data for Milk Delivery Platform

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  avatar?: string;
  walletBalance: number;
  createdAt: string;
}

export interface Seller {
  id: string;
  name: string;
  ownerName: string;
  email: string;
  phone: string;
  address: string;
  rating: number;
  totalOrders: number;
  isVerified: boolean;
  logo?: string;
  description: string;
  deliveryRadius: number;
  openTime: string;
  closeTime: string;
  createdAt: string;
}

export interface Product {
  id: string;
  sellerId: string;
  name: string;
  description: string;
  category: 'full-cream' | 'toned' | 'double-toned' | 'skimmed' | 'curd' | 'paneer' | 'buttermilk' | 'ghee' | 'sweets' | 'vegetables' | 'fruits' | 'grocery' | 'essentials' | 'bakery' | 'cold-drinks';
  price: number;
  unit: string;
  image?: string;
  inStock: boolean;
  stockQuantity: number;
}

export interface DeliveryBoy {
  id: string;
  name: string;
  email: string;
  phone: string;
  vehicleNumber: string;
  isAvailable: boolean;
  currentLocation?: { lat: number; lng: number };
  totalDeliveries: number;
  rating: number;
  earnings: number;
  avatar?: string;
}

export interface Order {
  id: string;
  userId: string;
  sellerId: string;
  deliveryBoyId?: string;
  items: { productId: string; quantity: number; price: number }[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'out-for-delivery' | 'delivered' | 'cancelled';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  deliveryAddress: string;
  createdAt: string;
  deliveredAt?: string;
}

export interface Subscription {
  id: string;
  userId: string;
  sellerId: string;
  productId: string;
  quantityLitres: number;
  durationMonths: number;
  startDate: string;
  endDate: string;
  timeSlot: string;
  status: 'pending' | 'active' | 'paused' | 'completed' | 'cancelled';
  nextDeliveryDate: string;
  totalAmount: number;
  paidAmount: number;
  autoRenew: boolean;
  createdAt: string;
}

// Mock Users
export const mockUsers: User[] = [
  {
    id: 'usr_1',
    name: 'Rahul Sharma',
    email: 'rahul@example.com',
    phone: '+91 98765 43210',
    address: '123, Green Valley Apartments, Sector 15, Gurgaon',
    walletBalance: 450,
    createdAt: '2024-01-15',
  },
  {
    id: 'usr_2',
    name: 'Priya Patel',
    email: 'priya@example.com',
    phone: '+91 98765 43211',
    address: '456, Sunrise Tower, MG Road, Bangalore',
    walletBalance: 1200,
    createdAt: '2024-02-20',
  },
  {
    id: 'usr_3',
    name: 'Amit Kumar',
    email: 'amit@example.com',
    phone: '+91 98765 43212',
    address: '789, Palm Heights, Andheri West, Mumbai',
    walletBalance: 320,
    createdAt: '2024-03-10',
  },
];

// Mock Sellers
export const mockSellers: Seller[] = [
  {
    id: 'sel_1',
    name: 'Fresh Farm Dairy',
    ownerName: 'Rajesh Gupta',
    email: 'freshfarm@example.com',
    phone: '+91 98765 11111',
    address: 'Industrial Area, Phase 2, Gurgaon',
    rating: 4.8,
    totalOrders: 15420,
    isVerified: true,
    description: 'Premium quality farm-fresh milk delivered daily at your doorstep. We source directly from our own farms.',
    deliveryRadius: 10,
    openTime: '05:00',
    closeTime: '21:00',
    createdAt: '2023-06-15',
  },
  {
    id: 'sel_2',
    name: 'Gokul Milk Centre',
    ownerName: 'Suresh Yadav',
    email: 'gokul@example.com',
    phone: '+91 98765 22222',
    address: 'Sector 22, Noida',
    rating: 4.6,
    totalOrders: 8930,
    isVerified: true,
    description: 'Traditional dairy products with modern hygiene standards. Serving NCR for over 20 years.',
    deliveryRadius: 8,
    openTime: '04:30',
    closeTime: '20:00',
    createdAt: '2023-08-20',
  },
  {
    id: 'sel_3',
    name: 'Organic Valley Dairy',
    ownerName: 'Meena Agarwal',
    email: 'organicvalley@example.com',
    phone: '+91 98765 33333',
    address: 'HSR Layout, Bangalore',
    rating: 4.9,
    totalOrders: 12150,
    isVerified: true,
    description: '100% organic milk from grass-fed cows. No hormones, no antibiotics.',
    deliveryRadius: 12,
    openTime: '05:30',
    closeTime: '22:00',
    createdAt: '2023-05-10',
  },
];

// Mock Products
export const mockProducts: Product[] = [
  {
    id: 'prd_1',
    sellerId: 'sel_1',
    name: 'Full Cream Milk',
    description: 'Rich and creamy full fat milk with 6% fat content',
    category: 'full-cream',
    price: 68,
    unit: '1 Litre',
    inStock: true,
    stockQuantity: 500,
  },
  {
    id: 'prd_2',
    sellerId: 'sel_1',
    name: 'Toned Milk',
    description: 'Low fat milk with 3% fat, perfect for health-conscious families',
    category: 'toned',
    price: 56,
    unit: '1 Litre',
    inStock: true,
    stockQuantity: 450,
  },
  {
    id: 'prd_3',
    sellerId: 'sel_1',
    name: 'Double Toned Milk',
    description: 'Ultra low fat milk with 1.5% fat content',
    category: 'double-toned',
    price: 52,
    unit: '1 Litre',
    inStock: true,
    stockQuantity: 300,
  },
  {
    id: 'prd_4',
    sellerId: 'sel_1',
    name: 'Fresh Curd',
    description: 'Thick and creamy homemade style curd',
    category: 'curd',
    price: 45,
    unit: '500g',
    inStock: true,
    stockQuantity: 200,
  },
  {
    id: 'prd_5',
    sellerId: 'sel_1',
    name: 'Fresh Paneer',
    description: 'Soft and fresh cottage cheese made from pure milk',
    category: 'paneer',
    price: 320,
    unit: '1 Kg',
    inStock: true,
    stockQuantity: 80,
  },
  {
    id: 'prd_6',
    sellerId: 'sel_2',
    name: 'Buffalo Milk',
    description: 'Premium buffalo milk with rich fat content',
    category: 'full-cream',
    price: 75,
    unit: '1 Litre',
    inStock: true,
    stockQuantity: 350,
  },
  {
    id: 'prd_7',
    sellerId: 'sel_2',
    name: 'Buttermilk',
    description: 'Refreshing spiced buttermilk',
    category: 'buttermilk',
    price: 25,
    unit: '500ml',
    inStock: true,
    stockQuantity: 150,
  },
  {
    id: 'prd_8',
    sellerId: 'sel_3',
    name: 'Organic A2 Milk',
    description: 'Pure A2 milk from Gir cows, organic certified',
    category: 'full-cream',
    price: 95,
    unit: '1 Litre',
    inStock: true,
    stockQuantity: 200,
  },
  {
    id: 'prd_9',
    sellerId: 'sel_3',
    name: 'Organic Ghee',
    description: 'Pure desi ghee made from organic butter',
    category: 'ghee',
    price: 650,
    unit: '500g',
    inStock: true,
    stockQuantity: 60,
  },
  {
    id: 'prd_10',
    sellerId: 'sel_3',
    name: 'Organic Curd',
    description: 'Probiotic rich organic curd',
    category: 'curd',
    price: 60,
    unit: '500g',
    inStock: true,
    stockQuantity: 120,
  },
];

// Mock Delivery Boys
export const mockDeliveryBoys: DeliveryBoy[] = [
  {
    id: 'del_1',
    name: 'Vikram Singh',
    email: 'vikram@example.com',
    phone: '+91 98765 55555',
    vehicleNumber: 'DL 01 AB 1234',
    isAvailable: true,
    currentLocation: { lat: 28.4595, lng: 77.0266 },
    totalDeliveries: 2340,
    rating: 4.9,
    earnings: 45600,
  },
  {
    id: 'del_2',
    name: 'Ravi Kumar',
    email: 'ravi@example.com',
    phone: '+91 98765 66666',
    vehicleNumber: 'DL 01 CD 5678',
    isAvailable: true,
    currentLocation: { lat: 28.4650, lng: 77.0300 },
    totalDeliveries: 1890,
    rating: 4.7,
    earnings: 38200,
  },
  {
    id: 'del_3',
    name: 'Sunil Verma',
    email: 'sunil@example.com',
    phone: '+91 98765 77777',
    vehicleNumber: 'DL 01 EF 9012',
    isAvailable: false,
    totalDeliveries: 3120,
    rating: 4.8,
    earnings: 62400,
  },
];

// Mock Orders
export const mockOrders: Order[] = [
  {
    id: 'ord_1',
    userId: 'usr_1',
    sellerId: 'sel_1',
    deliveryBoyId: 'del_1',
    items: [
      { productId: 'prd_1', quantity: 2, price: 68 },
      { productId: 'prd_4', quantity: 1, price: 45 },
    ],
    totalAmount: 181,
    status: 'delivered',
    paymentStatus: 'paid',
    deliveryAddress: '123, Green Valley Apartments, Sector 15, Gurgaon',
    createdAt: '2024-11-28T06:30:00',
    deliveredAt: '2024-11-28T07:15:00',
  },
  {
    id: 'ord_2',
    userId: 'usr_2',
    sellerId: 'sel_3',
    deliveryBoyId: 'del_2',
    items: [
      { productId: 'prd_8', quantity: 1, price: 95 },
    ],
    totalAmount: 95,
    status: 'out-for-delivery',
    paymentStatus: 'paid',
    deliveryAddress: '456, Sunrise Tower, MG Road, Bangalore',
    createdAt: '2024-12-03T05:00:00',
  },
  {
    id: 'ord_3',
    userId: 'usr_3',
    sellerId: 'sel_2',
    items: [
      { productId: 'prd_6', quantity: 2, price: 75 },
      { productId: 'prd_7', quantity: 3, price: 25 },
    ],
    totalAmount: 225,
    status: 'confirmed',
    paymentStatus: 'paid',
    deliveryAddress: '789, Palm Heights, Andheri West, Mumbai',
    createdAt: '2024-12-03T06:00:00',
  },
];

// Mock Subscriptions
export const mockSubscriptions: Subscription[] = [
  {
    id: 'sub_1',
    userId: 'usr_1',
    sellerId: 'sel_1',
    productId: 'prd_1',
    quantityLitres: 1,
    durationMonths: 3,
    startDate: '2024-11-01',
    endDate: '2025-01-31',
    timeSlot: '06:00 - 07:00',
    status: 'active',
    nextDeliveryDate: '2024-12-04',
    totalAmount: 6120,
    paidAmount: 2040,
    autoRenew: true,
    createdAt: '2024-10-28',
  },
  {
    id: 'sub_2',
    userId: 'usr_2',
    sellerId: 'sel_3',
    productId: 'prd_8',
    quantityLitres: 2,
    durationMonths: 6,
    startDate: '2024-10-15',
    endDate: '2025-04-14',
    timeSlot: '05:30 - 06:30',
    status: 'active',
    nextDeliveryDate: '2024-12-04',
    totalAmount: 34200,
    paidAmount: 11400,
    autoRenew: false,
    createdAt: '2024-10-10',
  },
  {
    id: 'sub_3',
    userId: 'usr_3',
    sellerId: 'sel_2',
    productId: 'prd_6',
    quantityLitres: 1,
    durationMonths: 1,
    startDate: '2024-12-01',
    endDate: '2024-12-31',
    timeSlot: '07:00 - 08:00',
    status: 'pending',
    nextDeliveryDate: '2024-12-04',
    totalAmount: 2250,
    paidAmount: 0,
    autoRenew: true,
    createdAt: '2024-11-30',
  },
];

// Helper functions
export const getProductById = (id: string) => mockProducts.find(p => p.id === id);
export const getSellerById = (id: string) => mockSellers.find(s => s.id === id);
export const getUserById = (id: string) => mockUsers.find(u => u.id === id);
export const getDeliveryBoyById = (id: string) => mockDeliveryBoys.find(d => d.id === id);
export const getProductsBySeller = (sellerId: string) => mockProducts.filter(p => p.sellerId === sellerId);
export const getOrdersByUser = (userId: string) => mockOrders.filter(o => o.userId === userId);
export const getOrdersBySeller = (sellerId: string) => mockOrders.filter(o => o.sellerId === sellerId);
export const getSubscriptionsByUser = (userId: string) => mockSubscriptions.filter(s => s.userId === userId);
export const getSubscriptionsBySeller = (sellerId: string) => mockSubscriptions.filter(s => s.sellerId === sellerId);

// Stats helpers
export const getDashboardStats = () => ({
  totalUsers: mockUsers.length,
  totalSellers: mockSellers.length,
  totalDeliveryBoys: mockDeliveryBoys.length,
  totalOrders: mockOrders.length,
  activeSubscriptions: mockSubscriptions.filter(s => s.status === 'active').length,
  pendingSubscriptions: mockSubscriptions.filter(s => s.status === 'pending').length,
  todayOrders: mockOrders.filter(o => o.createdAt.startsWith('2024-12-03')).length,
  revenue: mockOrders.reduce((sum, o) => sum + o.totalAmount, 0),
});

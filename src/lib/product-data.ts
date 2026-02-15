// Product & Pricing Data - Admin Editable through Database
// This file serves as the default product catalog

export interface ProductCategory {
  id: string;
  name: string;
  emoji: string;
  color: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  description: string;
  emoji: string;
  deliveryFee: number;
  minOrderQty?: number;
  isSubscriptionAvailable?: boolean;
}

export const categories: ProductCategory[] = [
  { id: 'milk', name: 'Milk', emoji: '🥛', color: 'bg-blue-50' },
  { id: 'dahi', name: 'Dahi (Curd)', emoji: '🥣', color: 'bg-yellow-50' },
  { id: 'paneer', name: 'Paneer', emoji: '🧀', color: 'bg-orange-50' },
  { id: 'ghee', name: 'Ghee', emoji: '🫕', color: 'bg-amber-50' },
  { id: 'vegetables', name: 'Vegetables', emoji: '🥬', color: 'bg-green-50' },
  { id: 'fruits', name: 'Fruits', emoji: '🍎', color: 'bg-red-50' },
  { id: 'grocery', name: 'Grocery', emoji: '🛒', color: 'bg-purple-50' },
  { id: 'bakery', name: 'Bakery', emoji: '🍞', color: 'bg-yellow-100' },
  { id: 'sweets', name: 'Sweets', emoji: '🍬', color: 'bg-pink-50' },
  { id: 'cold-drinks', name: 'Cold Drinks', emoji: '🥤', color: 'bg-cyan-50' },
];

// Delivery Fee Rules
export const deliveryFeeRules = {
  milkDahiUpTo15Kg: 22, // 1-15 kg = ₹22
  milkDahiAbove15Kg: 0, // >15 kg = FREE
  paneerDeliveryFee: 28,
  defaultDeliveryFee: 25,
  freeDeliveryThreshold: 15, // kg
};

// Calculate delivery fee based on weight
export const calculateDeliveryFee = (
  category: string,
  weightKg: number
): number => {
  if (category === 'milk' || category === 'dahi') {
    if (weightKg <= 15) {
      return deliveryFeeRules.milkDahiUpTo15Kg;
    }
    return deliveryFeeRules.milkDahiAbove15Kg; // Free delivery
  }
  if (category === 'paneer') {
    return deliveryFeeRules.paneerDeliveryFee;
  }
  return deliveryFeeRules.defaultDeliveryFee;
};

// Default Products with Pricing (Admin Editable)
export const defaultProducts: ProductItem[] = [
  // Milk Products
  {
    id: 'buffalo-milk',
    name: 'Buffalo Doodh',
    category: 'milk',
    price: 70,
    unit: '1 Litre',
    description: 'Fresh buffalo milk with rich fat content',
    emoji: '🐃',
    deliveryFee: 22,
    isSubscriptionAvailable: true,
  },
  {
    id: 'cow-milk',
    name: 'Cow Doodh',
    category: 'milk',
    price: 60,
    unit: '1 Litre',
    description: 'Pure cow milk, farm fresh',
    emoji: '🐄',
    deliveryFee: 22,
    isSubscriptionAvailable: true,
  },
  {
    id: 'full-cream-milk',
    name: 'Full Cream Milk',
    category: 'milk',
    price: 68,
    unit: '1 Litre',
    description: 'Rich and creamy full fat milk',
    emoji: '🥛',
    deliveryFee: 22,
    isSubscriptionAvailable: true,
  },
  {
    id: 'toned-milk',
    name: 'Toned Milk',
    category: 'milk',
    price: 55,
    unit: '1 Litre',
    description: 'Low fat milk for health conscious',
    emoji: '🥛',
    deliveryFee: 22,
    isSubscriptionAvailable: true,
  },
  // Dahi Products
  {
    id: 'fresh-dahi',
    name: 'Fresh Dahi',
    category: 'dahi',
    price: 45,
    unit: '500g',
    description: 'Thick and creamy homemade style curd',
    emoji: '🥣',
    deliveryFee: 22,
    isSubscriptionAvailable: true,
  },
  {
    id: 'mishti-doi',
    name: 'Mishti Doi',
    category: 'dahi',
    price: 60,
    unit: '400g',
    description: 'Sweet Bengali style curd',
    emoji: '🍮',
    deliveryFee: 22,
  },
  // Paneer Products
  {
    id: 'fresh-paneer',
    name: 'Fresh Paneer',
    category: 'paneer',
    price: 100,
    unit: '200g',
    description: 'Soft and fresh cottage cheese',
    emoji: '🧀',
    deliveryFee: 28,
  },
  {
    id: 'malai-paneer',
    name: 'Malai Paneer',
    category: 'paneer',
    price: 120,
    unit: '200g',
    description: 'Extra soft creamy paneer',
    emoji: '🧈',
    deliveryFee: 28,
  },
  // Ghee Products
  {
    id: 'desi-ghee',
    name: 'Desi Ghee',
    category: 'ghee',
    price: 650,
    unit: '500g',
    description: 'Pure desi ghee, traditional method',
    emoji: '🫕',
    deliveryFee: 25,
  },
  {
    id: 'cow-ghee',
    name: 'Cow Ghee',
    category: 'ghee',
    price: 750,
    unit: '500g',
    description: 'Premium A2 cow ghee',
    emoji: '🫕',
    deliveryFee: 25,
  },
  // Vegetables - Sabji
  {
    id: 'tomato',
    name: 'Tomato (Tamatar)',
    category: 'vegetables',
    price: 40,
    unit: '1 kg',
    description: 'Fresh red tomatoes',
    emoji: '🍅',
    deliveryFee: 25,
  },
  {
    id: 'potato',
    name: 'Potato (Aloo)',
    category: 'vegetables',
    price: 30,
    unit: '1 kg',
    description: 'Fresh potatoes',
    emoji: '🥔',
    deliveryFee: 25,
  },
  {
    id: 'onion',
    name: 'Onion (Pyaaz)',
    category: 'vegetables',
    price: 35,
    unit: '1 kg',
    description: 'Fresh onions',
    emoji: '🧅',
    deliveryFee: 25,
  },
  {
    id: 'carrot',
    name: 'Carrot (Gajar)',
    category: 'vegetables',
    price: 50,
    unit: '1 kg',
    description: 'Fresh carrots',
    emoji: '🥕',
    deliveryFee: 25,
  },
  {
    id: 'spinach',
    name: 'Spinach (Palak)',
    category: 'vegetables',
    price: 25,
    unit: '250g',
    description: 'Fresh green spinach leaves',
    emoji: '🥬',
    deliveryFee: 25,
  },
  {
    id: 'brinjal',
    name: 'Brinjal (Baingan)',
    category: 'vegetables',
    price: 35,
    unit: '500g',
    description: 'Fresh purple brinjal',
    emoji: '🍆',
    deliveryFee: 25,
  },
  {
    id: 'capsicum',
    name: 'Capsicum (Shimla Mirch)',
    category: 'vegetables',
    price: 60,
    unit: '500g',
    description: 'Fresh green capsicum',
    emoji: '🫑',
    deliveryFee: 25,
  },
  {
    id: 'cabbage',
    name: 'Cabbage (Patta Gobhi)',
    category: 'vegetables',
    price: 30,
    unit: '1 pc',
    description: 'Fresh green cabbage',
    emoji: '🥬',
    deliveryFee: 25,
  },
  {
    id: 'cauliflower',
    name: 'Cauliflower (Phool Gobhi)',
    category: 'vegetables',
    price: 45,
    unit: '1 pc',
    description: 'Fresh white cauliflower',
    emoji: '🥦',
    deliveryFee: 25,
  },
  {
    id: 'ladyfinger',
    name: 'Ladyfinger (Bhindi)',
    category: 'vegetables',
    price: 50,
    unit: '500g',
    description: 'Fresh green ladyfinger',
    emoji: '🥒',
    deliveryFee: 25,
  },
  {
    id: 'cucumber',
    name: 'Cucumber (Kheera)',
    category: 'vegetables',
    price: 35,
    unit: '500g',
    description: 'Fresh green cucumber',
    emoji: '🥒',
    deliveryFee: 25,
  },
  {
    id: 'bottle-gourd',
    name: 'Bottle Gourd (Lauki)',
    category: 'vegetables',
    price: 25,
    unit: '1 pc',
    description: 'Fresh bottle gourd',
    emoji: '🥒',
    deliveryFee: 25,
  },
  {
    id: 'bitter-gourd',
    name: 'Bitter Gourd (Karela)',
    category: 'vegetables',
    price: 40,
    unit: '500g',
    description: 'Fresh bitter gourd',
    emoji: '🥒',
    deliveryFee: 25,
  },
  {
    id: 'green-chilli',
    name: 'Green Chilli (Hari Mirch)',
    category: 'vegetables',
    price: 60,
    unit: '250g',
    description: 'Fresh green chillies',
    emoji: '🌶️',
    deliveryFee: 25,
  },
  {
    id: 'ginger',
    name: 'Ginger (Adrak)',
    category: 'vegetables',
    price: 120,
    unit: '250g',
    description: 'Fresh ginger',
    emoji: '🫚',
    deliveryFee: 25,
  },
  {
    id: 'garlic',
    name: 'Garlic (Lahsun)',
    category: 'vegetables',
    price: 180,
    unit: '250g',
    description: 'Fresh garlic',
    emoji: '🧄',
    deliveryFee: 25,
  },
  // Fruits
  {
    id: 'apple',
    name: 'Apple (Sev)',
    category: 'fruits',
    price: 180,
    unit: '1 kg',
    description: 'Fresh red apples from Kashmir',
    emoji: '🍎',
    deliveryFee: 25,
  },
  {
    id: 'banana',
    name: 'Banana (Kela)',
    category: 'fruits',
    price: 50,
    unit: '1 dozen',
    description: 'Fresh yellow bananas',
    emoji: '🍌',
    deliveryFee: 25,
  },
  {
    id: 'orange',
    name: 'Orange (Santra)',
    category: 'fruits',
    price: 80,
    unit: '1 kg',
    description: 'Juicy fresh oranges',
    emoji: '🍊',
    deliveryFee: 25,
  },
  {
    id: 'mango',
    name: 'Mango (Aam)',
    category: 'fruits',
    price: 150,
    unit: '1 kg',
    description: 'Sweet Alphonso mangoes',
    emoji: '🥭',
    deliveryFee: 25,
  },
  {
    id: 'grapes',
    name: 'Grapes (Angoor)',
    category: 'fruits',
    price: 100,
    unit: '500g',
    description: 'Sweet green grapes',
    emoji: '🍇',
    deliveryFee: 25,
  },
  {
    id: 'papaya',
    name: 'Papaya (Papita)',
    category: 'fruits',
    price: 50,
    unit: '1 pc',
    description: 'Fresh ripe papaya',
    emoji: '🍈',
    deliveryFee: 25,
  },
  {
    id: 'pomegranate',
    name: 'Pomegranate (Anar)',
    category: 'fruits',
    price: 200,
    unit: '1 kg',
    description: 'Fresh red pomegranates',
    emoji: '🍎',
    deliveryFee: 25,
  },
  {
    id: 'guava',
    name: 'Guava (Amrud)',
    category: 'fruits',
    price: 60,
    unit: '1 kg',
    description: 'Fresh green guavas',
    emoji: '🍐',
    deliveryFee: 25,
  },
  {
    id: 'watermelon',
    name: 'Watermelon (Tarbooj)',
    category: 'fruits',
    price: 40,
    unit: '1 kg',
    description: 'Fresh watermelon',
    emoji: '🍉',
    deliveryFee: 25,
  },
  {
    id: 'pineapple',
    name: 'Pineapple (Ananas)',
    category: 'fruits',
    price: 80,
    unit: '1 pc',
    description: 'Fresh sweet pineapple',
    emoji: '🍍',
    deliveryFee: 25,
  },
];

// Get products by category
export const getProductsByCategory = (categoryId: string): ProductItem[] => {
  return defaultProducts.filter(p => p.category === categoryId);
};

// Get category by ID
export const getCategoryById = (categoryId: string): ProductCategory | undefined => {
  return categories.find(c => c.id === categoryId);
};

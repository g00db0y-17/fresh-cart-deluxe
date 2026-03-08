export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  description: string;
  unit: string;
  inStock: boolean;
  rating: number;
  badge?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
  color: string;
}

export const categories: Category[] = [
  { id: "vegetables", name: "Vegetables", icon: "🥬", count: 48, color: "hsl(145, 63%, 32%)" },
  { id: "fruits", name: "Fruits", icon: "🍎", count: 36, color: "hsl(0, 75%, 55%)" },
  { id: "meat", name: "Meat & Fish", icon: "🥩", count: 24, color: "hsl(15, 70%, 50%)" },
  { id: "drinks", name: "Drinks", icon: "🥤", count: 30, color: "hsl(200, 70%, 50%)" },
  { id: "snacks", name: "Snacks", icon: "🍿", count: 42, color: "hsl(40, 90%, 50%)" },
  { id: "daily", name: "Daily Essentials", icon: "🧴", count: 55, color: "hsl(270, 50%, 55%)" },
];

export const products: Product[] = [
  { id: "1", name: "Fresh Broccoli", price: 2.49, originalPrice: 3.29, image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&h=400&fit=crop", category: "vegetables", description: "Organic fresh broccoli, rich in vitamins and minerals. Perfect for stir-fry, steaming, or roasting.", unit: "per bunch", inStock: true, rating: 4.8, badge: "Sale" },
  { id: "2", name: "Red Bell Pepper", price: 1.99, image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&h=400&fit=crop", category: "vegetables", description: "Sweet and crunchy red bell peppers. Great for salads, grilling, and cooking.", unit: "per piece", inStock: true, rating: 4.6 },
  { id: "3", name: "Baby Spinach", price: 3.49, image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=400&fit=crop", category: "vegetables", description: "Tender baby spinach leaves, pre-washed and ready to eat.", unit: "200g pack", inStock: true, rating: 4.7 },
  { id: "4", name: "Sweet Carrots", price: 1.79, image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=400&fit=crop", category: "vegetables", description: "Naturally sweet and crunchy carrots, perfect for snacking or cooking.", unit: "per kg", inStock: true, rating: 4.5 },
  { id: "5", name: "Fresh Strawberries", price: 4.99, originalPrice: 6.49, image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&h=400&fit=crop", category: "fruits", description: "Juicy, ripe strawberries picked at peak sweetness.", unit: "250g punnet", inStock: true, rating: 4.9, badge: "Best Seller" },
  { id: "6", name: "Organic Bananas", price: 2.29, image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=400&fit=crop", category: "fruits", description: "Organic fair-trade bananas, perfectly ripe.", unit: "per bunch", inStock: true, rating: 4.4 },
  { id: "7", name: "Green Apples", price: 3.99, image: "https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?w=400&h=400&fit=crop", category: "fruits", description: "Crisp and tart Granny Smith apples.", unit: "per kg", inStock: true, rating: 4.6 },
  { id: "8", name: "Ripe Avocados", price: 2.99, originalPrice: 3.99, image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400&h=400&fit=crop", category: "fruits", description: "Ready-to-eat Hass avocados, creamy and delicious.", unit: "pack of 2", inStock: true, rating: 4.7, badge: "Sale" },
  { id: "9", name: "Chicken Breast", price: 8.99, image: "https://images.unsplash.com/photo-1604503468506-a8da13d82571?w=400&h=400&fit=crop", category: "meat", description: "Premium skinless chicken breast fillets.", unit: "per kg", inStock: true, rating: 4.5 },
  { id: "10", name: "Atlantic Salmon", price: 12.99, image: "https://images.unsplash.com/photo-1574781330855-d0db8cc6a79c?w=400&h=400&fit=crop", category: "meat", description: "Fresh Atlantic salmon fillets, rich in omega-3.", unit: "per kg", inStock: true, rating: 4.8 },
  { id: "11", name: "Orange Juice", price: 3.49, image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=400&fit=crop", category: "drinks", description: "Freshly squeezed orange juice, no added sugar.", unit: "1L bottle", inStock: true, rating: 4.6 },
  { id: "12", name: "Sparkling Water", price: 1.29, image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&h=400&fit=crop", category: "drinks", description: "Natural sparkling mineral water.", unit: "750ml bottle", inStock: true, rating: 4.3 },
  { id: "13", name: "Mixed Nuts", price: 5.99, image: "https://images.unsplash.com/photo-1599599810694-b5b37304c041?w=400&h=400&fit=crop", category: "snacks", description: "Premium mixed nuts - almonds, cashews, walnuts.", unit: "200g pack", inStock: true, rating: 4.7 },
  { id: "14", name: "Dark Chocolate", price: 3.99, image: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=400&h=400&fit=crop", category: "snacks", description: "70% cocoa dark chocolate, smooth and rich.", unit: "100g bar", inStock: true, rating: 4.8 },
  { id: "15", name: "Organic Milk", price: 2.99, image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=400&fit=crop", category: "daily", description: "Full cream organic milk from grass-fed cows.", unit: "1L bottle", inStock: true, rating: 4.5 },
  { id: "16", name: "Free Range Eggs", price: 4.49, image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&h=400&fit=crop", category: "daily", description: "Free range eggs from happy hens.", unit: "dozen", inStock: true, rating: 4.7 },
];

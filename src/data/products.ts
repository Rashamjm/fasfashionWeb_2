export type ProductGender = 'men' | 'women' | 'kids' | 'unisex';
export type ProductType = 'dress' | 'accessory' | 'footwear';

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  gender: ProductGender;
  type: ProductType;
  image: string;
  rating: number;
  reviews: number;
  description: string;
  sizes: string[];
  colors: string[];
  inStock: boolean;
  badge?: string;
}

export const products: Product[] = [
  // Women's Dresses
  {
    id: 1,
    name: "Kandy Floral Cotton Frock",
    price: 5500,
    originalPrice: 6900,
    category: "Summer",
    gender: "women",
    type: "dress",
    image: "/images/dress-1.jpg",
    rating: 4.8,
    reviews: 124,
    description: "A breathable cotton frock with vibrant floral prints, perfect for sunny Colombo afternoons, temple visits, and family gatherings.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Floral", "Navy", "White"],
    inStock: true,
    badge: "Sale"
  },
  {
    id: 2,
    name: "Colombo Night Cocktail Dress",
    price: 9500,
    category: "Evening",
    gender: "women",
    type: "dress",
    image: "/images/dress-2.jpg",
    rating: 4.9,
    reviews: 89,
    description: "An elegant black cocktail dress ideal for Colombo nightlife, dinner dates, and special celebrations. Timeless sophistication.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Burgundy"],
    inStock: true,
    badge: "Bestseller"
  },
  {
    id: 3,
    name: "Royal Kandyan Bridal Guest Gown",
    price: 18500,
    originalPrice: 22500,
    category: "Formal",
    gender: "women",
    type: "dress",
    image: "/images/dress-3.jpg",
    rating: 5.0,
    reviews: 67,
    description: "A stunning floor-length gown inspired by Sri Lankan elegance. Perfect for weddings, poruwa ceremonies, and grand events.",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Red", "Wine", "Gold"],
    inStock: true,
    badge: "Premium"
  },
  {
    id: 4,
    name: "Galle Linen Beach Dress",
    price: 6500,
    category: "Casual",
    gender: "women",
    type: "dress",
    image: "/images/dress-4.jpg",
    rating: 4.6,
    reviews: 156,
    description: "Light and airy linen dress for beach getaways in Galle, Negombo, or Trincomalee. Comfortable style for tropical days.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["White", "Beige", "Sage"],
    inStock: true
  },
  {
    id: 5,
    name: "Batik Inspired Maxi Dress",
    price: 7900,
    category: "Boho",
    gender: "women",
    type: "dress",
    image: "/images/dress-5.jpg",
    rating: 4.7,
    reviews: 98,
    description: "A flowing maxi dress with batik-inspired patterns that celebrate Sri Lankan heritage. Great for festivals and casual weddings.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Cream", "Terracotta", "Olive"],
    inStock: true
  },
  {
    id: 6,
    name: "Corporate Colombo Office Dress",
    price: 11500,
    category: "Office",
    gender: "women",
    type: "dress",
    image: "/images/dress-6.jpg",
    rating: 4.8,
    reviews: 112,
    description: "A polished professional dress designed for Sri Lankan working women. Smart, comfortable, and perfect for the office.",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Navy", "Black", "Gray"],
    inStock: true,
    badge: "New"
  },
  {
    id: 7,
    name: "Sinhala Avurudu Bridesmaid Frock",
    price: 14900,
    category: "Wedding",
    gender: "women",
    type: "dress",
    image: "/images/dress-7.jpg",
    rating: 4.9,
    reviews: 73,
    description: "A graceful bridesmaid dress perfect for Sri Lankan weddings and Avurudu celebrations. Elegant pastel tones for any bridal party.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Blush", "Dusty Rose", "Champagne"],
    inStock: true
  },
  {
    id: 8,
    name: "Retro Polka Dot Party Frock",
    price: 7500,
    originalPrice: 8900,
    category: "Vintage",
    gender: "women",
    type: "dress",
    image: "/images/dress-8.jpg",
    rating: 4.7,
    reviews: 145,
    description: "A playful polka dot frock with a flattering fit-and-flare cut. Fun and stylish for parties, high teas, and weekend outings.",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Navy/White", "Black/White", "Red/White"],
    inStock: true,
    badge: "Sale"
  },
  // Men's Fashion
  {
    id: 9,
    name: "Colombo Executive Formal Shirt",
    price: 4500,
    category: "Office",
    gender: "men",
    type: "dress",
    image: "/images/mens-formal-shirt.jpg",
    rating: 4.6,
    reviews: 88,
    description: "Sharp and comfortable formal shirt for Sri Lankan professionals. Perfect for office, meetings, and formal events.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["White", "Light Blue", "Pink"],
    inStock: true,
    badge: "New"
  },
  // Kids' Fashion
  {
    id: 10,
    name: "Rainbow Kids Party Frock",
    price: 3500,
    category: "Casual",
    gender: "kids",
    type: "dress",
    image: "/images/dress-kids.jpg",
    rating: 4.8,
    reviews: 54,
    description: "Colorful and comfortable party frock for little ones. Perfect for birthdays, Avurudu, and family gatherings.",
    sizes: ["2Y", "4Y", "6Y", "8Y", "10Y"],
    colors: ["Rainbow", "Pink", "Yellow"],
    inStock: true
  },
  // Accessories
  {
    id: 11,
    name: "Tropical Chic Sunglasses",
    price: 2500,
    category: "Accessories",
    gender: "women",
    type: "accessory",
    image: "/images/accessory-sunglasses.jpg",
    rating: 4.5,
    reviews: 42,
    description: "Stylish UV-protected sunglasses to complete your summer look. Lightweight and trendy.",
    sizes: ["One Size"],
    colors: ["Black", "Brown", "Gold"],
    inStock: true
  },
  {
    id: 12,
    name: "Elegant Pearl Wristwatch",
    price: 8500,
    category: "Accessories",
    gender: "women",
    type: "accessory",
    image: "/images/accessory-watch.jpg",
    rating: 4.9,
    reviews: 36,
    description: "Classic wristwatch with pearl detailing. A timeless accessory for any outfit.",
    sizes: ["One Size"],
    colors: ["Silver", "Rose Gold", "Gold"],
    inStock: true,
    badge: "Premium"
  },
  {
    id: 13,
    name: "Luxury Lipstick Set",
    price: 3200,
    category: "Accessories",
    gender: "women",
    type: "accessory",
    image: "/images/accessory-makeup.jpg",
    rating: 4.7,
    reviews: 68,
    description: "Long-lasting matte lipstick set in flattering shades. Perfect for daily wear and special occasions.",
    sizes: ["Set of 3"],
    colors: ["Red", "Pink", "Nude"],
    inStock: true
  },
  // Footwear
  {
    id: 14,
    name: "Black High Heel Pumps",
    price: 6800,
    category: "Footwear",
    gender: "women",
    type: "footwear",
    image: "/images/accessory-shoes-women.jpg",
    rating: 4.6,
    reviews: 49,
    description: "Elegant black high heels for parties, office, and evening events. Comfortable height for all-day wear.",
    sizes: ["5", "6", "7", "8", "9"],
    colors: ["Black", "Nude", "Red"],
    inStock: true
  },
  {
    id: 15,
    name: "Men's Classic Formal Shoes",
    price: 8900,
    category: "Footwear",
    gender: "men",
    type: "footwear",
    image: "/images/accessory-shoes-men.jpg",
    rating: 4.8,
    reviews: 71,
    description: "Polished leather formal shoes for weddings, office, and special occasions. Durable and stylish.",
    sizes: ["7", "8", "9", "10", "11"],
    colors: ["Black", "Brown"],
    inStock: true,
    badge: "Bestseller"
  }
];

export const categories = [
  { name: "All", count: products.length },
  { name: "Summer", count: products.filter(p => p.category === "Summer").length },
  { name: "Evening", count: products.filter(p => p.category === "Evening").length },
  { name: "Formal", count: products.filter(p => p.category === "Formal").length },
  { name: "Casual", count: products.filter(p => p.category === "Casual").length },
  { name: "Boho", count: products.filter(p => p.category === "Boho").length },
  { name: "Office", count: products.filter(p => p.category === "Office").length },
  { name: "Wedding", count: products.filter(p => p.category === "Wedding").length },
  { name: "Vintage", count: products.filter(p => p.category === "Vintage").length },
  { name: "Accessories", count: products.filter(p => p.category === "Accessories").length },
  { name: "Footwear", count: products.filter(p => p.category === "Footwear").length }
];

export const genderFilters = [
  { name: "All", value: "all" },
  { name: "Women", value: "women" },
  { name: "Men", value: "men" },
  { name: "Kids", value: "kids" },
  { name: "Unisex", value: "unisex" }
];

export const typeFilters = [
  { name: "All", value: "all" },
  { name: "Dresses", value: "dress" },
  { name: "Accessories", value: "accessory" },
  { name: "Footwear", value: "footwear" }
];

export const testimonials = [
  {
    id: 1,
    name: "Dilani Perera",
    role: "Fashion Blogger, Colombo",
    content: "Fasfashion has become my go-to for elegant frocks and gowns. The quality is outstanding and the prices suit Sri Lankan budgets.",
    rating: 5,
    avatar: "DP"
  },
  {
    id: 2,
    name: "Naveena Silva",
    role: "Verified Buyer, Kandy",
    content: "I ordered my bridesmaid frock here for my sister's wedding and received so many compliments. Fast delivery to Kandy too!",
    rating: 5,
    avatar: "NS"
  },
  {
    id: 3,
    name: "Tharushi Fernando",
    role: "Stylist, Galle",
    content: "The collection is curated with such good taste. Every piece feels premium and the sizing is accurate for Sri Lankan figures.",
    rating: 4,
    avatar: "TF"
  }
];

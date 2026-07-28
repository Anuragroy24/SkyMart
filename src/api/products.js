import axios from 'axios'

const BASE_URL = 'https://fakestoreapi.com/products'

// fakestoreapi only ships electronics / jewelery / men's & women's clothing.
// The design calls for Furniture, Home and Sports too, so we extend the
// catalogue locally with a few hand-authored products in those categories.
// Everything still flows through the same normalizeProduct() shape.
const EXTRA_PRODUCTS = [
  { id: 1001, title: 'Ergonomic Office Chair', price: 199.99, category: 'Furniture', description: 'Breathable mesh back, adjustable lumbar support and armrests built for long work days.', image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=600', rating: { rate: 4.6, count: 65 } },
  { id: 1002, title: 'Bookshelf', price: 129.99, category: 'Furniture', description: 'Five-tier oak-finish bookshelf that fits any modern living room.', image: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=600', rating: { rate: 4.4, count: 40 } },
  { id: 1003, title: 'Minimalist Coffee Table', price: 149.99, category: 'Furniture', description: 'Solid wood coffee table with a clean, minimalist silhouette.', image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=600', rating: { rate: 4.3, count: 28 } },
  { id: 1004, title: 'Stainless Steel Water Bottle', price: 34.99, category: 'Home', description: 'Double-wall insulated bottle that keeps drinks cold for 24 hours.', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600', rating: { rate: 4.5, count: 150 } },
  { id: 1005, title: 'Ceramic Dinner Set', price: 89.99, category: 'Home', description: '16-piece ceramic dinnerware set for everyday use.', image: 'https://images.unsplash.com/photo-1587301810107-42641d9a3532?w=600', rating: { rate: 4.7, count: 90 } },
  { id: 1006, title: 'Scented Candle Set', price: 29.99, category: 'Home', description: 'Set of 3 soy-wax candles with warm, cozy fragrances.', image: 'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?w=600', rating: { rate: 4.2, count: 55 } },
  { id: 1007, title: 'Birthday Celebration Cake', price: 24.99, category: 'Home', description: 'Rich chocolate drip cake, freshly baked and decorated to order.', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600', rating: { rate: 4.9, count: 45 } },
  { id: 1008, title: '4K Ultra HD Monitor', price: 349.99, category: 'Electronics', description: '27-inch 4K IPS monitor with HDR support, ideal for work and gaming.', image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600', rating: { rate: 4.6, count: 88 } },
  { id: 1009, title: 'Mechanical Keyboard', price: 79.99, category: 'Electronics', description: 'Hot-swappable mechanical keyboard with per-key RGB lighting.', image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=600', rating: { rate: 4.8, count: 142 } },
  { id: 1010, title: 'Wireless Gaming Mouse', price: 79.99, category: 'Electronics', description: 'Lightweight wireless mouse with a precision optical sensor.', image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600', rating: { rate: 4.7, count: 95 } },
  { id: 1011, title: 'Portable Power Bank', price: 39.99, category: 'Electronics', description: '20,000mAh fast-charging power bank with dual USB-C ports.', image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600', rating: { rate: 4.4, count: 70 } },
  { id: 1012, title: 'Yoga Mat', price: 29.99, category: 'Sports', description: 'Non-slip, extra-thick yoga mat with carry strap.', image: 'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=600', rating: { rate: 4.5, count: 60 } },
  { id: 1013, title: 'Adjustable Dumbbell Set', price: 129.99, category: 'Sports', description: 'Space-saving adjustable dumbbells, 5–25 lbs per hand.', image: 'https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?w=600', rating: { rate: 4.6, count: 52 } },
  { id: 1014, title: 'Running Shoes', price: 89.99, category: 'Sports', description: 'Breathable mesh running shoes with responsive cushioning.', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600', rating: { rate: 4.5, count: 130 } },
  { id: 1015, title: 'Insulated Sports Bottle', price: 19.99, category: 'Sports', description: '750ml insulated bottle built for the gym and the trail.', image: 'https://images.unsplash.com/photo-1616118132534-381148898bb4?w=600', rating: { rate: 4.3, count: 44 } },
  { id: 1016, title: 'Smart Watch Series 5', price: 299.99, category: 'Electronics', description: 'Fitness tracking, heart-rate monitoring and a always-on display.', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600', rating: { rate: 4.4, count: 85 } },
  { id: 1017, title: 'Professional Camera Lens', price: 599.99, category: 'Electronics', description: '50mm f/1.8 prime lens for crisp, low-light photography.', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600', rating: { rate: 4.9, count: 45 } },
]

// normalize both sources into one consistent product shape used app-wide
function normalizeProduct(p) {
  return {
    id: p.id,
    title: p.title,
    price: p.price,
    category: p.category,
    description: p.description,
    image: p.image,
    rating: p.rating || { rate: 0, count: 0 },
  }
}

const CATEGORY_MAP = {
  electronics: 'Electronics',
  jewelery: 'Accessories',
  "men's clothing": 'Clothing',
  "women's clothing": 'Clothing',
}

export async function fetchAllProducts() {
  const { data } = await axios.get(BASE_URL)
  const apiProducts = data.map((p) =>
    normalizeProduct({ ...p, category: CATEGORY_MAP[p.category] || p.category }),
  )
  const extra = EXTRA_PRODUCTS.map(normalizeProduct)
  return [...apiProducts, ...extra]
}

export const CATEGORIES = ['Electronics', 'Clothing', 'Furniture', 'Home', 'Sports', 'Accessories']

const products = [

{
    id:1,
    name:"Floral Dress",
    brand:"Zyntra Luxe",
    category:"Women",
    price:999,
    originalPrice:1499,
    rating:4.8,
    reviews:156,
    discount:33,
    featured:true,
    newArrival:true,
    imageKey:"floral-dress"
},

{
    id:2,
    name:"Denim Jacket",
    brand:"Zyntra Urban",
    category:"Women",
    price:1499,
    originalPrice:2199,
    rating:4.7,
    reviews:120,
    discount:32,
    featured:true,
    newArrival:false,
    imageKey:"denim-jacket"
},

{
    id:3,
    name:"High Waist Jeans",
    brand:"Zyntra Basics",
    category:"Women",
    price:899,
    originalPrice:1299,
    rating:4.6,
    reviews:210,
    discount:31,
    featured:false,
    newArrival:true,
    imageKey:"high-waist-jeans"
},

{
    id:4,
    name:"Casual Top",
    brand:"Zyntra Basics",
    category:"Women",
    price:599,
    originalPrice:899,
    rating:4.5,
    reviews:175,
    discount:33,
    featured:true,
    newArrival:true,
    imageKey:"casual-top"
},

{
    id:5,
    name:"Party Gown",
    brand:"Zyntra Luxe",
    category:"Women",
    price:1799,
    originalPrice:2499,
    rating:4.9,
    reviews:96,
    discount:28,
    featured:true,
    newArrival:false,
    imageKey:"party-gown"
},

{
    id:6,
    name:"Women's Sneakers",
    brand:"Zyntra Active",
    category:"Women",
    price:1299,
    originalPrice:1899,
    rating:4.7,
    reviews:143,
    discount:32,
    featured:false,
    newArrival:true,
    imageKey:"women-sneakers"
},

{
    id: 7,
    name: "Formal Shirt",
    brand: "Zyntra Classic",
    category: "Men",
    price: 699,
    originalPrice: 999,
    rating: 4.7,
    reviews: 132,
    discount: 30,
    featured: true,
    newArrival: false,
    imageKey: "formal-shirt"
},

{
    id: 8,
    name: "Oversized Hoodie",
    brand: "Zyntra Urban",
    category: "Men",
    price: 899,
    originalPrice: 1299,
    rating: 4.8,
    reviews: 185,
    discount: 31,
    featured: false,
    newArrival: true,
    imageKey: "oversized-hoodie"
},

{
    id: 9,
    name: "Denim Jeans",
    brand: "Zyntra Basics",
    category: "Men",
    price: 799,
    originalPrice: 1199,
    rating: 4.6,
    reviews: 164,
    discount: 33,
    featured: false,
    newArrival: false,
    imageKey: "denim-jeans"
},

{
    id: 10,
    name: "Casual T-Shirt",
    brand: "Zyntra Basics",
    category: "Men",
    price: 399,
    originalPrice: 599,
    rating: 4.5,
    reviews: 218,
    discount: 33,
    featured: true,
    newArrival: true,
    imageKey: "casual-tshirt"
},

{
    id: 11,
    name: "Running Shoes",
    brand: "Zyntra Active",
    category: "Men",
    price: 999,
    originalPrice: 1499,
    rating: 4.8,
    reviews: 201,
    discount: 33,
    featured: true,
    newArrival: true,
    imageKey: "running-shoes"
},

{
    id: 12,
    name: "Leather Jacket",
    brand: "Zyntra Luxe",
    category: "Men",
    price: 1799,
    originalPrice: 2499,
    rating: 4.9,
    reviews: 87,
    discount: 28,
    featured: false,
    newArrival: true,
    imageKey: "leather-jacket"
},

{
    id: 13,
    name: "Matte Lipstick",
    brand: "Zyntra Beauty",
    category: "Beauty",
    price: 299,
    originalPrice: 499,
    rating: 4.7,
    reviews: 189,
    discount: 40,
    featured: true,
    newArrival: false,
    imageKey: "matte-lipstick"
},

{
    id: 14,
    name: "Foundation",
    brand: "Zyntra Glow",
    category: "Beauty",
    price: 499,
    originalPrice: 699,
    rating: 4.6,
    reviews: 143,
    discount: 29,
    featured: false,
    newArrival: true,
    imageKey: "foundation"
},

{
    id: 15,
    name: "Perfume",
    brand: "Zyntra Luxe",
    category: "Beauty",
    price: 1499,
    originalPrice: 2199,
    rating: 4.9,
    reviews: 112,
    discount: 32,
    featured: true,
    newArrival: true,
    imageKey: "perfume"
},

{
    id: 16,
    name: "Face Serum",
    brand: "Zyntra Glow",
    category: "Beauty",
    price: 599,
    originalPrice: 899,
    rating: 4.8,
    reviews: 224,
    discount: 33,
    featured: true,
    newArrival: true,
    imageKey: "face-serum"
},

{
    id: 17,
    name: "Sunscreen",
    brand: "Zyntra Care",
    category: "Beauty",
    price: 349,
    originalPrice: 499,
    rating: 4.7,
    reviews: 276,
    discount: 30,
    featured: false,
    newArrival: false,
    imageKey: "sunscreen"
},

{
    id: 18,
    name: "Makeup Kit",
    brand: "Zyntra Beauty",
    category: "Beauty",
    price: 899,
    originalPrice: 1299,
    rating: 4.8,
    reviews: 167,
    discount: 31,
    featured: false,
    newArrival: true,
    imageKey: "makeup-kit"
},

{
    id: 19,
    name: "Laptop",
    brand: "Zyntra Tech",
    category: "Electronics",
    price: 39999,
    originalPrice: 45999,
    rating: 4.8,
    reviews: 124,
    discount: 13,
    featured: true,
    newArrival: false,
    imageKey: "laptop"
},

{
    id: 20,
    name: "Smartphone",
    brand: "Zyntra Tech",
    category: "Electronics",
    price: 12999,
    originalPrice: 15999,
    rating: 4.7,
    reviews: 286,
    discount: 19,
    featured: true,
    newArrival: true,
    imageKey: "smartphone"
},

{
    id: 21,
    name: "Smart Watch",
    brand: "Zyntra Active",
    category: "Electronics",
    price: 1999,
    originalPrice: 2999,
    rating: 4.6,
    reviews: 198,
    discount: 33,
    featured: false,
    newArrival: true,
    imageKey: "smart-watch"
},

{
    id: 22,
    name: "Wireless Earbuds",
    brand: "Zyntra Audio",
    category: "Electronics",
    price: 999,
    originalPrice: 1499,
    rating: 4.7,
    reviews: 342,
    discount: 33,
    featured: true,
    newArrival: true,
    imageKey: "wireless-earbuds"
},

{
    id: 23,
    name: "Bluetooth Speaker",
    brand: "Zyntra Audio",
    category: "Electronics",
    price: 1299,
    originalPrice: 1899,
    rating: 4.6,
    reviews: 176,
    discount: 32,
    featured: false,
    newArrival: false,
    imageKey: "bluetooth-speaker"
},

{
    id: 24,
    name: "Mechanical Keyboard",
    brand: "Zyntra Tech",
    category: "Electronics",
    price: 1799,
    originalPrice: 2499,
    rating: 4.8,
    reviews: 154,
    discount: 28,
    featured: false,
    newArrival: true,
    imageKey: "mechanical-keyboard"
},

{
    id: 25,
    name: "Table Lamp",
    brand: "Zyntra Home",
    category: "Home & Living",
    price: 699,
    originalPrice: 999,
    rating: 4.7,
    reviews: 143,
    discount: 30,
    featured: true,
    newArrival: true,
    imageKey: "table-lamp"
},

{
    id: 26,
    name: "Cushion Set",
    brand: "Zyntra Home",
    category: "Home & Living",
    price: 499,
    originalPrice: 799,
    rating: 4.6,
    reviews: 118,
    discount: 38,
    featured: false,
    newArrival: false,
    imageKey: "cusion-set"
},

{
    id: 27,
    name: "Wall Clock",
    brand: "Zyntra Decor",
    category: "Home & Living",
    price: 599,
    originalPrice: 899,
    rating: 4.7,
    reviews: 96,
    discount: 33,
    featured: false,
    newArrival: true,
    imageKey: "wall-clock"
},

{
    id: 28,
    name: "Indoor Plant",
    brand: "Zyntra Living",
    category: "Home & Living",
    price: 399,
    originalPrice: 599,
    rating: 4.5,
    reviews: 87,
    discount: 33,
    featured: true,
    newArrival: true,
    imageKey: "indoor-plant"
},

{
    id: 29,
    name: "Bedsheet Set",
    brand: "Zyntra Home",
    category: "Home & Living",
    price: 899,
    originalPrice: 1299,
    rating: 4.8,
    reviews: 154,
    discount: 31,
    featured: false,
    newArrival: false,
    imageKey: "bedsheet-set"
},

{
    id: 30,
    name: "Coffee Mug Set",
    brand: "Zyntra Living",
    category: "Home & Living",
    price: 349,
    originalPrice: 499,
    rating: 4.6,
    reviews: 132,
    discount: 30,
    featured: true,
    newArrival: true,
    imageKey: "coffee-mug-set"
},

{
    id: 31,
    name: "Handbag",
    brand: "Zyntra Luxe",
    category: "Women",
    price: 899,
    originalPrice: 1299,
    rating: 4.8,
    reviews: 156,
    discount: 31,
    featured: true,
    newArrival: true,
    imageKey: "handbag"
},

{
    id: 32,
    name: "Sunglasses",
    brand: "Zyntra Style",
    category: "Women",
    price: 599,
    originalPrice: 899,
    rating: 4.7,
    reviews: 128,
    discount: 33,
    featured: false,
    newArrival: true,
    imageKey: "sunglasses"
},

{
    id: 33,
    name: "Backpack",
    brand: "Zyntra Urban",
    category: "Men",
    price: 799,
    originalPrice: 1199,
    rating: 4.7,
    reviews: 142,
    discount: 33,
    featured: true,
    newArrival: false,
    imageKey: "backpack"
},

{
    id: 34,
    name: "Leather Wallet",
    brand: "Zyntra Classic",
    category: "Men",
    price: 499,
    originalPrice: 799,
    rating: 4.6,
    reviews: 118,
    discount: 38,
    featured: false,
    newArrival: true,
    imageKey: "wallet"
},

{
    id: 35,
    name: "Analog Watch",
    brand: "Zyntra Luxe",
    category: "Men",
    price: 1299,
    originalPrice: 1899,
    rating: 4.8,
    reviews: 176,
    discount: 32,
    featured: true,
    newArrival: true,
    imageKey: "analog-watch"
},

{
    id: 36,
    name: "Classic Belt",
    brand: "Zyntra Classic",
    category: "Men",
    price: 399,
    originalPrice: 599,
    rating: 4.6,
    reviews: 94,
    discount: 33,
    featured: false,
    newArrival: false,
    imageKey: "belt"
}

];

export default products;
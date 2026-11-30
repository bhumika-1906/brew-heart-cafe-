export type Category = "Hot Coffee" | "Cold Coffee" | "Non-Coffee Drinks" | "Bakery & Desserts" | "Cafe Bites";
export type Product = { id: string; name: string; category: Category; price: number; description: string; rating: number; image: string; tag?: string };
export type CartLine = { product: Product; quantity: number };

"use client";

import { useState } from "react";
import AIChatbot from "@/components/AIChatbot";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
};

const products: Product[] = [
  {
    id: 1,
    name: "Classic Cappuccino",
    category: "Hot Coffee",
    price: 160,
    description: "Rich espresso with smooth steamed milk and creamy foam.",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=900",
  },
  {
    id: 2,
    name: "Cafe Latte",
    category: "Hot Coffee",
    price: 180,
    description: "A smooth and comforting blend of espresso and milk.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900",
  },
  {
    id: 3,
    name: "Americano",
    category: "Hot Coffee",
    price: 140,
    description: "Bold espresso balanced with hot water.",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=900",
  },
  {
    id: 4,
    name: "Caramel Macchiato",
    category: "Hot Coffee",
    price: 220,
    description: "Espresso, creamy milk and a caramel finish.",
    image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=900",
  },
  {
    id: 5,
    name: "Iced Spanish Latte",
    category: "Cold Coffee",
    price: 240,
    description: "Chilled espresso and milk served over ice.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900",
  },
  {
    id: 6,
    name: "Mocha Frappe",
    category: "Cold Coffee",
    price: 260,
    description: "A chilled coffee treat with a chocolate flavour.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=900",
  },
  {
    id: 7,
    name: "Strawberry Milkshake",
    category: "Non-Coffee Drinks",
    price: 190,
    description: "A creamy and refreshing strawberry drink.",
    image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=900",
  },
  {
    id: 8,
    name: "Butter Croissant",
    category: "Bakery & Desserts",
    price: 120,
    description: "A golden, flaky and buttery bakery favourite.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=900",
  },
  {
    id: 9,
    name: "Chocolate Brownie",
    category: "Bakery & Desserts",
    price: 150,
    description: "A rich chocolate treat with a soft centre.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900",
  },
  {
    id: 10,
    name: "Peri Peri Cheese Sandwich",
    category: "Cafe Bites",
    price: 220,
    description: "A toasted sandwich with cheese and peri peri flavour.",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=900",
  },
];

const categories = [
  "All Items",
  "Hot Coffee",
  "Cold Coffee",
  "Non-Coffee Drinks",
  "Bakery & Desserts",
  "Cafe Bites",
];

export default function MenuPage() {
  const [cart, setCart] = useState<Record<number, number>>({});
  const [category, setCategory] = useState("All Items");
  const [search, setSearch] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [message, setMessage] = useState("");

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === "All Items" || product.category === category;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const cartProducts = products.filter(
    (product) => (cart[product.id] || 0) > 0
  );

  const cartCount = Object.values(cart).reduce(
    (total, quantity) => total + quantity,
    0
  );

  const subtotal = cartProducts.reduce(
    (total, product) =>
      total + product.price * cart[product.id],
    0
  );

  function changeQuantity(id: number, amount: number) {
    setCart((previous) => {
      const next = { ...previous };
      const quantity = (next[id] || 0) + amount;

      if (quantity <= 0) {
        delete next[id];
      } else {
        next[id] = quantity;
      }

      return next;
    });
  }

  function addToCart(product: Product) {
    changeQuantity(product.id, 1);
    setMessage(`${product.name} added to your cart`);
    setCartOpen(true);
    setCheckoutOpen(false);
  }

  function buyNow(product: Product) {
    setCart((previous) => ({
      ...previous,
      [product.id]: (previous[product.id] || 0) + 1,
    }));

    setCartOpen(true);
    setCheckoutOpen(true);
    setMessage("");
  }

  function removeItem(id: number) {
    setCart((previous) => {
      const next = { ...previous };
      delete next[id];
      return next;
    });
  }

  function placeOrder(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (cartCount === 0) return;

    setMessage(
      "Your order details are ready! This is a demo checkout; no order has been submitted."
    );
    setCheckoutOpen(false);
  }

  return (
    <main className="min-h-screen bg-[#F7F0E6] text-[#3B241C]">

      {/* TOP BAR */}
      <div className="bg-[#3B241C] px-4 py-2 text-center text-[9px] tracking-[0.3em] text-white uppercase">
        Welcome to Brew-heart Cafe · Coffee made with love
      </div>

      {/* NAVIGATION */}
      <header className="sticky top-0 z-40 border-b border-[#3B241C]/10 bg-[#FFFDF9]/95 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">

          <a href="/" className="leading-none">
            <span className="font-serif text-3xl">
              brew-heart<span className="text-[#C89B5C]">.</span>
            </span>
            <span className="mt-1 block text-[8px] tracking-[0.3em] text-[#76513C] uppercase">
              Coffee · Kitchen · Conversations
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-[10px] tracking-[0.2em] uppercase md:flex">
            <a href="/" className="hover:text-[#C89B5C]">Home</a>
            <a href="#menu" className="hover:text-[#C89B5C]">Our Menu</a>
            <a href="#about" className="hover:text-[#C89B5C]">Our Story</a>
            <a href="#contact" className="hover:text-[#C89B5C]">Contact</a>
          </nav>

          <button
            onClick={() => {
              setCartOpen(true);
              setCheckoutOpen(false);
            }}
            className="bg-[#3B241C] px-5 py-3 text-[10px] tracking-[0.15em] text-white uppercase hover:bg-[#76513C]"
          >
            My Cart ({cartCount})
          </button>

        </div>
      </header>

      {/* IMAGE FIRST - HERO */}
      <section className="relative h-[65vh] min-h-[430px] max-h-[750px] overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=2000"
          alt="Warm specialty coffee being prepared in a cafe"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/35" />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center text-white">

          <p className="mb-5 text-[10px] tracking-[0.4em] uppercase">
            A little corner of happiness
          </p>

          <h1 className="font-serif text-6xl leading-tight sm:text-8xl">
            Brewed with
            <span className="block italic text-[#E8C99A]">
              Heart.
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-sm leading-7 text-white/90">
            Beautiful coffee, freshly baked treats and moments worth slowing down for.
          </p>

          <a
            href="#menu"
            className="mt-8 border border-white px-8 py-4 text-[10px] tracking-[0.2em] uppercase transition hover:bg-white hover:text-[#3B241C]"
          >
            Explore Our Menu ↓
          </a>

        </div>

        <div className="absolute bottom-5 right-6 text-[9px] tracking-[0.2em] text-white/80 uppercase">
          Good coffee. Good company.
        </div>

      </section>

      {/* SMALL INTRO STRIP */}
      <section className="border-b border-[#3B241C]/10 bg-[#EDE3D5] px-5 py-8 text-center">
        <p className="font-serif text-2xl italic sm:text-3xl">
          Your favourite coffee is waiting for you.
        </p>
        <p className="mt-2 text-[9px] tracking-[0.25em] text-[#76513C] uppercase">
          Freshly prepared · Thoughtfully served · Always welcoming
        </p>
      </section>

      {/* MENU */}
      <section id="menu" className="mx-auto max-w-7xl px-5 py-20">

        <div className="mb-12 text-center">

          <p className="mb-4 text-[10px] tracking-[0.35em] text-[#A4774D] uppercase">
            Made for your moments
          </p>

          <h2 className="font-serif text-5xl sm:text-7xl">
            Explore Our Menu
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#76513C]">
            From comforting classics to sweet little treats, discover
            something that makes your day.
          </p>

        </div>

        {/* SEARCH */}
        <div className="mx-auto mb-8 max-w-md">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search your favourite..."
            className="w-full border border-[#3B241C]/20 bg-[#FFFDF9] px-5 py-4 text-sm outline-none focus:border-[#C89B5C]"
          />
        </div>

        {/* CATEGORIES */}
        <div className="mb-12 flex gap-2 overflow-x-auto pb-3">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`shrink-0 px-5 py-3 text-[9px] tracking-[0.15em] uppercase transition ${
                category === item
                  ? "bg-[#3B241C] text-white"
                  : "border border-[#3B241C]/20 hover:border-[#C89B5C]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* PRODUCTS */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="group overflow-hidden border border-[#3B241C]/10 bg-[#FFFDF9] transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >

              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="h-64 w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <span className="absolute left-4 top-4 bg-[#F7F0E6] px-3 py-2 text-[9px] tracking-[0.15em] uppercase">
                  {product.category}
                </span>

                <span className="absolute right-4 top-4 bg-[#3B241C] px-3 py-2 text-[10px] text-white">
                  ₹{product.price}
                </span>
              </div>

              <div className="p-6">

                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-serif text-2xl">
                    {product.name}
                  </h3>
                  <span className="text-xs text-[#C89B5C]">★ 4.8</span>
                </div>

                <p className="mt-3 min-h-[45px] text-xs leading-6 text-[#806B5D]">
                  {product.description}
                </p>

                {/* QUANTITY */}
                <div className="mt-5 flex items-center justify-between border-t border-[#3B241C]/10 pt-5">

                  <div className="flex items-center border border-[#3B241C]/20">
                    <button
                      type="button"
                      onClick={() => changeQuantity(product.id, -1)}
                      className="px-4 py-2 hover:bg-[#EDE3D5]"
                      aria-label={`Decrease ${product.name} quantity`}
                    >
                      −
                    </button>

                    <span className="min-w-8 text-center text-sm">
                      {cart[product.id] || 0}
                    </span>

                    <button
                      type="button"
                      onClick={() => changeQuantity(product.id, 1)}
                      className="px-4 py-2 hover:bg-[#EDE3D5]"
                      aria-label={`Increase ${product.name} quantity`}
                    >
                      +
                    </button>
                  </div>

                  <span className="text-xs font-semibold">
                    ₹{product.price}
                  </span>

                </div>

                {/* ACTION BUTTONS */}
                <div className="mt-5 grid grid-cols-2 gap-2">

                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    className="bg-[#3B241C] px-3 py-4 text-[9px] font-semibold tracking-[0.12em] text-white uppercase transition hover:bg-[#76513C]"
                  >
                    Add to Cart
                  </button>

                  <button
                    type="button"
                    onClick={() => buyNow(product)}
                    className="border border-[#C89B5C] px-3 py-4 text-[9px] font-semibold tracking-[0.12em] text-[#76513C] uppercase transition hover:bg-[#C89B5C] hover:text-[#3B241C]"
                  >
                    Buy Now ↗
                  </button>

                </div>

              </div>
            </article>
          ))}

        </div>

        {filteredProducts.length === 0 && (
          <p className="py-16 text-center font-serif text-2xl">
            No matching items found.
          </p>
        )}

      </section>

      {/* ABOUT */}
      <section id="about" className="grid bg-[#3B241C] text-white md:grid-cols-2">

        <img
          src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1200"
          alt="Cosy cafe interior"
          className="h-[400px] w-full object-cover md:h-full"
        />

        <div className="flex flex-col justify-center px-8 py-16 sm:px-16">

          <p className="mb-5 text-[10px] tracking-[0.3em] text-[#C89B5C] uppercase">
            The Brew-heart feeling
          </p>

          <h2 className="font-serif text-5xl leading-tight sm:text-6xl">
            More than coffee.
            <span className="block italic text-[#C89B5C]">
              A feeling.
            </span>
          </h2>

          <p className="mt-7 text-sm leading-8 text-white/70">
            We believe a café should be more than a place to grab
            a drink. It should be a place to connect, relax, celebrate
            and enjoy the little things.
          </p>

          <a
            href="#menu"
            className="mt-8 w-fit border-b border-[#C89B5C] pb-2 text-[10px] tracking-[0.2em] text-[#C89B5C] uppercase"
          >
            Find Your Favourite ↗
          </a>

        </div>

      </section>

      {/* FOOTER */}
      <footer id="contact" className="bg-[#211712] px-5 py-14 text-white">

        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">

          <div>
            <h2 className="font-serif text-4xl">
              brew-heart<span className="text-[#C89B5C]">.</span>
            </h2>
            <p className="mt-4 max-w-xs text-xs leading-7 text-white/55">
              Good coffee, warm company and beautiful everyday moments.
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-[10px] tracking-[0.2em] text-[#C89B5C] uppercase">
              Quick Links
            </h3>
            <div className="flex flex-col gap-3 text-xs text-white/65">
              <a href="/">Home</a>
              <a href="#menu">Our Menu</a>
              <a href="#about">Our Story</a>
              <a href="#contact">Contact</a>
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-[10px] tracking-[0.2em] text-[#C89B5C] uppercase">
              Get in touch
            </h3>
            <p className="text-xs leading-7 text-white/65">
              Have a question? We'd love to hear from you.
            </p>
            <a
              href="mailto:hello@brewheartcafe.com"
              className="mt-3 inline-block text-xs text-[#C89B5C]"
            >
              hello@brewheartcafe.com
            </a>
          </div>

        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-center text-[9px] tracking-[0.2em] text-white/40 uppercase">
          © {new Date().getFullYear()} Brew-heart Cafe · Made with heart
        </div>

      </footer>

      {/* CART DRAWER */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-[90] flex justify-end bg-black/50"
          onClick={() => {
            setCartOpen(false);
            setCheckoutOpen(false);
          }}
        >
          <aside
            onClick={(event) => event.stopPropagation()}
            className="flex h-full w-full max-w-lg flex-col overflow-y-auto bg-[#FFFDF9] p-6 text-[#3B241C] sm:p-8"
          >

            <div className="flex items-center justify-between border-b border-[#3B241C]/15 pb-6">

              <div>
                <p className="text-[9px] tracking-[0.2em] text-[#A4774D] uppercase">
                  Brew-heart Cafe
                </p>
                <h2 className="mt-2 font-serif text-3xl">
                  {checkoutOpen ? "Checkout" : "Your Shopping Bag"}
                </h2>
              </div>

              <button
                onClick={() => {
                  setCartOpen(false);
                  setCheckoutOpen(false);
                }}
                className="border border-[#3B241C]/20 px-4 py-3"
                aria-label="Close cart"
              >
                ✕
              </button>

            </div>

            {message && (
              <div className="mt-5 bg-[#EDE3D5] p-4 text-xs leading-6">
                {message}
              </div>
            )}

            {!checkoutOpen ? (
              <>
                <div className="flex-1 py-7">

                  {cartProducts.length === 0 ? (
                    <p className="py-12 text-center font-serif text-xl text-[#806B5D]">
                      Your bag is empty. Add something lovely!
                    </p>
                  ) : (
                    <div className="space-y-6">
                      {cartProducts.map((product) => (
                        <div
                          key={product.id}
                          className="flex gap-4 border-b border-[#3B241C]/10 pb-6"
                        >

                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-24 w-24 object-cover"
                          />

                          <div className="min-w-0 flex-1">

                            <h3 className="font-serif text-xl">
                              {product.name}
                            </h3>

                            <p className="mt-1 text-xs text-[#806B5D]">
                              ₹{product.price} each
                            </p>

                            <div className="mt-3 flex items-center gap-4">

                              <button
                                onClick={() => changeQuantity(product.id, -1)}
                                className="border border-[#3B241C]/20 px-3 py-1"
                              >
                                −
                              </button>

                              <span className="text-sm">
                                {cart[product.id]}
                              </span>

                              <button
                                onClick={() => changeQuantity(product.id, 1)}
                                className="border border-[#3B241C]/20 px-3 py-1"
                              >
                                +
                              </button>

                            </div>

                            <button
                              onClick={() => removeItem(product.id)}
                              className="mt-3 text-[9px] tracking-[0.15em] text-red-700 uppercase"
                            >
                              Remove item
                            </button>

                          </div>

                          <p className="text-sm font-semibold">
                            ₹{product.price * cart[product.id]}
                          </p>

                        </div>
                      ))}
                    </div>
                  )}

                </div>

                <div className="border-t border-[#3B241C]/15 pt-6">

                  <div className="mb-3 flex justify-between text-sm">
                    <span className="text-[#806B5D]">Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>

                  <div className="mb-5 flex justify-between font-semibold">
                    <span>Total</span>
                    <span>₹{subtotal}</span>
                  </div>

                  <button
                    disabled={cartCount === 0}
                    onClick={() => {
                      setCheckoutOpen(true);
                      setMessage("");
                    }}
                    className="w-full bg-[#3B241C] py-4 text-[10px] tracking-[0.2em] text-white uppercase transition hover:bg-[#76513C] disabled:opacity-40"
                  >
                    Proceed to Checkout ↗
                  </button>

                  <button
                    onClick={() => setCartOpen(false)}
                    className="mt-4 w-full py-3 text-[9px] tracking-[0.2em] text-[#76513C] uppercase"
                  >
                    Continue Shopping
                  </button>

                </div>
              </>
            ) : (
              <form onSubmit={placeOrder} className="flex-1 py-7">

                <p className="mb-7 text-sm leading-7 text-[#806B5D]">
                  Enter your details to prepare your order summary.
                </p>

                <label className="mb-2 block text-[10px] uppercase tracking-wider">
                  Full Name
                </label>

                <input
                  required
                  value={customer.name}
                  onChange={(event) =>
                    setCustomer({ ...customer, name: event.target.value })
                  }
                  placeholder="Enter your name"
                  className="mb-5 w-full border border-[#3B241C]/20 bg-transparent px-4 py-4 text-sm outline-none focus:border-[#C89B5C]"
                />

                <label className="mb-2 block text-[10px] uppercase tracking-wider">
                  Phone Number
                </label>

                <input
                  required
                  type="tel"
                  value={customer.phone}
                  onChange={(event) =>
                    setCustomer({ ...customer, phone: event.target.value })
                  }
                  placeholder="Enter your phone number"
                  className="mb-5 w-full border border-[#3B241C]/20 bg-transparent px-4 py-4 text-sm outline-none focus:border-[#C89B5C]"
                />

                <label className="mb-2 block text-[10px] uppercase tracking-wider">
                  Delivery Address
                </label>

                <textarea
                  required
                  value={customer.address}
                  onChange={(event) =>
                    setCustomer({ ...customer, address: event.target.value })
                  }
                  placeholder="Enter your address or pickup preference"
                  rows={3}
                  className="mb-6 w-full border border-[#3B241C]/20 bg-transparent px-4 py-4 text-sm outline-none focus:border-[#C89B5C]"
                />

                <div className="mb-6 flex justify-between border-y border-[#3B241C]/15 py-5 font-semibold">
                  <span>Total</span>
                  <span>₹{subtotal}</span>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#3B241C] py-4 text-[10px] tracking-[0.2em] text-white uppercase hover:bg-[#76513C]"
                >
                  Prepare Order Summary
                </button>

                <button
                  type="button"
                  onClick={() => setCheckoutOpen(false)}
                  className="mt-4 w-full py-3 text-[9px] tracking-[0.2em] uppercase"
                >
                  Back to Cart
                </button>

              </form>
            )}

          </aside>
        </div>
      )}

      {/* FLOATING CART SHORTCUT */}
      {cartCount > 0 && !cartOpen && (
        <button
          onClick={() => {
            setCartOpen(true);
            setCheckoutOpen(false);
          }}
          className="fixed bottom-5 left-5 z-50 bg-[#C89B5C] px-6 py-4 text-[10px] font-semibold tracking-[0.15em] text-[#3B241C] shadow-xl uppercase"
        >
          <span>View Cart · {cartCount} items · ₹{subtotal}</span>
        </button>
      )}

      {/* AI ASSISTANT */}
      <AIChatbot />

    </main>
  );
}

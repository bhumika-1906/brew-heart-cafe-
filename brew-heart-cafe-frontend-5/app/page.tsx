"use client";

import { useMemo, useState } from "react";

type MenuItem = {
  id: number;
  name: string;
  category: "coffee" | "mithai" | "oven";
  label: string;
  price: number;
  description: string;
};

const menuItems: MenuItem[] = [
  { id: 1, name: "Classic Cold Coffee", category: "coffee", label: "Coffee & Cold Brews", price: 180, description: "A chilled, creamy café classic for slow afternoons and sunny little breaks." },
  { id: 2, name: "Caramel Daydream Latte", category: "coffee", label: "Coffee & Cold Brews", price: 220, description: "Espresso, steamed milk and slow caramel with a quiet pinch of sea salt." },
  { id: 3, name: "Hazelnut Cappuccino", category: "coffee", label: "Coffee & Cold Brews", price: 190, description: "Toasted hazelnut, espresso and a cloud of softly textured milk." },
  { id: 4, name: "Vanilla Bean Cold Brew", category: "coffee", label: "Coffee & Cold Brews", price: 210, description: "Slow-steeped coffee with vanilla bean cream and a clean, mellow finish." },
  { id: 5, name: "Gur Caramel Latte", category: "mithai", label: "Mithai Meets Coffee", price: 230, description: "Double espresso softened with jaggery caramel and warm milk." },
  { id: 6, name: "Rose Pistachio Cold Brew", category: "mithai", label: "Mithai Meets Coffee", price: 240, description: "Cold brew finished with delicate rose cream and crushed pistachio." },
  { id: 7, name: "Filter Coffee Tiramisu", category: "mithai", label: "Mithai Meets Coffee", price: 390, description: "Classic tiramisu with the deep roasted character of South Indian filter coffee." },
  { id: 8, name: "Chocolate Truffle Slice", category: "oven", label: "From the Oven", price: 260, description: "Dark chocolate sponge, silky ganache and just enough bitterness." },
  { id: 9, name: "Cardamom Cinnamon Roll", category: "oven", label: "From the Oven", price: 170, description: "A warm cinnamon spiral with green cardamom, brown sugar and vanilla glaze." },
  { id: 10, name: "Butter Croissant", category: "oven", label: "From the Oven", price: 120, description: "Flaky, buttery and best enjoyed while the centre is still warm." },
  { id: 11, name: "Blueberry Cheesecake", category: "oven", label: "From the Oven", price: 290, description: "Creamy baked cheesecake balanced with tart blueberry compote." },
  { id: 12, name: "Sea-Salt Choco Chip Cookie", category: "oven", label: "From the Oven", price: 160, description: "Dark chocolate chunks, browned butter and a tiny scattering of sea salt." },
];

const filters = [
  { id: "all", label: "Everything" },
  { id: "coffee", label: "Coffee & Cold Brews" },
  { id: "mithai", label: "Mithai Meets Coffee" },
  { id: "oven", label: "From the Oven" },
];

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [cart, setCart] = useState<Record<number, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState("");

  const visibleItems = useMemo(
    () => activeFilter === "all" ? menuItems : menuItems.filter((item) => item.category === activeFilter),
    [activeFilter]
  );
  const cartItems = menuItems.filter((item) => (cart[item.id] || 0) > 0);
  const count = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
  const total = cartItems.reduce((sum, item) => sum + item.price * cart[item.id], 0);

  function addItem(id: number) {
    setCart((current) => ({ ...current, [id]: (current[id] || 0) + 1 }));
    const item = menuItems.find((entry) => entry.id === id);
    setToast(`${item?.name || "Item"} added to your order`);
    window.setTimeout(() => setToast(""), 2300);
  }

  function changeQuantity(id: number, amount: number) {
    setCart((current) => {
      const next = { ...current };
      const quantity = (next[id] || 0) + amount;
      if (quantity <= 0) delete next[id];
      else next[id] = quantity;
      return next;
    });
  }

  function closeCart() {
    setCartOpen(false);
  }

  return (
    <main className="bh-site">
      <a className="bh-skip" href="#main">Skip to content</a>
      <header className="bh-nav" id="top">
        <a className="bh-brand" href="#top">brew-heart<span>.</span></a>
        <nav className="bh-nav-links" aria-label="Main navigation">
          <a href="#top">Home</a><a href="#menu">The menu</a><a href="#story">Our story</a><a href="#contact">Find us</a>
        </nav>
        <button className="bh-order-button" onClick={() => setCartOpen(true)} aria-label={`Open order, ${count} items`}>
          <span>Order now</span><span className="bh-cart-count">{count}</span>
        </button>
      </header>

      <div id="main">
        <section className="bh-hero">
          <div className="bh-hero-copy">
            <p className="bh-eyebrow">A little corner of happiness · Dehradun</p>
            <h1>Good coffee.<br /><em>Soft moments.</em></h1>
            <p className="bh-tagline">Coffee, conversations and thoda sa sukoon.</p>
            <p className="bh-description">A warm cup, something fresh from the oven, and a little time that belongs only to you. Come as you are — your favourite corner is waiting.</p>
            <div className="bh-hero-actions">
              <a className="bh-button bh-button-dark" href="#menu">Explore the menu <span>↗</span></a>
              <a className="bh-button bh-button-light" href="#story">A little about us</a>
            </div>
          </div>
          <div className="bh-hero-visual" aria-label="Illustration of a freshly brewed cup of coffee">
            <div className="bh-hero-sun" /><div className="bh-arch-line" /><div className="bh-hero-table" />
            <div className="bh-steam"><i /><i /><i /></div>
            <div className="bh-hero-cup"><span>bh</span></div>
            <div className="bh-hero-caption">slow mornings, warm hearts</div>
          </div>
          <a className="bh-scroll-note" href="#menu">Scroll a little ↓</a>
        </section>

        <section className="bh-menu bh-section" id="menu">
          <div className="bh-section-head">
            <div><span className="bh-section-number">01 · Something lovely</span><h2 className="bh-section-title">A menu made<br /><em>for your mood.</em></h2></div>
            <p className="bh-section-intro">From familiar coffee favourites to little Indian-inspired twists and oven-warm treats. Take your time — good things are worth choosing slowly.</p>
          </div>
          <div className="bh-menu-controls">
            <div className="bh-tabs" role="tablist" aria-label="Menu categories">
              {filters.map((filter) => <button key={filter.id} className={activeFilter === filter.id ? "bh-tab active" : "bh-tab"} onClick={() => setActiveFilter(filter.id)} role="tab" aria-selected={activeFilter === filter.id}>{filter.label}</button>)}
            </div>
            <span className="bh-menu-count">{visibleItems.length} little favourites</span>
          </div>
          <div className="bh-menu-grid">
            {visibleItems.map((item) => (
              <article className="bh-menu-item" key={item.id}>
                <div><div className="bh-menu-category">{item.label}</div><h3>{item.name}</h3><p>{item.description}</p><button className="bh-add-button" onClick={() => addItem(item.id)}>Add to order +</button></div>
                <div className="bh-menu-price">₹{item.price}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="bh-interlude">
          <div className="bh-interlude-arch" /><div className="bh-interlude-sun" />
          <div className="bh-interlude-copy"><span className="bh-section-number">A gentle reminder</span><h2>Stay for one more<br />cup of <em>something.</em></h2><p>There is no rush here. Let the coffee cool a little, let the conversation wander, let the day be kind.</p></div>
        </section>

        <section className="bh-story bh-section" id="story">
          <blockquote>“Somewhere between a coffee shop and the feeling of finally having nowhere else to be.”</blockquote>
          <div className="bh-story-copy"><span className="bh-section-number">02 · Our little story</span><p>Brew-heart began with a simple thought: cafés do not need to be loud to be memorable.</p><p>We borrowed the warmth of Indian homes, the slowness of old European cafés, a little brass, a little terracotta, plenty of coffee and created a place where the world is allowed to move a little slower.</p><p>Come for a cold coffee. Stay for cake. Forget to check the time.</p><div className="bh-signoff">made with warmth & thoda sa sukoon.</div></div>
        </section>
      </div>

      <footer className="bh-footer" id="contact">
        <h2>meet you over<br /><em>coffee?</em></h2>
        <div className="bh-footer-grid">
          <div><span className="bh-footer-label">Brew-heart Cafe</span><p>Coffee, conversations and thoda sa sukoon.<br />Made for slow mornings and softer evenings.</p></div>
          <div><span className="bh-footer-label">A little note</span><p>Monday – Friday · 8 AM – 10 PM<br />Saturday – Sunday · 9 AM – 11 PM</p></div>
          <div><span className="bh-footer-label">Say hello</span><p>Have a question? We'd love to hear from you.</p><a href="mailto:hello@brewheartcafe.com">hello@brewheartcafe.com</a></div>
        </div>
        <div className="bh-copyright">© {new Date().getFullYear()} Brew-heart Cafe · made with heart</div>
      </footer>

      {toast && <div className="bh-toast" role="status">{toast}</div>}

      {cartOpen && <div className="bh-drawer-overlay" onClick={closeCart}>
        <aside className="bh-drawer" onClick={(event) => event.stopPropagation()} aria-label="Your order">
          <div className="bh-drawer-head"><div><span className="bh-section-number">Brew-heart Cafe</span><h2>Your little order</h2></div><button onClick={closeCart} aria-label="Close order">×</button></div>
          <div className="bh-receipt"><span>brew-heart.</span><small>your little café receipt</small></div>
          <div className="bh-cart-items">
            {cartItems.length === 0 ? <div className="bh-empty-cart"><span>☕</span><p>Your order is still daydreaming.</p><small>Add something lovely from the menu.</small></div> : cartItems.map((item) => (
              <div className="bh-cart-item" key={item.id}>
                <div><h3>{item.name}</h3><p>₹{item.price} each</p><div className="bh-quantity"><button onClick={() => changeQuantity(item.id, -1)} aria-label={`Remove one ${item.name}`}>−</button><span>{cart[item.id]}</span><button onClick={() => changeQuantity(item.id, 1)} aria-label={`Add one ${item.name}`}>+</button></div><button className="bh-remove" onClick={() => setCart((current) => { const next = { ...current }; delete next[item.id]; return next; })}>Remove</button></div>
                <strong>₹{item.price * cart[item.id]}</strong>
              </div>
            ))}
          </div>
          <div className="bh-cart-footer"><div><span>Subtotal</span><span>₹{total}</span></div><div><span>Taxes</span><span>Included</span></div><div className="bh-grand-total"><span>Total</span><span>₹{total}</span></div><button disabled={count === 0} onClick={() => { setToast("Your demo order is ready — thank you!"); setCart({}); setCartOpen(false); window.setTimeout(() => setToast(""), 2500); }}>Place demo order ↗</button><small>This is a demo checkout. No payment is collected.</small></div>
        </aside>
      </div>}
    </main>
  );
}

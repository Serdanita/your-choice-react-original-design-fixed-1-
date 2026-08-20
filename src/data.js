/* ===========================================================
   YOUR CHOICE - app.js
   Shared data layer (localStorage) used by every page:
   products, cart, orders, users, reviews, daily sold counters.
   NOTE: This is a client-side demo (school project). Data lives
   only in this browser. Real production needs a real backend.
   =========================================================== */

const YC_KEY = "yc_db_v2";

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function ycSeed() {
  return {
    products: [
      { id: "s1",  name: "T-Shirt", category: "T-Shirt", price: 7,    img: "s1.jpg",  sizes: ["S","M","L"], stock: 30 },
      { id: "s2",  name: "T-Shirt", category: "T-Shirt", price: 7,    img: "s2.jpg",  sizes: ["S","M","L"], stock: 30 },
      { id: "s3",  name: "T-Shirt", category: "T-Shirt", price: 7,    img: "s3.jpg",  sizes: ["S","M","L"], stock: 30 },
      { id: "j1",  name: "Jean",    category: "Jeans",   price: 12.5, img: "j1.jpg",  sizes: ["S","M","L"], stock: 25 },
      { id: "j2",  name: "Jeans",   category: "Jeans",   price: 12,   img: "j2.jpg",  sizes: ["S","M","L"], stock: 25 },
      { id: "j3",  name: "Jeans",   category: "Jeans",   price: 15,   img: "j3.jpg",  sizes: ["S","M","L"], stock: 25 },
      { id: "d1",  name: "Dress",   category: "Dress",   price: 10,   img: "d1.jpg",  sizes: ["S","M","L"], stock: 20 },
      { id: "s7",  name: "T-Shirt", category: "T-Shirt", price: 10,   img: "s7.jpg",  sizes: ["S","M","L"], stock: 30 },
      { id: "s8",  name: "T-Shirt", category: "T-Shirt", price: 10,   img: "s8.jpg",  sizes: ["S","M","L"], stock: 30 },
      { id: "s9",  name: "T-Shirt", category: "T-Shirt", price: 10,   img: "s9.jpg",  sizes: ["S","M","L"], stock: 30 },
      { id: "s10", name: "T-Shirt", category: "T-Shirt", price: 10,   img: "s10.jpg", sizes: ["S","M","L"], stock: 30 },
      { id: "s4",  name: "Dress",   category: "Dress",   price: 12.5, img: "s4.jpg",  sizes: ["S","M","L"], stock: 20 },
      { id: "s5",  name: "Dress",   category: "Dress",   price: 7,    img: "s5.jpg",  sizes: ["S","M","L"], stock: 20 },
      { id: "d6",  name: "Dress",   category: "Dress",   price: 12.5, img: "d6.jpg",  sizes: ["S","M","L"], stock: 20 },
      { id: "d7",  name: "Dress",   category: "Dress",   price: 13,   img: "d7.jpg",  sizes: ["S","M","L"], stock: 20 },
      { id: "d8",  name: "Dress",   category: "Dress",   price: 16,   img: "d8.jpg",  sizes: ["S","M","L"], stock: 20 },
      { id: "st1", name: "Set",     category: "Set",     price: 10,   img: "st1.jpg", sizes: ["S","M","L"], stock: 15 },
      { id: "st2", name: "Set",     category: "Set",     price: 12.5, img: "st2.jpg", sizes: ["S","M"],     stock: 15 },
      { id: "st3", name: "Set",     category: "Set",     price: 14.5, img: "st3.jpg", sizes: ["S","M"],     stock: 15 },
      { id: "st4", name: "Set",     category: "Set",     price: 10,   img: "st4.jpg", sizes: ["S","M","L"], stock: 15 },
      { id: "st5", name: "Set",     category: "Set",     price: 10,   img: "st5.jpg", sizes: ["S","M","L"], stock: 15 },
      { id: "st10",name: "Set",     category: "Set",     price: 12.5, img: "st10.jpg",sizes: ["S","M"],     stock: 15 },
      { id: "st11",name: "Set",     category: "Set",     price: 14.5, img: "st11.jpg",sizes: ["S","M"],     stock: 15 }
    ],
    cart: [],       // {productId, name, price, img, size, qty}
    orders: [],     // {id, user, date, items:[...], total, status: "Completed"}
    users: [        // demo admin account, password stored plain for demo only
      { username: "admin", email: "admin@yourchoice.com", password: "admin123", role: "admin" }
    ],
    reviews: [],    // {productId, user, rating, date} -- rating only, no comment
    soldByDate: {}, // { "YYYY-MM-DD": { productId: qty } }
    session: null   // username of logged in user, or null
  };
}

function ycLoad() {
  let db;
  try {
    db = JSON.parse(localStorage.getItem(YC_KEY));
  } catch (e) {
    db = null;
  }
  if (!db) {
    db = ycSeed();
    ycSave(db);
  }
  return db;
}

function ycSave(db) {
  localStorage.setItem(YC_KEY, JSON.stringify(db));
}

/* ---------- Auth ---------- */
function ycCurrentUser() {
  const db = ycLoad();
  if (!db.session) return null;
  return db.users.find(u => u.username === db.session) || null;
}

function ycIsAdmin() {
  const u = ycCurrentUser();
  return !!u && u.role === "admin";
}

function ycSignup(username, email, password) {
  const db = ycLoad();
  username = username.trim();
  if (!username || !email || !password) return { ok: false, msg: "Please fill in all fields." };
  if (db.users.some(u => u.username.toLowerCase() === username.toLowerCase())) {
    return { ok: false, msg: "This username is already taken." };
  }
  db.users.push({ username, email, password, role: "customer" });
  db.session = username;
  ycSave(db);
  return { ok: true };
}

function ycLogin(username, password) {
  const db = ycLoad();
  const user = db.users.find(u => u.username.toLowerCase() === username.trim().toLowerCase() && u.password === password);
  if (!user) return { ok: false, msg: "Incorrect username or password." };
  db.session = user.username;
  ycSave(db);
  return { ok: true, role: user.role };
}

function ycLogout() {
  const db = ycLoad();
  db.session = null;
  ycSave(db);
}

function ycDeleteAccount() {
  const db = ycLoad();
  if (!db.session) return;
  db.users = db.users.filter(u => u.username !== db.session);
  db.session = null;
  ycSave(db);
}

/* Admin edits their own profile: username and/or password */
function ycUpdateProfile(newUsername, newPassword) {
  const db = ycLoad();
  const user = db.users.find(u => u.username === db.session);
  if (!user) return { ok: false, msg: "You are not logged in." };

  newUsername = (newUsername || "").trim();
  if (newUsername && newUsername !== user.username) {
    const taken = db.users.some(u => u.username.toLowerCase() === newUsername.toLowerCase() && u !== user);
    if (taken) return { ok: false, msg: "That username is already taken." };
    user.username = newUsername;
    db.session = newUsername;
  }
  if (newPassword && newPassword.trim()) {
    user.password = newPassword.trim();
  }
  ycSave(db);
  return { ok: true };
}

/* ---------- Cart ---------- */
function ycAddToCart(product, size, qty) {
  const db = ycLoad();
  const existing = db.cart.find(c => c.productId === product.id && c.size === size);
  if (existing) {
    existing.qty += qty;
  } else {
    db.cart.push({ productId: product.id, name: product.name, price: product.price, img: product.img, size, qty });
  }
  ycSave(db);
}

function ycRemoveFromCart(index) {
  const db = ycLoad();
  db.cart.splice(index, 1);
  ycSave(db);
}

function ycCartCount() {
  const db = ycLoad();
  return db.cart.reduce((n, c) => n + c.qty, 0);
}

function ycCartTotal(db) {
  return db.cart.reduce((sum, c) => sum + c.price * c.qty, 0);
}

/* ---------- Checkout / Orders ---------- */
function ycCheckout() {
  const db = ycLoad();
  if (!db.session) return { ok: false, msg: "Please log in before checking out." };
  if (ycIsAdmin()) return { ok: false, msg: "Admin accounts cannot place orders." };
  if (db.cart.length === 0) return { ok: false, msg: "Your cart is empty." };

  // check stock
  for (const item of db.cart) {
    const p = db.products.find(p => p.id === item.productId);
    if (!p || p.stock < item.qty) {
      return { ok: false, msg: `"${item.name}" doesn't have enough stock left.` };
    }
  }

  const order = {
    id: "ORD" + Date.now(),
    user: db.session,
    date: new Date().toISOString(),
    items: db.cart.map(c => ({ ...c })),
    total: ycCartTotal(db),
    status: "Completed" // payment is final; orders cannot be cancelled once paid
  };

  // decrement stock + track sold-today
  const day = todayStr();
  if (!db.soldByDate[day]) db.soldByDate[day] = {};
  for (const item of db.cart) {
    const p = db.products.find(p => p.id === item.productId);
    if (p) p.stock -= item.qty;
    db.soldByDate[day][item.productId] = (db.soldByDate[day][item.productId] || 0) + item.qty;
  }

  db.orders.unshift(order);
  db.cart = [];
  ycSave(db);
  return { ok: true, order };
}

function ycCancelCartItem(index) {
  // Only removes an item from the cart BEFORE checkout. Once an order is
  // paid, it is final -- there is no order cancellation in this store.
  ycRemoveFromCart(index);
}

/* ---------- Reviews (star rating only, no comment box) ---------- */
function ycAddReview(productId, rating) {
  const db = ycLoad();
  if (!db.session) return { ok: false, msg: "Please log in before rating a product." };
  const existing = db.reviews.find(r => r.productId === productId && r.user === db.session);
  if (existing) {
    existing.rating = Number(rating);
    existing.date = new Date().toISOString();
  } else {
    db.reviews.unshift({
      productId,
      user: db.session,
      rating: Number(rating),
      date: new Date().toISOString()
    });
  }
  ycSave(db);
  return { ok: true };
}

function ycReviewsFor(productId) {
  const db = ycLoad();
  return db.reviews.filter(r => r.productId === productId);
}

function ycMyRatingFor(productId) {
  const db = ycLoad();
  if (!db.session) return 0;
  const r = db.reviews.find(r => r.productId === productId && r.user === db.session);
  return r ? r.rating : 0;
}

function ycRatingStats(productId) {
  const reviews = ycReviewsFor(productId);
  if (reviews.length === 0) return { avg: 0, count: 0 };
  const sum = reviews.reduce((s, r) => s + r.rating, 0);
  return { avg: sum / reviews.length, count: reviews.length };
}

/* ---------- Admin helpers ---------- */
function ycAddProduct(product) {
  const db = ycLoad();
  db.products.push(product);
  ycSave(db);
}

function ycDeleteProduct(id) {
  const db = ycLoad();
  db.products = db.products.filter(p => p.id !== id);
  ycSave(db);
}

function ycUpdateStock(id, newStock) {
  const db = ycLoad();
  const p = db.products.find(p => p.id === id);
  if (p) p.stock = Math.max(0, Number(newStock));
  ycSave(db);
}

function ycUpdateSizes(id, sizesArray) {
  const db = ycLoad();
  const p = db.products.find(p => p.id === id);
  if (p) p.sizes = sizesArray.length ? sizesArray : ["Free"];
  ycSave(db);
}

function ycDeleteUser(username) {
  const db = ycLoad();
  db.users = db.users.filter(u => u.username !== username);
  ycSave(db);
}

function ycSoldToday() {
  const db = ycLoad();
  const counts = db.soldByDate[todayStr()] || {};
  let total = 0;
  Object.values(counts).forEach(v => total += v);
  return { counts, total };
}



export {
  todayStr,
  ycSeed,
  ycLoad,
  ycSave,
  ycCurrentUser,
  ycIsAdmin,
  ycSignup,
  ycLogin,
  ycLogout,
  ycDeleteAccount,
  ycUpdateProfile,
  ycAddToCart,
  ycRemoveFromCart,
  ycCartCount,
  ycCartTotal,
  ycCheckout,
  ycCancelCartItem,
  ycAddReview,
  ycReviewsFor,
  ycMyRatingFor,
  ycRatingStats,
  ycAddProduct,
  ycDeleteProduct,
  ycUpdateStock,
  ycUpdateSizes,
  ycDeleteUser,
  ycSoldToday
};

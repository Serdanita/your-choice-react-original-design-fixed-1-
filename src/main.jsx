import React, {useEffect, useMemo, useState} from "react";
import { createRoot } from "react-dom/client";
import {BrowserRouter, Routes, Route, Link, useLocation, useNavigate} from "react-router-dom";
import * as dbApi from "./data";

const A = "/assets/";

function Store({children}) {
  const [tick, setTick] = useState(0);
  const refresh = () => setTick(v => v + 1);
  return <StoreContext.Provider value={{tick, refresh}}>{children}</StoreContext.Provider>;
}
const StoreContext = React.createContext({tick:0, refresh:()=>{}});

function PageStyles({file, bodyClass="home"}) {
  useEffect(() => {
    const href = `/css/${file}`;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    link.dataset.ycPageStyle = "true";
    document.head.appendChild(link);
    const oldClass = document.body.className;
    document.body.className = bodyClass;
    return () => {
      link.remove();
      document.body.className = oldClass;
    };
  }, [file, bodyClass]);
  return null;
}

function Header() {
  const [navOpen, setNavOpen] = useState(false);
  const location = useLocation();
  const user = dbApi.ycCurrentUser();
  const count = dbApi.ycCartCount();
  const accountTo = user ? (user.role === "admin" ? "/admin" : "/cart") : "/login";
  useEffect(()=>setNavOpen(false), [location.pathname]);
  return (
    <header>
      <nav aria-label="navbar">
        <div className="nav-inner">
          <div className="logo"><Link to="/">YOUR CHOICE</Link></div>
          <input id="nav-toggle" className="toggle" type="checkbox" checked={navOpen} onChange={e=>setNavOpen(e.target.checked)} aria-controls="primary-menu" aria-expanded={navOpen} />
          <label htmlFor="nav-toggle" className="toggle-label" aria-label="Toggle navigation">☰ </label>
          <ul className="menu" id="primary-menu">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/product">Product</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/cart" className="cart-icon" aria-label="Shopping cart">🛒<span className="cart-badge">{count}</span></Link></li>
            <li><Link to={accountTo} id="navAccount" className="account-link">👤 {user ? user.username : "Login"}</Link></li>
          </ul>
        </div>
      </nav>
    </header>
  );
}

function Footer() {
  return <footer>
    <div className="footer-top">
      <div className="footer-col footer-brand">
        <h3 className="footer-logo">YOUR CHOICE</h3>
        <p>Your Style. Your Confidence. Fashion that lets you tell your own story.</p>
        <div className="footer-social">
          <a href="https://www.facebook.com/share/1HVFJXrmvy/?mibextid=wwXIfr" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12z"/></svg></a>
          <a href="https://www.instagram.com/moly_yata?igsh=MWNicHFid29zc3E4Zw%3D%3D&utm_source=qr" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2c2.7 0 3.1 0 4.1.1 1 .1 1.7.2 2.3.5.6.2 1.1.6 1.6 1.1.5.5.8.9 1.1 1.6.2.6.4 1.3.5 2.3.1 1 .1 1.4.1 4.1s0 3.1-.1 4.1c-.1 1-.2 1.7-.5 2.3a4.6 4.6 0 0 1-1.1 1.6 4.6 4.6 0 0 1-1.6 1.1c-.6.2-1.3.4-2.3.5-1 .1-1.4.1-4.1.1s-3.1 0-4.1-.1c-1-.1-1.7-.2-2.3-.5a4.6 4.6 0 0 1-1.6-1.1 4.6 4.6 0 0 1-1.1-1.6c-.2-.6-.4-1.3-.5-2.3C2 15.1 2 14.7 2 12s0-3.1.1-4.1c.1-1 .2-1.7.5-2.3.2-.6.6-1.1 1.1-1.6.5-.5.9-.8 1.6-1.1.6-.2 1.3-.4 2.3-.5C8.9 2 9.3 2 12 2zm0 1.8c-2.6 0-2.9 0-4 .1-.8.1-1.3.2-1.6.3-.4.2-.7.3-1 .6-.3.3-.5.6-.6 1-.1.3-.3.8-.3 1.6-.1 1-.1 1.4-.1 4s0 2.9.1 4c.1.8.2 1.3.3 1.6.2.4.3.7.6 1 .3.3.6.5 1 .6.3.1.8.3 1.6.3 1 .1 1.4.1 4 .1s2.9 0 4-.1c.8-.1 1.3-.2 1.6-.3.4-.2.7-.3 1-.6.3-.3.5-.6.6-1 .1-.3.3-.8.3-1.6.1-1 .1-1.4.1-4s0-2.9-.1-4c-.1-.8-.2-1.3-.3-1.6a2.6 2.6 0 0 0-.6-1 2.6 2.6 0 0 0-1-.6c-.3-.1-.8-.3-1.6-.3-1-.1-1.4-.1-4-.1zm0 3a5.2 5.2 0 1 1 0 10.4A5.2 5.2 0 0 1 12 6.8zm0 1.8a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8zm5.4-2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z"/></svg></a>
          <a href="https://t.me/Vanny_Laa" target="_blank" rel="noopener" aria-label="Telegram"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M21.9 4.5 18.6 20c-.2 1-.9 1.2-1.7.8l-4.7-3.5-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.6 13 1.8 11.5c-1-.3-1-1 .2-1.5L20.6 3c.8-.3 1.6.2 1.3 1.5z"/></svg></a>
        </div>
      </div>
      <div className="footer-col">
        <h4>Quick Links</h4>
        <ul><li><Link to="/">Home</Link></li><li><Link to="/about">About</Link></li><li><Link to="/product">Product</Link></li><li><Link to="/contact">Contact</Link></li></ul>
      </div>
      <div className="footer-col">
        <h4>My Account</h4>
        <ul><li><Link to="/cart">My Cart</Link></li><li><Link to="/login">Login</Link></li><li><Link to="/signup">Sign Up</Link></li></ul>
      </div>
      <div className="footer-col">
        <h4>Contact Us</h4>
        <ul className="footer-contact-list"><li>060 607 776</li><li>yourchoice@gmail.com</li><li>Phnom Penh, Cambodia</li></ul>
      </div>
    </div>
    <div className="footer-bottom"><p>© 2026 Your Choice — All rights reserved. | Developer: CHHAN CHANSERDANITA</p></div>
  </footer>;
}

function Layout({children}) {
  const location = useLocation();
  useEffect(()=>{ window.scrollTo({top:0, behavior:"instant"}); }, [location.pathname]);
  return <div className="app-shell">{children}</div>;
}

function ProductCard({product}) {
  const {refresh} = React.useContext(StoreContext);
  const [size, setSize] = useState(product.sizes[0] || "Free");
  const [added, setAdded] = useState(false);
  const isAdmin = dbApi.ycIsAdmin();
  const order = () => {
    const fresh = dbApi.ycLoad().products.find(p=>p.id===product.id);
    if (!fresh || fresh.stock <= 0) { alert("Sorry, this item is out of stock!"); return; }
    dbApi.ycAddToCart(fresh, size, 1);
    refresh();
    setAdded(true);
    setTimeout(()=>setAdded(false), 700);
  };
  return <div className="card">
    <h3>{product.name}</h3>
    <img src={product.img.startsWith("data:") ? product.img : A+product.img} alt={product.name}/>
    {!isAdmin && <p>Size: <select className="size-select" value={size} onChange={e=>setSize(e.target.value)}>{product.sizes.map(s=><option key={s}>{s}</option>)}</select></p>}
    <p className="stock-label">{product.stock > 0 ? `In stock: ${product.stock}` : "Out of stock"}</p>
    <p>Price ${Number(product.price).toFixed(2)}{" "}
      {isAdmin
        ? <button className="order-btn" disabled title="Admin accounts cannot place orders">Admin View Only</button>
        : <button className="order-btn" disabled={product.stock<=0 || added} onClick={order}>{added ? "Added ✓" : "Order"}</button>}
    </p>
  </div>;
}

function ProductGrid({filter="all", count}) {
  const {tick} = React.useContext(StoreContext);
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const db = dbApi.ycLoad();
  let products = db.products;
  if (filter==="style") products=products.filter(p=>p.category==="Set");
  if (filter==="cloth") products=products.filter(p=>p.category!=="Set");
  if (count) products=products.slice(0,count);
  const shown=products.filter(p=>p.name.toLowerCase().includes(search.toLowerCase()));
  return <div>
    {filter !== "featured" && <div className="buttons">
      <button onClick={()=>setSearchOpen(v=>!v)}>Search</button>
      <button type="button" onClick={()=>navigate("/cloth")}>Cloth</button>
      <button type="button" onClick={()=>navigate("/style")}>Style</button>
    </div>}
    {filter !== "featured" && searchOpen && <div className="search-bar"><input autoFocus value={search.trim()===""?"":search} onChange={e=>setSearch(e.target.value)} placeholder="Search T-Shirt, Dress, Jeans, Set..."/>{shown.length===0 && <span className="search-no-result">No items found.</span>}</div>}
    <div className="cards">{shown.length ? shown.map(p=><ProductCard key={p.id} product={p}/>) : <p className="empty">No products yet.</p>}</div>
  </div>;
}

function Home() {
  return <><PageStyles file="index.css"/><Header/><main className="home-page">
    <section id="home">
      <h1>Welcome to Our Website</h1><p>Your Style. Your Confidence.</p><button onClick={()=>location.href="/product"}>Start</button>
    </section>
    <section className="preview-section reveal revealed" id="about-preview">
      <div className="preview-inner about-preview-inner">
        <div className="preview-text"><span className="eyebrow">Who We Are</span><h2>About Your Choice</h2><p>Your Choice is a small fashion brand built around one idea: everyone deserves clothes that feel like them. We handpick every piece so you can dress with confidence, not just follow a trend.</p><Link className="btn-outline" to="/about">Learn More About Us →</Link></div>
        <div className="preview-image"><img alt="Your Choice" src={A+"cutecat.jpg"}/></div>
      </div>
    </section>
    <section className="preview-section alt-bg reveal revealed" id="products-preview">
      <span className="eyebrow">Shop The Look</span><h2>Featured Products</h2><p className="preview-sub">A quick peek at some of our favorite pieces this season.</p>
      <ProductGrid filter="featured" count={4}/><Link className="btn-fill" to="/product">View All Products →</Link>
    </section>
    <section className="preview-section reveal revealed" id="contact-preview">
      <span className="eyebrow">Say Hello</span><h2>Get In Touch</h2><p className="preview-sub">Questions about an order, sizing, or just want to chat? We're one message away.</p>
      <div className="contact-preview-grid"><div className="contact-preview-item">📞<span>060 607 776</span></div><div className="contact-preview-item">📧<span>yourchoice@gmail.com</span></div><div className="contact-preview-item">📍<span>Phnom Penh, Cambodia</span></div></div>
      <Link className="btn-fill" to="/contact">Contact Us →</Link>
    </section>
  </main><Footer/></>;
}

function About() {
  return <><PageStyles file="about.css"/><Header/><section className="about-layout" id="about">
    <div className="about-text"><h1>About Your Choice</h1><h2>Your Style, Your Choice.</h2>
      <p>Welcome to Your Choice, where fashion is all about expressing who you are.</p>
      <p>We created Your Choice because we understand that many people struggle to find clothing that makes them feel confident, unique, and truly themselves. Some people wear the same style every day because they're afraid that trying something new might not suit them or won't look good.</p>
      <p>At Your Choice, we believe that fashion has no limits. Everyone deserves the freedom to explore different styles, discover new trends, and wear what makes them happy.</p>
      <p>Whether you're looking for a casual everyday outfit, a modern fashion trend, or something completely different from your usual look, we're here to help you find the style that fits your personality. Our goal is simple: to inspire confidence, encourage self-expression, and make fashion an exciting journey where every choice belongs to you.</p>
      <p>Because at the end of the day...</p><p>It's not about following fashion. It's about making your own choice.</p><h2>Your Style. Your Confidence. Your Choice.</h2>
    </div>
  </section>
  <section className="how-to-use-section" id="how-to-use"><div className="how-to-use-header"><h2>How to Use Our Services</h2><p className="sub-text">Follow simple steps to get your best style!</p><Link className="btn-shop" to="/product">Explore Shop</Link></div>
    <div className="how-to-use-container"><div className="how-to-use-content"><div className="how-to-use-image"><img alt="Cute Cat" className="floating-cat" src={A+"cutecat.jpg"}/></div><div className="how-to-use-text"><p>Welcome to Your Choice! Here's how you can make the most of our platform:</p><p>(^з^)-☆ Explore our wide range of fashion items.</p><p>(^з^)-☆ Filter by size, and price to find what you like.</p><p>(^з^)-☆ Read reviews from other customers to make informed decisions.</p><p>(^з^)-☆ Shop with confidence knowing we offer a hassle-free return policy.</p></div></div></div>
  </section><Footer/></>;
}

function ProductPage({filter="all"}) { return <><PageStyles file="product.css"/><Header/><section id="product"><ProductGrid filter={filter}/></section><Footer/></>; }

function Cart() {
  const {refresh} = React.useContext(StoreContext);
  const [history, setHistory]=useState(false);
  const [selected, setSelected]=useState(null);
  const [msg,setMsg]=useState("");
  const db=dbApi.ycLoad();
  const user=dbApi.ycCurrentUser();
  const cart=db.cart;
  const myOrders=user ? db.orders.filter(o=>o.user===user.username) : [];
  const purchased=useMemo(()=>{
    const ids=new Set(); const list=[];
    myOrders.forEach(o=>o.items.forEach(i=>{if(!ids.has(i.productId)){ids.add(i.productId); const p=db.products.find(p=>p.id===i.productId); if(p) list.push(p);}}));
    return list;
  },[db, user?.username, myOrders.length]);

  const checkout=()=>{
    const r=dbApi.ycCheckout();
    setMsg(r.ok ? `✅ Payment successful! Order ${r.order.id} placed.` : `⚠ ${r.msg}`);
    refresh();
  };
  const rate=(productId,rating)=>{
    const r=dbApi.ycAddReview(productId,rating);
    setMsg(r.ok ? "✅ Thanks for rating this product!" : `⚠ ${r.msg}`);
    refresh();
  };
  return <><PageStyles file="cart.css"/><Header/><section id="cart-page"><h1>My Cart</h1>
    <p className="whoami">{user ? <>Logged in as <strong>{user.username}</strong> · <button className="text-btn" onClick={()=>{dbApi.ycLogout();refresh();}}>Logout</button> · <button className="text-btn danger" onClick={()=>{if(confirm("Delete your account permanently? This cannot be undone.")){dbApi.ycDeleteAccount();refresh();}}}>Delete account</button></> : <>You are browsing as guest. <Link to="/login">Login</Link> or <Link to="/signup">Sign up</Link> to checkout and rate products.</>}</p>
    <div className="panel"><h2>Cart Items</h2><div className="cart-list">{cart.length===0?<p className="empty">Your cart is empty. <Link to="/product">Go shopping →</Link></p>:cart.map((item,idx)=><div className="cart-row" key={`${item.productId}-${item.size}-${idx}`}><img src={item.img.startsWith("data:")?item.img:A+item.img} alt={item.name}/><div className="cart-row-info"><strong>{item.name}</strong><span>Size: {item.size}</span><span>Qty: {item.qty}</span></div><div className="cart-row-price">${(item.price*item.qty).toFixed(2)}</div><button className="remove-btn" onClick={()=>{dbApi.ycRemoveFromCart(idx);refresh();}}>Remove</button></div>)}</div>
      <div className="cart-total-row"><span>Total:</span><span>${dbApi.ycCartTotal(db).toFixed(2)}</span></div><button className="pay-btn" onClick={checkout}>💳 Pay Now / Checkout</button><p className="msg">{msg}</p><p className="checkout-note">Note: once an order is paid, it is final and cannot be cancelled.</p>
    </div>
    <div className="panel"><div className="panel-header-row"><h2>My Orders</h2><button className="history-toggle-btn" onClick={()=>setHistory(v=>!v)}>{history?"Hide Order History ▴":"View Order History ▾"}</button></div>{history&&<div className="orders-list">{myOrders.length===0?<p className="empty">No orders yet.</p>:myOrders.map(o=><div className="order-card status-completed" key={o.id}><div className="order-top"><span className="order-id">{o.id}</span><span className="order-status">COMPLETED</span></div><p className="order-items">{o.items.map(i=>`${i.name} (${i.size}) x${i.qty}`).join(", ")}</p><p className="order-date">{new Date(o.date).toLocaleString()}</p><div className="order-bottom"><span className="order-total">${o.total.toFixed(2)}</span></div></div>)}</div>}</div>
    <div className="panel"><h2>⭐ Rate Products</h2><p className="review-hint">Click on a product image below to rate it.</p>
      {!user?<p className="empty">Please <Link to="/login">login</Link> and purchase a product before rating it.</p>:purchased.length===0?<p className="empty">You haven't purchased anything yet. <Link to="/product">Shop now →</Link></p>:
      <div className="review-picker">{purchased.map(p=>{const s=dbApi.ycRatingStats(p.id);return <button className={`review-thumb ${selected===p.id?"selected":""}`} key={p.id} onClick={()=>setSelected(p.id)}><img src={p.img.startsWith("data:")?p.img:A+p.img} alt={p.name}/><span className="review-thumb-name">{p.name}</span><span className="review-thumb-stars">{s.count?`★ ${s.avg.toFixed(1)} (${s.count})`:"No ratings yet"}</span></button>})}</div>}
      {selected && <div className="review-form"><p className="review-selected-name"><img src={(()=>{const p=db.products.find(x=>x.id===selected); return p? (p.img.startsWith("data:")?p.img:A+p.img):""})()} alt="selected"/> Rating: <strong>{db.products.find(p=>p.id===selected)?.name}</strong></p><div className="star-picker">{[1,2,3,4,5].map(n=><span key={n} className={`star ${dbApi.ycMyRatingFor(selected)>=n?"filled":""}`} onClick={()=>rate(selected,n)}>★</span>)}</div><p className="msg">{msg}</p><p className="rating-summary">{(()=>{const s=dbApi.ycRatingStats(selected);return s.count?`Average rating: ★ ${s.avg.toFixed(1)} from ${s.count} rating${s.count===1?"":"s"}`:"No ratings yet — be the first!";})()}</p></div>}
    </div>
  </section><Footer/></>;
}

function AuthShell({children,title}) { return <><PageStyles file="auth.css" bodyClass=""/><header><nav><div className="nav-inner"><div className="logo"><Link to="/">YOUR CHOICE</Link></div></div></nav></header><div className="auth-wrap"><h1>{title}</h1>{children}</div></>; }

function Login() {
  const nav=useNavigate(); const [msg,setMsg]=useState(""); const [form,setForm]=useState({username:"",password:""});
  const submit=e=>{e.preventDefault();const r=dbApi.ycLogin(form.username,form.password);if(r.ok) nav(r.role==="admin"?"/admin":"/product");else setMsg(r.msg);};
  return <AuthShell title="Login"><form onSubmit={submit}><label>Username</label><input required value={form.username} onChange={e=>setForm({...form,username:e.target.value})}/><label>Password</label><input required type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/><button type="submit">Login</button></form><p className="auth-msg">{msg}</p><p className="auth-switch">Don't have an account? <Link to="/signup">Sign up</Link></p></AuthShell>;
}

function Signup() {
  const nav=useNavigate(); const [msg,setMsg]=useState(""); const [form,setForm]=useState({username:"",email:"",password:"",confirm:""});
  const submit=e=>{e.preventDefault();if(form.password!==form.confirm){setMsg("Passwords do not match.");return;}const r=dbApi.ycSignup(form.username,form.email,form.password);if(r.ok) nav("/product");else setMsg(r.msg);};
  return <AuthShell title="Create Account"><form onSubmit={submit}><label>Username</label><input required value={form.username} onChange={e=>setForm({...form,username:e.target.value})}/><label>Email</label><input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/><label>Password</label><input required minLength="4" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/><label>Confirm Password</label><input required minLength="4" type="password" value={form.confirm} onChange={e=>setForm({...form,confirm:e.target.value})}/><button type="submit">Sign Up</button></form><p className="auth-msg">{msg}</p><p className="auth-switch">Already have an account? <Link to="/login">Login</Link></p></AuthShell>;
}

function Contact() {
  const [sent,setSent]=useState(false);
  return <><PageStyles file="contact.css"/><Header/><section id="contact"><div className="contact-hero"><h1>Get In Touch</h1><p>We'd love to hear from you — questions, feedback, or just say hi 👋</p></div><div className="contact-layout"><div className="contact-info"><div className="info-item"><span className="info-icon">📞</span><div><strong>Phone</strong><span>060 607 776</span></div></div><div className="info-item"><span className="info-icon">📧</span><div><strong>Email</strong><span>yourchoice@gmail.com</span></div></div><div className="info-item"><span className="info-icon">📍</span><div><strong>Location</strong><span>Phnom Penh, Cambodia</span></div></div><div className="info-item"><span className="info-icon">🕒</span><div><strong>Hours</strong><span>Mon – Sat, 9AM – 6PM</span></div></div><div className="social-row"><a className="social-btn fb" href="https://www.facebook.com/share/1HVFJXrmvy/?mibextid=wwXIfr" target="_blank" rel="noopener">Facebook</a><a className="social-btn ig" href="https://www.instagram.com/moly_yata?igsh=MWNicHFid29zc3E4Zw%3D%3D&utm_source=qr" target="_blank" rel="noopener">Instagram</a><a className="social-btn tg" href="https://t.me/Vanny_Laa" target="_blank" rel="noopener">Telegram</a></div></div>
  <form className="contact-form-card" onSubmit={e=>{e.preventDefault();setSent(true);}}><h2>Send a Message</h2><label>Your Full Name</label><input required placeholder="Enter name"/><label>Your Email</label><input required type="email" placeholder="Enter email"/><label>Your Message</label><textarea required placeholder="Type your message..."></textarea><button type="submit">Send Message</button>{sent&&<p className="msg">Message prepared successfully.</p>}</form></div></section><Footer/></>;
}

function AdminHeader({user}) {
  const navigate = useNavigate();
  const logout = () => { dbApi.ycLogout(); navigate('/login'); };
  return <header className="admin-header">
    <nav aria-label="navbar">
      <div className="nav-inner">
        <div className="logo"><Link to="/">YOUR CHOICE — Admin</Link></div>
        <div className="nav-actions">
          <span>👤 {user?.username || ''}</span>
          <button type="button" id="adminLogout" className="account-link" onClick={logout}>Logout</button>
        </div>
      </div>
    </nav>
  </header>;
}

function Admin() {
  const {refresh}=React.useContext(StoreContext); const user=dbApi.ycCurrentUser(); const [msg,setMsg]=useState(""); const [fileData,setFileData]=useState(null);
  const [profile,setProfile]=useState({username:user?.username || "",password:""});
  const [product,setProduct]=useState({id:"",name:"",category:"",price:"",stock:"",sizes:["S","M","L"]});
  if(!user || user.role!=="admin") return <><AdminHeader user={user}/><div className="guard-msg"><p>🔒 You must be logged in as an admin to view this page.</p><Link to="/login">Go to Login</Link></div></>;
  const db=dbApi.ycLoad(); const sold=dbApi.ycSoldToday();
  const saveProfile=e=>{e.preventDefault();const r=dbApi.ycUpdateProfile(profile.username,profile.password);setMsg(r.ok?"✅ Profile updated.":`⚠ ${r.msg}`);if(r.ok){setProfile(p=>({...p,password:""}));refresh();}};
  const addProduct=e=>{e.preventDefault();if(db.products.some(p=>p.id===product.id)){setMsg("Product ID already exists.");return;}if(!fileData){setMsg("Please choose an image from your device.");return;}dbApi.ycAddProduct({...product,price:Number(product.price),stock:Number(product.stock),img:fileData});setFileData(null);setProduct({id:"",name:"",category:"",price:"",stock:"",sizes:["S","M","L"]});setMsg("✅ Product added.");refresh();};
  const readFile=e=>{const f=e.target.files[0];if(!f){setFileData(null);return;}const r=new FileReader();r.onload=()=>setFileData(r.result);r.readAsDataURL(f);};
  return <><PageStyles file="admin.css" bodyClass=""/><AdminHeader user={user}/><main className="admin-main"><div className="admin-top"><h1>Admin Dashboard</h1><span>👤 {user.username} · <button className="text-btn" onClick={()=>{dbApi.ycLogout();location.href="/login";}}>Logout</button></span></div>
    <div className="stats-grid"><div className="stat-card"><span className="stat-num">{db.products.length}</span><span className="stat-label">Products</span></div><div className="stat-card"><span className="stat-num">{db.products.reduce((s,p)=>s+p.stock,0)}</span><span className="stat-label">Total Stock</span></div><div className="stat-card"><span className="stat-num">{sold.total}</span><span className="stat-label">Sold Today</span></div><div className="stat-card"><span className="stat-num">{db.users.length}</span><span className="stat-label">Registered Users</span></div></div>
    <div className="panel"><h2>🔑 My Profile</h2><form className="profile-form" onSubmit={saveProfile}><div><label>Username</label><input required value={profile.username} onChange={e=>setProfile({...profile,username:e.target.value})}/></div><div><label>New Password <span className="field-hint">(leave blank to keep current)</span></label><input type="password" minLength="4" value={profile.password} onChange={e=>setProfile({...profile,password:e.target.value})}/></div><button>Save Changes</button></form><p className="msg">{msg}</p></div>
    <div className="panel"><h2>➕ Add New Product</h2><form className="product-form" onSubmit={addProduct}><div><label>Product ID (unique)</label><input required value={product.id} onChange={e=>setProduct({...product,id:e.target.value})}/></div><div><label>Name</label><input required value={product.name} onChange={e=>setProduct({...product,name:e.target.value})}/></div><div><label>Category</label><input required value={product.category} onChange={e=>setProduct({...product,category:e.target.value})}/></div><div><label>Price ($)</label><input required type="number" min="0" step="0.01" value={product.price} onChange={e=>setProduct({...product,price:e.target.value})}/></div><div><label>Product Image</label><input required type="file" accept="image/*" onChange={readFile}/></div><div><label>Stock</label><input required type="number" min="0" value={product.stock} onChange={e=>setProduct({...product,stock:e.target.value})}/></div><div className="sizes-field"><label>Available Sizes</label><div className="sizes-checkboxes">{["S","M","L","XL","XXL","Free"].map(s=><label key={s}><input type="checkbox" checked={product.sizes.includes(s)} onChange={e=>setProduct(p=>({...p,sizes:e.target.checked?[...p.sizes,s]:p.sizes.filter(x=>x!==s)}))}/>{s==="Free"?"Free Size":s}</label>)}</div></div>{fileData&&<div className="img-preview-wrap"><img src={fileData} alt="preview"/></div>}<button>Add Product</button></form></div>
    <div className="panel"><h2>📦 Products & Stock</h2><div className="table-wrap"><table><thead><tr><th>Image</th><th>ID</th><th>Name</th><th>Category</th><th>Price</th><th>Sizes</th><th>Stock</th><th>Sold Today</th><th>Rating</th><th></th></tr></thead><tbody>{db.products.map(p=>{const s=dbApi.ycRatingStats(p.id);return <tr key={p.id}><td><img src={p.img.startsWith("data:")?p.img:A+p.img} className="thumb" alt={p.name}/></td><td>{p.id}</td><td>{p.name}</td><td>{p.category}</td><td>${Number(p.price).toFixed(2)}</td><td><input className="sizes-input" value={p.sizes.join(", ")} onChange={e=>dbApi.ycUpdateSizes(p.id,e.target.value.split(",").map(x=>x.trim()).filter(Boolean))}/></td><td><input className="stock-input" type="number" min="0" value={p.stock} onChange={e=>{dbApi.ycUpdateStock(p.id,e.target.value);refresh();}}/></td><td>{sold.counts[p.id]||0}</td><td>{s.count?`★ ${s.avg.toFixed(1)} (${s.count})`:"—"}</td><td><button className="del-btn" onClick={()=>{if(confirm("Delete this product permanently?")){dbApi.ycDeleteProduct(p.id);refresh();}}}>Delete</button></td></tr>})}</tbody></table></div></div>
    <div className="panel"><h2>👥 Users</h2><div className="table-wrap"><table><thead><tr><th>Username</th><th>Email</th><th>Role</th><th></th></tr></thead><tbody>{db.users.map(u=><tr key={u.username}><td>{u.username}</td><td>{u.email}</td><td>{u.role}</td><td>{u.role!=="admin"&&<button className="del-btn" onClick={()=>{if(confirm(`Delete user "${u.username}"?`)){dbApi.ycDeleteUser(u.username);refresh();}}}>Delete</button>}</td></tr>)}</tbody></table></div></div>
  </main></>;
}

function App() {
  return <Store><Layout><Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/about" element={<About/>}/>
    <Route path="/product" element={<ProductPage/>}/>
    <Route path="/cloth" element={<ProductPage filter="cloth"/>}/>
    <Route path="/style" element={<ProductPage filter="style"/>}/>
    <Route path="/cart" element={<Cart/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/signup" element={<Signup/>}/>
    <Route path="/contact" element={<Contact/>}/>
    <Route path="/admin" element={<Admin/>}/>
  </Routes></Layout></Store>;
}
createRoot(document.getElementById("root")).render(<BrowserRouter><App/></BrowserRouter>);

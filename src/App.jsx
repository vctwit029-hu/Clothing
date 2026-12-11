import React, { useEffect, useMemo, useState } from 'react';

const products = [
  {id:1,name:'Kanchipuram Silk Saree',category:'Sarees',type:'Pure silk · Traditional weave',price:8490,tag:'BESTSELLER',image:'https://neidhal.com/cdn/shop/files/Rectangle_253_1_fae9cf2b-6338-449a-bdd4-bd42024cfa53.png?v=1772910018&width=1200'},
  {id:2,name:'Anarkali Embroidered Set',category:'Kurta Sets',type:'Festive · Embroidered',price:4290,tag:'NEW ARRIVAL',image:'https://shotroom.in/pages/ethnic-wear/ethnic-wear-catalog-saree-anarkali-lifestyle-photography.webp'},
  {id:3,name:'Banarasi Festive Saree',category:'Sarees',type:'Banarasi · Occasion wear',price:7290,tag:'',image:'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/10de7d196801653.66264b6287b17.jpg'},
  {id:4,name:'Printed Cotton Kurta Set',category:'Kurta Sets',type:'Cotton · Everyday comfort',price:1890,tag:'EVERYDAY FAVOURITE',image:'https://sudathi.com/cdn/shop/articles/Blog_Cover_Image-compressed_3afa217f-7c4f-49f1-a694-67c3d0b968f2.jpg?v=1725344886&width=1920'},
  {id:5,name:'Royal Bridal Lehenga',category:'Lehengas',type:'Bridal · Occasion wear',price:12990,tag:'OCCASION EDIT',image:'https://imgbook.textileexport.in/imgbook/product/o/20260401/17750297041343753344.jpg'},
  {id:6,name:'Chikankari Suit Set',category:'Kurta Sets',type:'Handcrafted · Soft cotton',price:3190,tag:'',image:'https://weaverstory.com/cdn/shop/articles/Image_20260421_114536_199_9f8f3b61-b00e-4292-b7ed-55f45da2deaa.jpg?v=1776922885&width=1500'},
  {id:7,name:'Silk Festive Saree',category:'Sarees',type:'Silk blend · Festive',price:5990,tag:'LIMITED EDITION',image:'https://diademstore.com/cdn/shop/articles/ramzan-outfit-ideas-salwar-suits-sarees-sharara-styles.png?v=1771928588&width=600'},
  {id:8,name:'Contemporary Ethnic Gown',category:'Gowns',type:'Occasion wear · Elegant',price:4890,tag:'EDITOR’S PICK',image:'https://www.bringitonline.in/uploads/2/2/4/5/22456530/neetu-outdoor-shoot-21-copy_orig.jpg'}
];
const money = n => '₹' + n.toLocaleString('en-IN');
function App(){
  const [category,setCategory]=useState('All');
  const [cart,setCart]=useState([]);
  const [wishlist,setWishlist]=useState([]);
  const [search,setSearch]=useState('');
  const [searchOpen,setSearchOpen]=useState(false);
  const [cartOpen,setCartOpen]=useState(false);
  const [menuOpen,setMenuOpen]=useState(false);
  const [notice,setNotice]=useState('');
  useEffect(()=>{const nodes=document.querySelectorAll('.reveal');const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});nodes.forEach(node=>observer.observe(node));const progress=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;document.documentElement.style.setProperty('--scroll-progress',`${max>0?window.scrollY/max*100:0}%`)};window.addEventListener('scroll',progress,{passive:true});progress();return()=>{observer.disconnect();window.removeEventListener('scroll',progress)}},[]);
  const visible=useMemo(()=>products.filter(p=>(category==='All'||p.category===category)&&(p.name+' '+p.type+' '+p.category).toLowerCase().includes(search.toLowerCase())),[category,search]);
  const add=(p)=>{setCart(old=>{const found=old.find(x=>x.id===p.id);return found?old.map(x=>x.id===p.id?{...x,qty:x.qty+1}:x):[...old,{...p,qty:1}]});setNotice(p.name+' added to bag');setTimeout(()=>setNotice(''),2200)};
  const count=cart.reduce((n,p)=>n+p.qty,0), total=cart.reduce((n,p)=>n+p.price*p.qty,0);
  const toggleWish=id=>setWishlist(w=>w.includes(id)?w.filter(x=>x!==id):[...w,id]);
  return <div className="site">
    <div className="announcement">COMPLIMENTARY SHIPPING ON ORDERS OVER ₹3,000 <span>✳</span> CELEBRATING THE BEAUTY OF INDIAN DRESS</div>
    <header className="header">
      <button className="menu-trigger" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">☰</button>
      <nav className={menuOpen?'nav open':'nav'}><a href="#shop" onClick={()=>{setCategory('Sarees');setMenuOpen(false)}}>SAREES</a><a href="#shop" onClick={()=>{setCategory('Kurta Sets');setMenuOpen(false)}}>KURTA SETS</a><a href="#shop" onClick={()=>{setCategory('Lehengas');setMenuOpen(false)}}>LEHENGAS</a><a href="#story">OUR STORY</a></nav>
      <a className="logo" href="#">YOUR BRAND<span>.</span></a>
      <div className="header-actions"><button aria-label="Search" onClick={()=>setSearchOpen(!searchOpen)}>⌕</button><button aria-label="Wishlist" onClick={()=>setNotice(wishlist.length?wishlist.length+' saved pieces in your wishlist':'Your wishlist is waiting')}>♡<small>{wishlist.length||''}</small></button><button className="bag-button" onClick={()=>setCartOpen(true)}>BAG <span>({count})</span></button></div>
    </header>
    {searchOpen&&<div className="search-bar"><input autoFocus placeholder="Search pieces, styles, collections..." value={search} onChange={e=>setSearch(e.target.value)}/><button onClick={()=>{setSearch('');setSearchOpen(false)}}>CLOSE ✕</button></div>}
    <main>
      <section className="hero">
        <img src="https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/10de7d196801653.66264b6287b17.jpg" alt="Contemporary fashion editorial"/>
        <div className="hero-shade"></div><div className="hero-copy"><p className="eyebrow light">ROOTED IN TRADITION · MADE FOR TODAY</p><h1>Celebrate<br/><em>your heritage.</em></h1><p>Timeless Indian craftsmanship.<br/>Made for every celebration and every day.</p><a className="light-link" href="#shop">DISCOVER THE COLLECTION <span>↗</span></a></div>
        <div className="hero-index">01 — 03</div><div className="hero-caption">THE BEAUTY OF INDIAN CRAFT</div>
      </section>
      <section className="intro reveal" id="story"><p className="eyebrow">ROOTED IN OUR HERITAGE</p><h2>Every thread tells a story.<br/><em>Every outfit makes a memory.</em></h2><p>Discover beautiful sarees, graceful kurta sets and occasion wear inspired by India’s rich textile traditions.</p></section>
      <section className="shop-section reveal" id="shop"><div className="section-head"><div><p className="eyebrow">THE ETHNIC WEAR COLLECTION</p><h2>Tradition, <em>reimagined.</em></h2></div><a href="#shop" className="text-link">VIEW ALL PIECES ↗</a></div>
        <div className="filters">{['All','Sarees','Kurta Sets','Lehengas','Gowns'].map(c=><button key={c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</div>
        <div className="product-grid">{visible.map((p,i)=><article className="product reveal" key={p.id}><div className="product-image"><img src={p.image} alt={p.name} loading="lazy"/>{p.tag&&<span className="product-tag">{p.tag}</span>}<button className={wishlist.includes(p.id)?'wish active':'wish'} onClick={()=>toggleWish(p.id)} aria-label="Add to wishlist">{wishlist.includes(p.id)?'♥':'♡'}</button><button className="quick-add" onClick={()=>add(p)}>ADD TO BAG <span>＋</span></button></div><div className="product-info"><div><h3>{p.name}</h3><p>{p.type} · {p.category}</p></div><strong>{money(p.price)}</strong></div></article>)}</div>
        {visible.length===0&&<p className="empty">No pieces found. Try another search.</p>}
      </section>
      <section className="campaign reveal"><div className="campaign-image"><img src="https://shotroom.in/pages/ethnic-wear/ethnic-wear-catalog-saree-anarkali-lifestyle-photography.webp" alt="Fashion campaign"/></div><div className="campaign-copy"><p className="eyebrow">MADE FOR YOUR MOMENTS</p><h2>Grace in every fold.<br/><em>Beauty in every detail.</em></h2><p>From everyday elegance to weddings and festivals, find outfits that bring together traditional artistry and contemporary style.</p><a href="#shop" className="dark-link">EXPLORE THE EDIT <span>↗</span></a></div></section>
      <section className="values reveal"><div><span>01</span><h3>Indian craftsmanship</h3><p>Inspired by heritage, made with care.</p></div><div><span>02</span><h3>Beautiful fabrics</h3><p>Comfort and quality in every drape.</p></div><div><span>03</span><h3>Made for celebrations</h3><p>Looks for the moments you remember.</p></div></section>
      <section className="newsletter reveal"><p className="eyebrow">A NOTE FROM OUR STORE</p><h2>A little more <em>beauty in your inbox.</em></h2><p>Be the first to discover new arrivals, festive collections and special offers.</p><form onSubmit={e=>{e.preventDefault();setNotice('Thank you for joining our community.')}}><input type="email" required placeholder="Your email address"/><button>JOIN US ↗</button></form></section>
    </main>
    <footer><div className="footer-top"><a className="logo" href="#">ATELIER<span>.</span></a><p>Indian ethnic wear.<br/>Tradition woven into every occasion.</p><div className="footer-links"><a href="#shop">SHOP ALL</a><a href="#story">ABOUT</a><a href="mailto:hello@atelier.example">CONTACT</a><a href="#shop">INSTAGRAM ↗</a></div></div><div className="footer-bottom"><span>© 2026 YOUR BRAND. ALL RIGHTS RESERVED.</span><span>MADE WITH INTENTION.</span></div></footer>
    {notice&&<div className="toast">{notice}</div>}
    {cartOpen&&<div className="drawer-backdrop" onClick={()=>setCartOpen(false)}><aside className="cart-drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><h2>Your bag <em>({count})</em></h2><button onClick={()=>setCartOpen(false)}>✕</button></div>{cart.length===0?<div className="cart-empty"><p>Your bag is currently empty.</p><button onClick={()=>setCartOpen(false)}>CONTINUE SHOPPING ↗</button></div>:<><div className="cart-items">{cart.map(p=><div className="cart-item" key={p.id}><img src={p.image} alt={p.name}/><div className="cart-detail"><h3>{p.name}</h3><p>{money(p.price)}</p><div className="qty"><button onClick={()=>setCart(c=>c.map(x=>x.id===p.id?{...x,qty:Math.max(1,x.qty-1)}:x))}>−</button><span>{p.qty}</span><button onClick={()=>setCart(c=>c.map(x=>x.id===p.id?{...x,qty:x.qty+1}:x))}>＋</button><button className="remove" onClick={()=>setCart(c=>c.filter(x=>x.id!==p.id))}>REMOVE</button></div></div></div>)}</div><div className="cart-total"><div><span>Subtotal</span><strong>{money(total)}</strong></div><p>Shipping and taxes calculated at checkout.</p><button onClick={()=>setNotice('Checkout can be connected to your payment provider next.')}>CONTINUE TO CHECKOUT ↗</button></div></>}</aside></div>}
  </div>
}
export default App;

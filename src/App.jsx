import React, { useEffect, useMemo, useState } from 'react';

const products = [
  {id:1,name:'The Sculpted Blazer',category:'Women',type:'Outerwear',price:4890,tag:'BESTSELLER',image:'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=85'},
  {id:2,name:'Everyday Form Shirt',category:'Men',type:'Shirts',price:2290,tag:'NEW ARRIVAL',image:'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85'},
  {id:3,name:'The Weekend Knit',category:'Women',type:'Knitwear',price:3190,tag:'',image:'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85'},
  {id:4,name:'Relaxed Tailored Trouser',category:'Men',type:'Trousers',price:3590,tag:'',image:'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=85'},
  {id:5,name:'Soft Structure Dress',category:'Women',type:'Dresses',price:4290,tag:'EDITOR’S PICK',image:'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=900&q=85'},
  {id:6,name:'Essential Overshirt',category:'Men',type:'Outerwear',price:3890,tag:'',image:'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85'},
  {id:7,name:'Minimal Leather Tote',category:'Accessories',type:'Accessories',price:2790,tag:'',image:'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85'},
  {id:8,name:'Modern Classic Coat',category:'Women',type:'Outerwear',price:6990,tag:'LIMITED',image:'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=85'}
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
  const visible=useMemo(()=>products.filter(p=>(category==='All'||p.category===category)&&p.name.toLowerCase().includes(search.toLowerCase())),[category,search]);
  const add=(p)=>{setCart(old=>{const found=old.find(x=>x.id===p.id);return found?old.map(x=>x.id===p.id?{...x,qty:x.qty+1}:x):[...old,{...p,qty:1}]});setNotice(p.name+' added to bag');setTimeout(()=>setNotice(''),2200)};
  const count=cart.reduce((n,p)=>n+p.qty,0), total=cart.reduce((n,p)=>n+p.price*p.qty,0);
  const toggleWish=id=>setWishlist(w=>w.includes(id)?w.filter(x=>x!==id):[...w,id]);
  return <div className="site">
    <div className="announcement">COMPLIMENTARY SHIPPING ON ORDERS OVER ₹5,000 <span>✳</span> MADE FOR EVERYDAY, MADE TO LAST</div>
    <header className="header">
      <button className="menu-trigger" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle menu">☰</button>
      <nav className={menuOpen?'nav open':'nav'}><a href="#shop" onClick={()=>{setCategory('Women');setMenuOpen(false)}}>WOMEN</a><a href="#shop" onClick={()=>{setCategory('Men');setMenuOpen(false)}}>MEN</a><a href="#story">OUR STORY</a></nav>
      <a className="logo" href="#">ATELIER<span>.</span></a>
      <div className="header-actions"><button aria-label="Search" onClick={()=>setSearchOpen(!searchOpen)}>⌕</button><button aria-label="Wishlist" onClick={()=>setNotice(wishlist.length?wishlist.length+' saved pieces in your wishlist':'Your wishlist is waiting')}>♡<small>{wishlist.length||''}</small></button><button className="bag-button" onClick={()=>setCartOpen(true)}>BAG <span>({count})</span></button></div>
    </header>
    {searchOpen&&<div className="search-bar"><input autoFocus placeholder="Search pieces, styles, collections..." value={search} onChange={e=>setSearch(e.target.value)}/><button onClick={()=>{setSearch('');setSearchOpen(false)}}>CLOSE ✕</button></div>}
    <main>
      <section className="hero">
        <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=2200&q=90" alt="Contemporary fashion editorial"/>
        <div className="hero-shade"></div><div className="hero-copy"><p className="eyebrow light">THE NEW SEASON / 2026</p><h1>Wear your<br/><em>point of view.</em></h1><p>Considered pieces. Effortless presence.<br/>A wardrobe that feels like you.</p><a className="light-link" href="#shop">DISCOVER THE COLLECTION <span>↗</span></a></div>
        <div className="hero-index">01 — 03</div><div className="hero-caption">A STUDY IN EVERYDAY ELEGANCE</div>
      </section>
      <section className="intro reveal" id="story"><p className="eyebrow">LESS, BUT BETTER</p><h2>Style is not about being seen.<br/><em>It’s about being remembered.</em></h2><p>Thoughtful design, beautiful textures and silhouettes that move with you.<br/>Meet the pieces you’ll reach for, season after season.</p></section>
      <section className="shop-section reveal" id="shop"><div className="section-head"><div><p className="eyebrow">THE ATELIER EDIT</p><h2>Selected <em>for you.</em></h2></div><a href="#shop" className="text-link">VIEW ALL PIECES ↗</a></div>
        <div className="filters">{['All','Women','Men','Accessories'].map(c=><button key={c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</div>
        <div className="product-grid">{visible.map((p,i)=><article className="product reveal" key={p.id}><div className="product-image"><img src={p.image} alt={p.name} loading="lazy"/>{p.tag&&<span className="product-tag">{p.tag}</span>}<button className={wishlist.includes(p.id)?'wish active':'wish'} onClick={()=>toggleWish(p.id)} aria-label="Add to wishlist">{wishlist.includes(p.id)?'♥':'♡'}</button><button className="quick-add" onClick={()=>add(p)}>ADD TO BAG <span>＋</span></button></div><div className="product-info"><div><h3>{p.name}</h3><p>{p.type} · {p.category}</p></div><strong>{money(p.price)}</strong></div></article>)}</div>
        {visible.length===0&&<p className="empty">No pieces found. Try another search.</p>}
      </section>
      <section className="campaign reveal"><div className="campaign-image"><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1500&q=85" alt="Fashion campaign"/></div><div className="campaign-copy"><p className="eyebrow">THE ART OF GETTING DRESSED</p><h2>Made to move.<br/><em>Made to matter.</em></h2><p>From first light to last plans. Discover a more considered way to dress, with pieces designed to live in your world.</p><a href="#shop" className="dark-link">EXPLORE THE EDIT <span>↗</span></a></div></section>
      <section className="values reveal"><div><span>01</span><h3>Considered design</h3><p>Thoughtful details. Timeless silhouettes.</p></div><div><span>02</span><h3>Everyday quality</h3><p>Pieces made to be worn on repeat.</p></div><div><span>03</span><h3>Personal expression</h3><p>Your style, your rules. Always.</p></div></section>
      <section className="newsletter reveal"><p className="eyebrow">A NOTE FROM ATELIER</p><h2>Good things, <em>occasionally.</em></h2><p>New collections, thoughtful edits and a little inspiration. No noise.</p><form onSubmit={e=>{e.preventDefault();setNotice('Thank you for joining the Atelier list.')}}><input type="email" required placeholder="Your email address"/><button>JOIN US ↗</button></form></section>
    </main>
    <footer><div className="footer-top"><a className="logo" href="#">ATELIER<span>.</span></a><p>Clothing with intention.<br/>Designed for the everyday extraordinary.</p><div className="footer-links"><a href="#shop">SHOP ALL</a><a href="#story">ABOUT</a><a href="mailto:hello@atelier.example">CONTACT</a><a href="#shop">INSTAGRAM ↗</a></div></div><div className="footer-bottom"><span>© 2026 ATELIER. ALL RIGHTS RESERVED.</span><span>MADE WITH INTENTION.</span></div></footer>
    {notice&&<div className="toast">{notice}</div>}
    {cartOpen&&<div className="drawer-backdrop" onClick={()=>setCartOpen(false)}><aside className="cart-drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><h2>Your bag <em>({count})</em></h2><button onClick={()=>setCartOpen(false)}>✕</button></div>{cart.length===0?<div className="cart-empty"><p>Your bag is currently empty.</p><button onClick={()=>setCartOpen(false)}>CONTINUE SHOPPING ↗</button></div>:<><div className="cart-items">{cart.map(p=><div className="cart-item" key={p.id}><img src={p.image} alt={p.name}/><div className="cart-detail"><h3>{p.name}</h3><p>{money(p.price)}</p><div className="qty"><button onClick={()=>setCart(c=>c.map(x=>x.id===p.id?{...x,qty:Math.max(1,x.qty-1)}:x))}>−</button><span>{p.qty}</span><button onClick={()=>setCart(c=>c.map(x=>x.id===p.id?{...x,qty:x.qty+1}:x))}>＋</button><button className="remove" onClick={()=>setCart(c=>c.filter(x=>x.id!==p.id))}>REMOVE</button></div></div></div>)}</div><div className="cart-total"><div><span>Subtotal</span><strong>{money(total)}</strong></div><p>Shipping and taxes calculated at checkout.</p><button onClick={()=>setNotice('Checkout can be connected to your payment provider next.')}>CONTINUE TO CHECKOUT ↗</button></div></>}</aside></div>}
  </div>
}
export default App;

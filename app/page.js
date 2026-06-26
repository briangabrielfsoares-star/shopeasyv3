'use client';

import { useMemo, useState } from 'react';

const STORE = {
  name: 'SHOP EASY',
  pixKey: 'briangabrielfsoares@gmail.com',
  pixName: 'Brian Gabriel Freitas Soares',
  adminEmail: 'briangabrielfsoares@gmail.com',
  mercadoPagoEmail: 'briangabrielfsoares@gmail.com',
  freeShipping: 120,
  refundDays: 4,
  currency: 'BRL'
};

const products = [
  {
    id: 'airpods-pro-2',
    name: 'Apple AirPods Pro 2ª geração USB-C',
    category: 'Eletrônicos',
    tag: 'Importados',
    seller: 'Tech Prime Imports',
    price: 1399.9,
    oldPrice: 1899.9,
    discount: 26,
    rating: 4.9,
    sold: 1832,
    stock: 24,
    image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=900&q=80',
    imported: true,
    featured: true,
    newest: false
  },
  {
    id: 'iphone-15-pro',
    name: 'Apple iPhone 15 Pro 128GB Titânio Natural',
    category: 'Smartphones',
    tag: 'Mais vendidos',
    seller: 'Mundo Mobile',
    price: 6299.9,
    oldPrice: 7299.9,
    discount: 14,
    rating: 4.8,
    sold: 926,
    stock: 11,
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=900&q=80',
    imported: true,
    featured: true,
    newest: true
  },
  {
    id: 'jbl-go-4',
    name: 'Caixa de Som JBL Go 4 Bluetooth Original',
    category: 'Eletrônicos',
    tag: 'Oferta do dia',
    seller: 'Audio Center',
    price: 269.9,
    oldPrice: 399.9,
    discount: 33,
    rating: 4.7,
    sold: 3214,
    stock: 87,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=80',
    imported: false,
    featured: true,
    newest: false
  },
  {
    id: 'amazfit-gts',
    name: 'Smartwatch Amazfit GTS 4 Mini GPS',
    category: 'Acessórios',
    tag: 'Promoção',
    seller: 'Wear Store',
    price: 489.9,
    oldPrice: 699.9,
    discount: 30,
    rating: 4.8,
    sold: 1430,
    stock: 35,
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=900&q=80',
    imported: true,
    featured: true,
    newest: true
  },
  {
    id: 'gopro-hero12',
    name: 'Câmera GoPro HERO12 Black 5.3K',
    category: 'Eletrônicos',
    tag: 'Importados',
    seller: 'Action Pro',
    price: 2199.9,
    oldPrice: 2899.9,
    discount: 24,
    rating: 4.9,
    sold: 588,
    stock: 18,
    image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=900&q=80',
    imported: true,
    featured: false,
    newest: true
  },
  {
    id: 'jbl-tune-720',
    name: 'Fone JBL Tune 720BT Wireless Bluetooth',
    category: 'Eletrônicos',
    tag: 'Mais vendidos',
    seller: 'Audio Center',
    price: 349.9,
    oldPrice: 499.9,
    discount: 30,
    rating: 4.8,
    sold: 2720,
    stock: 91,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
    imported: false,
    featured: true,
    newest: false
  },
  {
    id: 'samsung-a55',
    name: 'Samsung Galaxy A55 5G 256GB',
    category: 'Smartphones',
    tag: 'Promoção',
    seller: 'Mundo Mobile',
    price: 1999.9,
    oldPrice: 2699.9,
    discount: 26,
    rating: 4.7,
    sold: 2160,
    stock: 44,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=900&q=80',
    imported: false,
    featured: true,
    newest: true
  },
  {
    id: 'nike-court-vision',
    name: 'Tênis Nike Court Vision Low Masculino Branco',
    category: 'Esportes',
    tag: 'Oferta do dia',
    seller: 'Sport House',
    price: 319.9,
    oldPrice: 459.9,
    discount: 30,
    rating: 4.8,
    sold: 1884,
    stock: 63,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    imported: false,
    featured: false,
    newest: false
  },
  {
    id: 'mochila-dell',
    name: 'Mochila Dell Pro EcoLoop 15,6 polegadas',
    category: 'Moda',
    tag: 'Novidade',
    seller: 'Office Tech',
    price: 189.9,
    oldPrice: 259.9,
    discount: 27,
    rating: 4.6,
    sold: 692,
    stock: 75,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80',
    imported: false,
    featured: false,
    newest: true
  },
  {
    id: 'echo-dot-5',
    name: 'Echo Dot 5ª geração Alexa Smart Speaker',
    category: 'Casa Inteligente',
    tag: 'Mais vendidos',
    seller: 'Casa Smart',
    price: 329.9,
    oldPrice: 429.9,
    discount: 23,
    rating: 4.9,
    sold: 3560,
    stock: 120,
    image: 'https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&w=900&q=80',
    imported: false,
    featured: true,
    newest: false
  },
  {
    id: 'taiff-secador',
    name: 'Secador Taiff Style 2000W Profissional',
    category: 'Beleza',
    tag: 'Promoção',
    seller: 'Beauty Max',
    price: 229.9,
    oldPrice: 329.9,
    discount: 30,
    rating: 4.7,
    sold: 1244,
    stock: 52,
    image: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&w=900&q=80',
    imported: false,
    featured: false,
    newest: true
  },
  {
    id: 'logitech-g203',
    name: 'Mouse Gamer Logitech G203 Lightsync RGB',
    category: 'Eletrônicos',
    tag: 'Oferta do dia',
    seller: 'Gamer Zone',
    price: 129.9,
    oldPrice: 199.9,
    discount: 35,
    rating: 4.8,
    sold: 4018,
    stock: 166,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=900&q=80',
    imported: false,
    featured: true,
    newest: false
  }
];

const categoryCards = [
  { name: 'Eletrônicos', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80' },
  { name: 'Smartphones', image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=500&q=80' },
  { name: 'Casa Inteligente', image: 'https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&w=500&q=80' },
  { name: 'Acessórios', image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=500&q=80' },
  { name: 'Beleza', image: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&w=500&q=80' },
  { name: 'Esportes', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80' },
  { name: 'Moda', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80' },
  { name: 'Mais Categorias', image: '' }
];

function money(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function Icon({ name, size = 24 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const icons = {
    truck: <svg {...common}><path d="M10 17h4V5H2v12h3"/><path d="M14 8h4l4 4v5h-3"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>,
    shield: <svg {...common}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>,
    refresh: <svg {...common}><path d="M21 12a9 9 0 0 1-15 6.7"/><path d="M3 12a9 9 0 0 1 15-6.7"/><path d="M3 7v5h5"/><path d="M21 17v-5h-5"/></svg>,
    globe: <svg {...common}><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 0 20"/><path d="M12 2a15 15 0 0 0 0 20"/></svg>,
    bag: <svg {...common}><path d="M6 7h12l-1 14H7L6 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/><path d="m9 12 2 2 4-4"/></svg>,
    search: <svg {...common}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>,
    user: <svg {...common}><circle cx="12" cy="8" r="4"/><path d="M4 22c1.8-4 5-6 8-6s6.2 2 8 6"/></svg>,
    orders: <svg {...common}><path d="M7 3h10v4H7z"/><path d="M5 6h14v15H5z"/><path d="M9 11h6"/><path d="M9 15h6"/></svg>,
    cart: <svg {...common}><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.4 13.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L23 6H6"/></svg>,
    menu: <svg {...common}><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/></svg>,
    bolt: <svg {...common}><path d="M13 2 3 14h8l-1 8 11-13h-8l0-7Z"/></svg>,
    card: <svg {...common}><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/><path d="M6 15h4"/></svg>,
    headset: <svg {...common}><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M4 14h3v6H4z"/><path d="M17 14h3v6h-3z"/><path d="M17 20c0 1-1 2-3 2h-2"/></svg>,
    heart: <svg {...common}><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"/></svg>,
    star: <svg {...common} fill="currentColor" strokeWidth="0"><path d="m12 2 3 6.5 7 .6-5.3 4.6 1.6 6.8L12 17l-6.3 3.5 1.6-6.8L2 9.1l7-.6L12 2Z"/></svg>,
    copy: <svg {...common}><rect x="9" y="9" width="13" height="13" rx="2"/><rect x="2" y="2" width="13" height="13" rx="2"/></svg>,
    close: <svg {...common}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>,
    plus: <svg {...common}><path d="M12 5v14"/><path d="M5 12h14"/></svg>,
    minus: <svg {...common}><path d="M5 12h14"/></svg>,
    lock: <svg {...common}><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>,
    plane: <svg {...common}><path d="M21 16V8a2 2 0 0 0-1-1.7L13 2v7l-9 2v2l9 2v7l7-4.3A2 2 0 0 0 21 16Z"/></svg>
  };
  return icons[name] || icons.bag;
}

function Logo() {
  return (
    <div className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      <div className="logoIcon"><Icon name="bag" size={25} /></div>
      <div className="logoText"><span>SHOP</span><b>EASY</b></div>
    </div>
  );
}

export default function Home() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('Todos');
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [sellerOpen, setSellerOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [user, setUser] = useState({ name: STORE.adminEmail === 'briangabrielfsoares@gmail.com' ? 'Brian' : '', email: STORE.adminEmail, admin: true });
  const [orders, setOrders] = useState([]);
  const [payment, setPayment] = useState('pix');
  const [buyer, setBuyer] = useState({ name: 'Brian', email: STORE.adminEmail, phone: '', address: '' });
  const [checkoutStatus, setCheckoutStatus] = useState('');

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal >= STORE.freeShipping || subtotal === 0 ? 0 : 19.9;
  const total = subtotal + shipping;

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const byText = !q || `${p.name} ${p.category} ${p.seller} ${p.tag}`.toLowerCase().includes(q);
      let byFilter = true;
      if (filter !== 'Todos') {
        if (filter === 'Ofertas') byFilter = p.discount >= 25;
        else if (filter === 'Mais Vendidos') byFilter = p.sold >= 1800;
        else if (filter === 'Novidades') byFilter = p.newest;
        else if (filter === 'Importados') byFilter = p.imported;
        else if (filter === 'Promoções') byFilter = p.discount >= 20;
        else byFilter = p.category === filter;
      }
      return byText && byFilter;
    });
  }, [query, filter]);

  function flash(message) {
    setToast(message);
    setTimeout(() => setToast(''), 2200);
  }

  function selectFilter(value) {
    setFilter(value);
    setMenuOpen(false);
    document.getElementById('produtos')?.scrollIntoView({ behavior: 'smooth' });
  }

  function addToCart(product) {
    setCart((current) => {
      const exists = current.find((item) => item.id === product.id);
      if (exists) return current.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      return [...current, { ...product, qty: 1 }];
    });
    setCartOpen(true);
    flash('Produto adicionado ao carrinho.');
  }

  function changeQty(id, qty) {
    setCart((current) => current.map((item) => item.id === id ? { ...item, qty: Math.max(1, qty) } : item));
  }

  function removeItem(id) {
    setCart((current) => current.filter((item) => item.id !== id));
  }

  function toggleFavorite(id) {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  async function createOrder() {
    if (!cart.length) return flash('Seu carrinho está vazio.');
    if (!buyer.name || !buyer.email || !buyer.address) return flash('Preencha nome, e-mail e endereço.');
    setCheckoutStatus('Preparando pedido...');

    const newOrder = {
      id: `SE-${Date.now().toString().slice(-7)}`,
      date: new Date().toLocaleString('pt-BR'),
      buyer,
      items: cart,
      subtotal,
      shipping,
      total,
      payment,
      status: payment === 'pix' ? 'Aguardando Pix' : 'Aguardando Mercado Pago'
    };

    if (payment === 'mercadopago') {
      try {
        const response = await fetch('/api/checkout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ items: cart, buyer, shipping })
        });
        const data = await response.json();
        if (data.init_point) {
          setOrders((current) => [newOrder, ...current]);
          window.location.href = data.init_point;
          return;
        }
        setCheckoutStatus(data.message || 'Mercado Pago ainda está em modo demonstração. Configure o token na Vercel.');
      } catch (error) {
        setCheckoutStatus('Não foi possível abrir o Mercado Pago agora. O pedido foi salvo em modo demonstração.');
      }
    } else {
      setCheckoutStatus('Pedido criado. Use a chave Pix exibida para pagar.');
    }

    setOrders((current) => [newOrder, ...current]);
    flash('Pedido criado com sucesso.');
  }

  function copyPix() {
    navigator.clipboard?.writeText(STORE.pixKey);
    flash('Chave Pix copiada.');
  }

  return (
    <main>
      <div className="topbar">
        <span><Icon name="truck" size={16} /> FRETE GRÁTIS para todo o Brasil em pedidos acima de R$120</span>
        <span><Icon name="shield" size={16} /> COMPRA 100% SEGURA</span>
        <span><Icon name="refresh" size={16} /> REEMBOLSO GRÁTIS em até 4 dias</span>
        <span><Icon name="globe" size={16} /> PRODUTOS IMPORTADOS com qualidade garantida</span>
      </div>

      <header className="header">
        <div className="wrap headerGrid">
          <Logo />
          <form className="searchBox" onSubmit={(e) => { e.preventDefault(); selectFilter('Todos'); }}>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar produtos, marcas e mais..." />
            <button aria-label="Buscar"><Icon name="search" size={26} /></button>
          </form>
          <div className="headActions">
            <button className="headAction" onClick={() => setAccountOpen(!accountOpen)}>
              <Icon name="user" size={26} />
              <span>Entrar<b>Minha conta</b></span>
            </button>
            <button className="headAction" onClick={() => { setCheckoutOpen(false); setCartOpen(false); document.getElementById('pedidos')?.scrollIntoView({ behavior: 'smooth' }); }}>
              <Icon name="orders" size={25} />
              <span>Pedidos<b>Acompanhe</b></span>
            </button>
            <button className="headAction cartButton" onClick={() => setCartOpen(true)}>
              <Icon name="cart" size={27} />
              <span>Carrinho</span>
              {cartCount > 0 && <i>{cartCount}</i>}
            </button>
          </div>
          {accountOpen && (
            <div className="accountMenu">
              <strong>{user?.name || 'Minha conta'}</strong>
              <small>{user?.email}</small>
              <button onClick={() => { setLoginOpen(true); setAccountOpen(false); }}>Entrar ou criar conta</button>
              <button onClick={() => { setAdminOpen(true); setAccountOpen(false); }}>Painel Admin</button>
              <button onClick={() => { setSellerOpen(true); setAccountOpen(false); }}>Painel Vendedor</button>
            </div>
          )}
        </div>
      </header>

      <nav className="nav">
        <div className="wrap navGrid">
          <button className="catBtn" onClick={() => setMenuOpen(!menuOpen)}><Icon name="menu" size={23} /> CATEGORIAS</button>
          <button onClick={() => selectFilter('Todos')}>Início</button>
          <button onClick={() => selectFilter('Ofertas')}>Ofertas</button>
          <button onClick={() => selectFilter('Mais Vendidos')}>Mais Vendidos</button>
          <button onClick={() => selectFilter('Novidades')}>Novidades</button>
          <button onClick={() => selectFilter('Importados')}>Importados</button>
          <button onClick={() => selectFilter('Promoções')}>Promoções</button>
        </div>
        {menuOpen && (
          <div className="wrap categoryMenu">
            {categoryCards.filter((cat) => cat.name !== 'Mais Categorias').map((cat) => (
              <button key={cat.name} onClick={() => selectFilter(cat.name)}>{cat.name}</button>
            ))}
          </div>
        )}
      </nav>

      <section className="wrap heroWrap">
        <div className="heroShot">
          <button className="heroClick" onClick={() => selectFilter('Importados')}>VER COLEÇÃO</button>
        </div>
      </section>

      <section className="wrap benefits">
        <button onClick={() => flash(`Frete grátis acima de ${money(STORE.freeShipping)}.`)}><Icon name="truck" size={34} /><span><b>FRETE GRÁTIS</b>Para todo o Brasil acima de R$120</span></button>
        <button onClick={() => flash('Pedidos aprovados têm prioridade de separação.')}><Icon name="bolt" size={34} /><span><b>ENTREGA RÁPIDA</b>O seu pedido com prioridade</span></button>
        <button onClick={() => flash('Pix, cartão via Mercado Pago e checkout protegido.')}><Icon name="card" size={34} /><span><b>PAGAMENTO SEGURO</b>Pix, Cartão, Boleto e muito mais</span></button>
        <button onClick={() => flash(`Reembolso grátis em até ${STORE.refundDays} dias após o recebimento.`)}><Icon name="refresh" size={34} /><span><b>REEMBOLSO GRÁTIS</b>Até 4 dias após o recebimento</span></button>
        <button onClick={() => setLoginOpen(true)}><Icon name="headset" size={34} /><span><b>SUPORTE 24/7</b>Atendimento dedicado a você</span></button>
      </section>

      <section className="wrap sectionHead">
        <h2>Categorias em destaque</h2>
        <button onClick={() => selectFilter('Todos')}>Ver todas</button>
      </section>
      <section className="wrap categories">
        {categoryCards.map((cat) => (
          <button className="categoryCard" key={cat.name} onClick={() => cat.name === 'Mais Categorias' ? selectFilter('Todos') : selectFilter(cat.name)}>
            {cat.image ? <img src={cat.image} alt={cat.name} /> : <span className="moreIcon"><i/><i/><i/><i/></span>}
            <b>{cat.name}</b>
          </button>
        ))}
      </section>

      <section id="produtos" className="wrap sectionHead productTitle">
        <h2>{filter === 'Todos' ? 'Ofertas do dia' : filter}</h2>
        <p>Termina em: <b>08 : 45 : 32</b></p>
        <button onClick={() => selectFilter('Todos')}>Ver todas</button>
      </section>

      <section className="wrap productsGrid">
        {filteredProducts.map((product) => (
          <article className="product" key={product.id}>
            <span className="discount">-{product.discount}%</span>
            <button className={`heart ${favorites.includes(product.id) ? 'active' : ''}`} onClick={() => toggleFavorite(product.id)} aria-label="Favoritar"><Icon name="heart" size={21} /></button>
            <button className="productImage" onClick={() => addToCart(product)}><img src={product.image} alt={product.name} /></button>
            <div className="productBody">
              <small>{product.tag}</small>
              <h3>{product.name}</h3>
              <div className="rating"><Icon name="star" size={14} /> {product.rating} <span>| {product.sold} vendidos</span></div>
              <div className="priceRow"><strong>{money(product.price)}</strong><del>{money(product.oldPrice)}</del></div>
              <p>Vendido por {product.seller}</p>
              <button className="buyBtn" onClick={() => addToCart(product)}>Adicionar ao carrinho</button>
            </div>
          </article>
        ))}
      </section>

      <section id="pedidos" className="wrap panelsRow">
        <div className="miniPanel">
          <h2>Meus pedidos</h2>
          {orders.length === 0 ? <p>Nenhum pedido criado ainda. Finalize o carrinho para acompanhar aqui.</p> : orders.map((order) => (
            <div className="orderCard" key={order.id}>
              <b>{order.id}</b><span>{order.date}</span><strong>{money(order.total)}</strong><em>{order.status}</em>
            </div>
          ))}
        </div>
        <div className="miniPanel darkMini">
          <h2>SHOP EASY Proteção</h2>
          <p>Pagamentos via Pix ou Mercado Pago, reembolso grátis em até 4 dias e suporte para acompanhar cada compra.</p>
          <button onClick={() => setCartOpen(true)}>Ir para o carrinho</button>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap footerGrid">
          <Logo />
          <p>Marketplace SHOP EASY. Pix: {STORE.pixKey}. Mercado Pago: {STORE.mercadoPagoEmail}.</p>
          <button onClick={() => setAdminOpen(true)}>Admin Brian</button>
        </div>
      </footer>

      {toast && <div className="toast">{toast}</div>}

      {cartOpen && <aside className="drawer">
        <div className="drawerHead"><h2>Carrinho</h2><button onClick={() => setCartOpen(false)}><Icon name="close" /></button></div>
        <div className="drawerBody">
          {cart.length === 0 ? <p>Seu carrinho está vazio.</p> : cart.map((item) => (
            <div className="cartItem" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div><b>{item.name}</b><span>{money(item.price)}</span><div className="qty"><button onClick={() => changeQty(item.id, item.qty - 1)}><Icon name="minus" size={15} /></button><strong>{item.qty}</strong><button onClick={() => changeQty(item.id, item.qty + 1)}><Icon name="plus" size={15} /></button></div></div>
              <button onClick={() => removeItem(item.id)} className="remove"><Icon name="close" size={18} /></button>
            </div>
          ))}
        </div>
        <div className="summary">
          <p><span>Subtotal</span><b>{money(subtotal)}</b></p>
          <p><span>Frete</span><b>{shipping === 0 ? 'Grátis' : money(shipping)}</b></p>
          <p className="total"><span>Total</span><b>{money(total)}</b></p>
          <button disabled={!cart.length} onClick={() => { setCheckoutOpen(true); setCartOpen(false); }}>Finalizar compra</button>
        </div>
      </aside>}

      {loginOpen && <div className="modalBackdrop" onClick={() => setLoginOpen(false)}>
        <div className="modal" onClick={(e) => e.stopPropagation()}>
          <button className="modalClose" onClick={() => setLoginOpen(false)}><Icon name="close" /></button>
          <h2>Entrar na SHOP EASY</h2>
          <p>Login visual pronto para conectar ao Firebase Authentication.</p>
          <label>E-mail<input value={buyer.email} onChange={(e) => setBuyer({ ...buyer, email: e.target.value })} /></label>
          <label>Nome<input value={buyer.name} onChange={(e) => setBuyer({ ...buyer, name: e.target.value })} /></label>
          <button className="primary" onClick={() => { setUser({ name: buyer.name, email: buyer.email, admin: buyer.email === STORE.adminEmail }); setLoginOpen(false); flash('Conta conectada em modo demonstração.'); }}>Entrar</button>
          <small>Para segurança real, conecte Firebase Auth no próximo passo.</small>
        </div>
      </div>}

      {checkoutOpen && <div className="modalBackdrop" onClick={() => setCheckoutOpen(false)}>
        <div className="modal checkout" onClick={(e) => e.stopPropagation()}>
          <button className="modalClose" onClick={() => setCheckoutOpen(false)}><Icon name="close" /></button>
          <h2>Finalizar compra</h2>
          <div className="checkoutGrid">
            <div className="checkoutForm">
              <label>Nome completo<input value={buyer.name} onChange={(e) => setBuyer({ ...buyer, name: e.target.value })} /></label>
              <label>E-mail<input value={buyer.email} onChange={(e) => setBuyer({ ...buyer, email: e.target.value })} /></label>
              <label>Telefone<input placeholder="(00) 00000-0000" value={buyer.phone} onChange={(e) => setBuyer({ ...buyer, phone: e.target.value })} /></label>
              <label>Endereço de entrega<textarea placeholder="Rua, número, bairro, cidade, UF e CEP" value={buyer.address} onChange={(e) => setBuyer({ ...buyer, address: e.target.value })} /></label>
              <div className="payMethods">
                <button className={payment === 'pix' ? 'selected' : ''} onClick={() => setPayment('pix')}>Pix</button>
                <button className={payment === 'mercadopago' ? 'selected' : ''} onClick={() => setPayment('mercadopago')}>Mercado Pago / Cartão</button>
              </div>
              {payment === 'pix' ? (
                <div className="pixBox">
                  <b>Dados Pix</b>
                  <p>Chave: {STORE.pixKey}</p>
                  <p>Nome: {STORE.pixName}</p>
                  <button onClick={copyPix}><Icon name="copy" size={17} /> Copiar chave Pix</button>
                </div>
              ) : (
                <div className="pixBox">
                  <b>Mercado Pago</b>
                  <p>O cliente paga por cartão, Pix ou boleto no checkout seguro do Mercado Pago.</p>
                  <p>Conta: {STORE.mercadoPagoEmail}</p>
                </div>
              )}
              <button className="primary" onClick={createOrder}>{payment === 'pix' ? 'Criar pedido Pix' : 'Pagar com Mercado Pago'}</button>
              {checkoutStatus && <p className="statusText">{checkoutStatus}</p>}
            </div>
            <div className="checkoutSummary">
              <h3>Resumo</h3>
              {cart.map((item) => <p key={item.id}><span>{item.qty}x {item.name}</span><b>{money(item.price * item.qty)}</b></p>)}
              <hr />
              <p><span>Subtotal</span><b>{money(subtotal)}</b></p>
              <p><span>Frete</span><b>{shipping === 0 ? 'Grátis' : money(shipping)}</b></p>
              <p className="total"><span>Total</span><b>{money(total)}</b></p>
              <small><Icon name="lock" size={15} /> Reembolso grátis em até 4 dias.</small>
            </div>
          </div>
        </div>
      </div>}

      {adminOpen && <div className="modalBackdrop" onClick={() => setAdminOpen(false)}>
        <div className="modal adminPanel" onClick={(e) => e.stopPropagation()}>
          <button className="modalClose" onClick={() => setAdminOpen(false)}><Icon name="close" /></button>
          <h2>Painel Admin</h2>
          <p>Administrador: Brian · {STORE.adminEmail}</p>
          <div className="statsGrid">
            <div><b>{products.length}</b><span>Produtos</span></div>
            <div><b>{orders.length}</b><span>Pedidos</span></div>
            <div><b>{money(orders.reduce((s, o) => s + o.total, 0))}</b><span>Receita</span></div>
            <div><b>{favorites.length}</b><span>Favoritos</span></div>
          </div>
          <h3>Pedidos recentes</h3>
          {orders.length === 0 ? <p>Nenhum pedido ainda.</p> : orders.map((order) => <div className="orderCard" key={order.id}><b>{order.id}</b><span>{order.buyer.name}</span><strong>{money(order.total)}</strong><em>{order.payment}</em></div>)}
          <div className="adminActions"><button onClick={() => flash('Banner principal ativo.')}>Banners</button><button onClick={() => flash('Produtos verificados.')}>Produtos</button><button onClick={() => flash('Configuração de cupons aberta.')}>Cupons</button></div>
        </div>
      </div>}

      {sellerOpen && <div className="modalBackdrop" onClick={() => setSellerOpen(false)}>
        <div className="modal adminPanel" onClick={(e) => e.stopPropagation()}>
          <button className="modalClose" onClick={() => setSellerOpen(false)}><Icon name="close" /></button>
          <h2>Painel Vendedor</h2>
          <p>Controle visual de produtos, pedidos, estoque e repasses.</p>
          <div className="statsGrid">
            <div><b>{products.filter(p => p.seller === 'Audio Center').length}</b><span>Produtos ativos</span></div>
            <div><b>4.8</b><span>Avaliação média</span></div>
            <div><b>{money(18492.8)}</b><span>Vendas do mês</span></div>
            <div><b>{money(15718.88)}</b><span>Saldo estimado</span></div>
          </div>
          <div className="adminActions"><button onClick={() => flash('Cadastro de produto pronto para conectar ao banco.')}>Novo produto</button><button onClick={() => flash('Estoque atualizado em modo demonstração.')}>Estoque</button><button onClick={() => flash('Relatórios carregados.')}>Relatórios</button></div>
        </div>
      </div>}
    </main>
  );
}

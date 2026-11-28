import { useEffect, useMemo, useState } from 'react'
import './App.css'

const categories = [
  {
    name: 'Kurti',
    description: 'Everyday elegance, made effortless.',
    subcategories: ['Single Kurti', 'Kurti Pant Set', '3 Piece Set', 'Plus Size Kurti'],
    image: '/WhatsApp Image 2026-11-28 at 1.31.48 PM.jpeg',
  },
  {
    name: 'Saree',
    description: 'A little heirloom magic for every occasion.',
    subcategories: ['Silk Saree', 'Cotton Saree', 'Banarasi Saree', 'Designer Saree', 'Party Wear Saree'],
    image: '/WhatsApp Image 2026-11-28 at 1.31.43 PM (2).jpeg',
  },
  {
    name: 'Lehenga Choli',
    description: 'The art of dressing up, beautifully.',
    subcategories: ['Traditional', 'Wedding', 'Navratri', 'Designer'],
    image: '/WhatsApp Image 2026-11-28 at 1.31.50 PM.jpeg',
  },
]

const products = [
  {
    id: 'mrudangi-tissue',
    title: 'Mrudangi Pure Banarasi Tissue Silk Saree with Contrast Paithani Border',
    detail: 'Contrast Paithani border · Pure tissue silk',
    price: 2499,
    weight: '—',
    category: 'Saree',
    subcategory: 'Banarasi Saree',
    image: '/WhatsApp Image 2026-11-28 at 1.56.36 PM.jpeg',
    badge: 'New arrival',
  },
  {
    id: 'navy-banarasi',
    title: "Women's Navy Blue Soft Banarasi Silk Saree",
    detail: 'Golden zari weaving · Floral butti · Unstitched blouse piece',
    price: 799,
    weight: '500 gm',
    category: 'Saree',
    subcategory: 'Banarasi Saree',
    image: '/WhatsApp Image 2026-11-28 at 1.31.43 PM (1).jpeg',
    badge: 'Bestseller',
  },
  {
    id: 'rajwadi-pashmina',
    title: "Women's Pure & Soft Rajwadi Pashmina Silk Saree",
    detail: 'Kashmiri thread-woven pallu · Zari border · Running butti blouse',
    price: 2499,
    weight: '850 gm',
    category: 'Saree',
    subcategory: 'Silk Saree',
    image: '/WhatsApp Image 2026-11-28 at 1.31.48 PM.jpeg',
    badge: 'Just arrived',
  },
  {
    id: 'dola-silk',
    title: 'Traditional Pure Dola Silk Jacquard Weaving Saree',
    detail: 'A vibrant traditional weave for your special celebrations.',
    price: 2699,
    weight: '—',
    category: 'Saree',
    subcategory: 'Designer Saree',
    image: '/WhatsApp Image 2026-11-28 at 1.31.50 PM.jpeg',
    badge: 'Festive pick',
  },
]

const whatsappNumber = '918238854763'
const instagramUrl = 'https://www.instagram.com/narachi_texworld?bqrl=bWZvMHZkM2dhaHBu&utm_source=qr'
const facebookUrl = 'https://www.facebook.com/share/1NHwLhV9Gm/?mibextid=wwXIfr'
const subcategoryNames = categories.flatMap((category) => category.subcategories)

function Icon({ name, size = 18 }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    bag: <><path d="M5 8h14l1 13H4L5 8Z" /><path d="M9 8a3 3 0 0 1 6 0" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
  }
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  )
}

function formatPrice(value) {
  return `₹${value.toLocaleString('en-IN')}`
}

function orderLink(product) {
  const message = `Hello Narachi Texworld! I'm interested in the ${product.title} (${formatPrice(product.price)}). Please share more details.`
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
}

function ProductCard({ product }) {
  const originalPrice = Math.round(product.price * 1.1)
  return (
    <article className="product-card">
      <a className="product-image-link" href={orderLink(product)} target="_blank" rel="noreferrer" aria-label={`Enquire about ${product.title} on WhatsApp`}>
        <img className="product-image" src={product.image} alt={product.title} loading="lazy" />
        <span className="product-badge">{product.badge}</span>
        <span className="quick-view"><Icon name="bag" size={16} /> Enquire</span>
      </a>
      <div className="product-copy">
        <p className="product-category">{product.subcategory}</p>
        <h3>{product.title}</h3>
        <p className="product-detail">{product.detail}</p>
        <div className="product-bottom">
          <div className="price-line">
            <strong>{formatPrice(product.price)}</strong>
            <del>{formatPrice(originalPrice)}</del>
            <span className="discount">10% off</span>
          </div>
          <a className="text-link" href={orderLink(product)} target="_blank" rel="noreferrer">Shop <Icon name="arrow" size={15} /></a>
        </div>
        <p className="weight-note">Weight: {product.weight}</p>
      </div>
    </article>
  )
}

function App() {
  const [page, setPage] = useState(() => window.location.hash.replace('#/', '') || 'home')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedSubcategory, setSelectedSubcategory] = useState('All')
  const [search, setSearch] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const syncPage = () => setPage(window.location.hash.replace('#/', '') || 'home')
    window.addEventListener('hashchange', syncPage)
    return () => window.removeEventListener('hashchange', syncPage)
  }, [])

  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory
    const matchesSubcategory = selectedSubcategory === 'All' || product.subcategory === selectedSubcategory
    const query = search.trim().toLowerCase()
    const matchesSearch = !query || `${product.title} ${product.detail} ${product.subcategory}`.toLowerCase().includes(query)
    return matchesCategory && matchesSubcategory && matchesSearch
  }), [selectedCategory, selectedSubcategory, search])

  const navigate = (nextPage, category = 'All', subcategory = 'All') => {
    setSelectedCategory(category)
    setSelectedSubcategory(subcategory)
    setSearch('')
    setMobileMenuOpen(false)
    window.location.hash = `/${nextPage}`
  }

  const categoryPage = page === 'collections'
  const arrivalsPage = page === 'new-arrivals'
  const heading = categoryPage
    ? selectedCategory === 'All' ? 'Find your festive favourite' : `${selectedCategory}, thoughtfully chosen`
    : arrivalsPage ? 'The newest in our world' : 'A little tradition. A lot of you.'

  return (
    <div className="site-shell">
      <div className="announcement">
        <span>Thoughtful Indian wear, made for your moments</span>
        <a href="tel:+919054909085">Need help? <strong>+91 90549 09085</strong></a>
      </div>

      <header className="site-header">
        <button className="mobile-menu-button" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle navigation" aria-expanded={mobileMenuOpen}>
          <Icon name="menu" size={22} />
        </button>
        <a className="brand" href="#/home" onClick={() => navigate('home')} aria-label="Narachi Texworld home">
          <img src="/logo.jpeg" alt="Narachi Texworld" />
        </a>
        <nav className={`main-nav ${mobileMenuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          <a className={page === 'home' ? 'active' : ''} href="#/home" onClick={() => navigate('home')}>Home</a>
          <a className={arrivalsPage ? 'active' : ''} href="#/new-arrivals" onClick={() => navigate('new-arrivals')}>New arrivals</a>
          <a className={categoryPage && selectedCategory === 'Kurti' ? 'active' : ''} href="#/collections" onClick={() => navigate('collections', 'Kurti')}>Kurti</a>
          <a className={categoryPage && selectedCategory === 'Saree' ? 'active' : ''} href="#/collections" onClick={() => navigate('collections', 'Saree')}>Saree</a>
          <a className={categoryPage && selectedCategory === 'Lehenga Choli' ? 'active' : ''} href="#/collections" onClick={() => navigate('collections', 'Lehenga Choli')}>Lehenga choli</a>
        </nav>
        <a href="#/collections" className="header-search" onClick={() => navigate('collections', 'All')} aria-label="Browse collections">
          <Icon name="search" size={20} /><span>Explore</span>
        </a>
      </header>

      <main>
        {!categoryPage && !arrivalsPage && (
          <>
            <section className="hero-section">
              <div className="hero-copy">
                <p className="eyebrow"><span className="eyebrow-line" /> THE NARACHI EDIT</p>
                <h1>Wear your<br /><em>story</em> beautifully.</h1>
                <p className="hero-description">A thoughtful curation of Indian wear for the days you’ll remember — and all the ones in between.</p>
                <button className="primary-button" onClick={() => navigate('collections', 'All')}>Explore the collection <Icon name="arrow" /></button>
                <div className="hero-note"><span className="note-star">✳</span> Made for the moments that matter</div>
              </div>
              <div className="hero-visual">
                <img src="/WhatsApp Image 2026-11-28 at 1.31.43 PM (2).jpeg" alt="Model wearing a navy blue Banarasi saree" />
                <div className="hero-image-caption"><span>THE BANARASI EDIT</span><span>01 / 03</span></div>
                <div className="hero-seal"><span>ROOTED IN</span><strong>India</strong><span>WORN EVERYWHERE</span></div>
              </div>
              <div className="hero-index">SURAT · EST. WITH LOVE</div>
            </section>

            <section className="category-section section-wrap">
              <div className="section-heading">
                <div><p className="eyebrow">DRESS FOR YOUR MOMENT</p><h2>Explore our collections</h2></div>
                <button className="text-link" onClick={() => navigate('collections', 'All')}>View all collections <Icon name="arrow" size={16} /></button>
              </div>
              <div className="category-grid">
                {categories.map((category, index) => (
                  <button className={`category-card category-card-${index + 1}`} key={category.name} onClick={() => navigate('collections', category.name)}>
                    <img src={category.image} alt="" loading="lazy" />
                    <span className="category-number">0{index + 1}</span>
                    <span className="category-info"><span>{category.description}</span><strong>{category.name}</strong><span className="category-explore">Explore <Icon name="arrow" size={15} /></span></span>
                  </button>
                ))}
              </div>
            </section>

            <section className="featured-section">
              <div className="section-wrap">
                <div className="section-heading">
                  <div><p className="eyebrow">FRESH FROM OUR STUDIO</p><h2>A new kind of heirloom</h2></div>
                  <button className="text-link" onClick={() => navigate('new-arrivals')}>Shop new arrivals <Icon name="arrow" size={16} /></button>
                </div>
                <div className="product-grid">
                  {products.slice(0, 3).map((product) => <ProductCard key={product.id} product={product} />)}
                </div>
              </div>
            </section>
          </>
        )}

        {(categoryPage || arrivalsPage) && (
          <section className="listing-section section-wrap">
            <div className="collection-intro">
              <p className="eyebrow"><span className="eyebrow-line" /> NARACHI TEXWORLD / {arrivalsPage ? 'JUST ARRIVED' : 'COLLECTIONS'}</p>
              <h1>{heading}</h1>
              <p>{arrivalsPage ? 'Meet the pieces we can’t wait for you to make your own.' : 'Find the colours, craft and little details that feel just like you.'}</p>
            </div>
            <div className="collection-tabs" aria-label="Product categories">
              <button className={selectedCategory === 'All' ? 'selected' : ''} onClick={() => { setSelectedCategory('All'); setSelectedSubcategory('All') }}>All collections</button>
              {categories.map(({ name }) => <button key={name} className={selectedCategory === name ? 'selected' : ''} onClick={() => { setSelectedCategory(name); setSelectedSubcategory('All') }}>{name}</button>)}
            </div>
            <div className="subcategory-list" aria-label="Filter by style">
              {subcategoryNames.filter((name) => selectedCategory === 'All' || categories.find((category) => category.name === selectedCategory)?.subcategories.includes(name)).map((name) => (
                <button key={name} className={selectedSubcategory === name ? 'selected' : ''} onClick={() => setSelectedSubcategory(selectedSubcategory === name ? 'All' : name)}>{name}</button>
              ))}
            </div>
            <div className="listing-toolbar">
              <p><strong>{visibleProducts.length}</strong> {visibleProducts.length === 1 ? 'piece' : 'pieces'} to fall in love with</p>
              <label className="search-field"><Icon name="search" size={18} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search the collection" aria-label="Search products" /></label>
            </div>
            {visibleProducts.length > 0 ? (
              <div className="product-grid listing-grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div>
            ) : (
              <div className="empty-state">
                <span className="empty-flower">✳</span>
                <h2>Something lovely is on its way.</h2>
                <p>We’re curating this edit now. Message us and we’ll help you find just the right piece.</p>
                <a className="primary-button" href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hello Narachi Texworld! Please share your latest ${selectedSubcategory !== 'All' ? selectedSubcategory : selectedCategory} collection.`)}`} target="_blank" rel="noreferrer">Ask us on WhatsApp <Icon name="arrow" /></a>
              </div>
            )}
          </section>
        )}

        <section className="promise-strip">
          <div><span className="promise-icon">✳</span><p><strong>Made for moments</strong><span>Pieces that feel like you</span></p></div>
          <div><span className="promise-icon">↗</span><p><strong>Surat to your doorstep</strong><span>Thoughtfully packed, always</span></p></div>
          <div><span className="promise-icon">♡</span><p><strong>Here to help</strong><span>Personal styling on WhatsApp</span></p></div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <img src="/logo.jpeg" alt="Narachi Texworld" />
            <p>Indian wear with a little more meaning.<br />Made for your moments, from our home in Surat.</p>
            <div className="social-links"><a href={instagramUrl} target="_blank" rel="noreferrer">Instagram <Icon name="arrow" size={14} /></a><a href={facebookUrl} target="_blank" rel="noreferrer">Facebook <Icon name="arrow" size={14} /></a></div>
          </div>
          <div className="footer-column"><h3>Explore</h3><a href="#/home" onClick={() => navigate('home')}>Home</a><a href="#/new-arrivals" onClick={() => navigate('new-arrivals')}>New arrivals</a>{categories.map(({ name }) => <a key={name} href="#/collections" onClick={() => navigate('collections', name)}>{name}</a>)}</div>
          <div className="footer-column"><h3>We’re here for you</h3><a href="tel:+919054909085">Customer care: +91 90549 09085</a><a href="https://wa.me/918238854763" target="_blank" rel="noreferrer">WhatsApp: +91 82388 54763</a><a href="mailto:NarachiTexworld@Gmail.Com">NarachiTexworld@Gmail.Com</a><p className="address"><Icon name="pin" size={16} /> 007 Fairmount Park, opposite Orange Business Park, near RTM 2, Saroli, Surat – 395010</p></div>
          <div className="footer-column bank-details"><h3>Bank transfer</h3><p>NARACHI ENTERPRISES</p><p>Axis Bank, Surat · Current Account</p><details><summary>View account details</summary><p>Account no.: 920020058288961</p><p>IFSC: UTIB0000848</p></details></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Narachi Texworld · A brand of Narachi Enterprises</span><span>Made with care in Surat, India</span></div>
      </footer>

      <a className="floating-whatsapp" href="https://wa.me/918238854763" target="_blank" rel="noreferrer" aria-label="Chat with Narachi Texworld on WhatsApp">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .14 5.36.14 11.94c0 2.1.55 4.15 1.6 5.96L.05 24l6.25-1.64a11.9 11.9 0 0 0 5.77 1.47h.01c6.58 0 11.94-5.36 11.94-11.94 0-3.19-1.24-6.19-3.5-8.41Zm-8.44 18.33h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.71.97.99-3.62-.23-.37a9.88 9.88 0 0 1-1.52-5.26c0-5.46 4.45-9.9 9.91-9.9a9.83 9.83 0 0 1 7 2.9 9.84 9.84 0 0 1 2.9 7c0 5.46-4.45 9.9-9.92 9.9Zm5.44-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.8-1.49-1.79-1.66-2.09-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.38-.27.3-1.04 1.02-1.04 2.48s1.06 2.87 1.21 3.07c.15.2 2.09 3.18 5.05 4.46.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.08-.13-.27-.2-.57-.35Z" /></svg>
        <span>Chat with us</span>
      </a>
    </div>
  )
}

export default App

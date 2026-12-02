'use client'

import { useEffect, useState, useRef } from 'react'
import { ArrowDownRight, ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, CircleArrowOutUpRight, Menu, MoveRight, Plus, X } from 'lucide-react'
const services = [
  { number: '01', title: 'Reels Campaign', copy: 'Short-form video strategies designed to maximize reach and skyrocket engagement.', tags: ['TikTok', 'Instagram', 'Shorts'] },
  { number: '02', title: 'Designs Campaign', copy: 'Eye-catching visuals and ad creatives that perfectly communicate your brand value.', tags: ['Branding', 'Ad Creatives', 'Visuals'] },
  { number: '03', title: 'Social Media Marketing', copy: 'Data-driven social strategies to grow your audience and build community trust.', tags: ['Strategy', 'Management', 'Growth'] },
  { number: '04', title: 'Content Creation', copy: 'High-quality, purpose-driven content tailored to resonate with your target market.', tags: ['Copywriting', 'Creative', 'Planning'] },
  { number: '05', title: 'Video Editing', copy: 'Professional post-production that turns raw footage into compelling stories.', tags: ['Post-Production', 'VFX', 'Color Grading'] },
  { number: '06', title: 'Website & Development', copy: 'Custom, responsive web experiences optimized for performance and conversions.', tags: ['Next.js', 'UI/UX', 'E-commerce'] },
]

// داتا الفلتر الخاصة بـ Portfolio
// داتا الفلتر الخاصة بـ Portfolio
const portfolioFilters = [
  { name: 'All Projects', value: '*' },
  { name: 'Gym', value: 'gym' },
  { name: 'Products', value: 'products' },
  { name: 'Beauty Salon', value: 'beauty-salon' },
  { name: 'Academy', value: 'academy' },
  { name: 'Workspaces', value: 'workspaces' },
  { name: 'Furniture', value: 'furniture' },
  { name: 'Medical', value: 'medical' },
  { name: 'Events', value: 'events' },
  { name: 'Cafe', value: 'cafe' },
  { name: 'Bloggers', value: 'bloggers' },
]

// ==========================================
// PORTFOLIO PROJECTS
// ==========================================

const portfolioItems = [

  // ------------------------------------------
  // 1. GYM PROJECTS
  // ------------------------------------------
  {
    id: 1,
    category: 'Gym',
    filter: 'gym',
    title: 'Power Fitness',
img: '/assets/img/portfolio/gym.jpeg',
  },

  {
    id: 2,
    category: 'Gym',
    filter: 'gym',
    title: 'Fitness Club',
    img: '/assets/img/portfolio/gym-2.jpg',
  },


  // ------------------------------------------
  // 2. PRODUCTS PROJECTS
  // ------------------------------------------
  {
    id: 3,
    category: 'Products',
    filter: 'products',
    title: 'New Tech Launch',
    img: '/assets/img/portfolio/product-1.jpg',
  },

  {
    id: 4,
    category: 'Products',
    filter: 'products',
    title: 'Smart Store',
    img: '/assets/img/portfolio/product-2.jpg',
  },


  // ------------------------------------------
  // 3. BEAUTY SALON PROJECTS
  // ------------------------------------------
  {
    id: 5,
    category: 'Beauty Salon',
    filter: 'beauty-salon',
    title: 'Glow Studio',
    img: '/assets/img/portfolio/beauty-1.jpg',
  },


  // ------------------------------------------
  // 4. ACADEMY PROJECTS
  // ------------------------------------------
  {
    id: 6,
    category: 'Academy',
    filter: 'academy',
    title: 'Future Leaders',
    img: '/assets/img/portfolio/academy-1.jpg',
  },


  // ------------------------------------------
  // 5. WORKSPACES PROJECTS
  // ------------------------------------------
  {
    id: 7,
    category: 'Workspaces',
    filter: 'workspaces',
    title: 'Tech Hub',
    img: '/assets/img/portfolio/workspace-1.jpg',
  },


  // ------------------------------------------
  // 6. CAFE PROJECTS
  // ------------------------------------------
  {
    id: 8,
    category: 'Cafe',
    filter: 'cafe',
    title: 'Morning Brew',
    img: '/assets/img/portfolio/cafe-1.jpg',
  },

];

const quotes = [
  { quote: 'SALFAR HUB understood the feeling we wanted before we could articulate it. Our new identity changed the quality of every conversation.', name: 'Rana H.', role: 'Founder, Noma House', result: '4.7x ROAS' },
  { quote: 'They turned our scattered ideas into a system that finally feels like us — and our customers noticed immediately.', name: 'Marcus V.', role: 'Co-founder, Arc Supply', result: '+164% revenue' },
  { quote: 'The work is beautiful, but more importantly, it works. We are attracting the kind of clients we used to chase.', name: 'Leila S.', role: 'Director, Kinetic Form', result: '+218% leads' },
]

function MagneticButton({ children, href = '#contact' }: { children: React.ReactNode; href?: string }) {
  return <a className="magnetic-button" href={href}><span>{children}</span><ArrowUpRight size={18} /></a>
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="section-label"><span className="eyebrow-dot" />{children}</div>
}

export default function Page() {
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  // حالات Portfolio
  const [activeFilter, setActiveFilter] = useState('*')
  const [activeWork, setActiveWork] = useState<number | null>(null)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)
  const touchStartX = useRef<number | null>(null)

  const [quoteIndex, setQuoteIndex] = useState(0)
  const [cursor, setCursor] = useState({ x: -100, y: -100, label: '' })

  const servicesRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => setProgress((value) => Math.min(value + 4, 100)), 28)
    const done = window.setTimeout(() => setLoading(false), 900)
    const move = (event: PointerEvent) => setCursor((current) => ({ ...current, x: event.clientX, y: event.clientY }))
    window.addEventListener('pointermove', move)
    return () => { window.clearInterval(timer); window.clearTimeout(done); window.removeEventListener('pointermove', move) }
  }, [])

  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [loading])

  const setCursorLabel = (label: string) => setCursor((current) => ({ ...current, label }))
  const quote = quotes[quoteIndex]

  // فلترة المشاريع وحركة كتاب البورتفوليو
  const filteredItems = activeFilter === '*'
    ? portfolioItems
    : portfolioItems.filter(item => item.filter === activeFilter)

  const currentWork = activeWork ? portfolioItems.find(p => p.id === activeWork) : null

  useEffect(() => {
    if (!currentWork) return

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveWork(null)
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [currentWork])

  useEffect(() => {
    setCurrentSlide(0)
  }, [activeFilter])

  const getPortfolioItem = (offset: number) => {
    if (filteredItems.length === 0) return null
    const index = (currentSlide + offset + filteredItems.length) % filteredItems.length
    return filteredItems[index]
  }

  const nextPortfolioSlide = () => {
    setCurrentSlide(current => (current + 1) % filteredItems.length)
  }

  const previousPortfolioSlide = () => {
    setCurrentSlide(current => (current - 1 + filteredItems.length) % filteredItems.length)
  }

  const handlePortfolioTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.changedTouches[0]?.screenX ?? null
  }

  const handlePortfolioTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || filteredItems.length < 2) return
    const distance = event.changedTouches[0].screenX - touchStartX.current
    if (Math.abs(distance) > 45) {
      if (distance < 0) nextPortfolioSlide()
      else previousPortfolioSlide()
    }
    touchStartX.current = null
  }

  // وظائف الماوس للسلايدر
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!servicesRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - servicesRef.current.offsetLeft);
    setScrollLeft(servicesRef.current.scrollLeft);
  }
  const handleMouseLeave = () => setIsDragging(false);
  const handleMouseUp = () => setIsDragging(false);
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !servicesRef.current) return;
    e.preventDefault();
    const x = e.pageX - servicesRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    servicesRef.current.scrollLeft = scrollLeft - walk;
  }

  const scrollServices = (direction: 'left' | 'right') => {
    if (servicesRef.current) {
      const scrollAmount = window.innerWidth > 800 ? 340 : 280;
      servicesRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      })
    }
  }

  return (
    <main className="site-shell">
      <div className={`preloader ${loading ? '' : 'preloader-hidden'}`} aria-hidden={!loading}>
        <div className="preloader-top"><span>SALFAR HUB</span><span>EST. 2024</span></div>
        <div className="loader-center"><p>Independent creative agency</p><strong>{progress}<sup>%</sup></strong><div className="loader-line"><i style={{ width: `${progress}%` }} /></div></div>
        <div className="preloader-bottom"><span>Loading experience</span><span>Digital / Human / Results</span></div>
      </div>

      <div className="custom-cursor" style={{ transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)` }}><span className={cursor.label ? 'cursor-label visible' : 'cursor-label'}>{cursor.label}</span></div>

      <nav className="nav-wrap">
        <a className="brand" href="#top" onMouseEnter={() => setCursorLabel('TOP')} onMouseLeave={() => setCursorLabel('')}><span className="brand-mark">S</span><span>SALFAR<br />HUB</span></a>
        <div className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a><a href="#work" onClick={() => setMenuOpen(false)}>Selected work</a><a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <MagneticButton>Start a project</MagneticButton>
        </div>
        <button className="menu-button" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </nav>

      <section className="hero" id="top">
        <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
        <div className="hero-topline"><span>Independent digital agency</span><span>Scroll to explore <ArrowDownRight size={16} /></span></div>
        <div className="hero-content"><p className="hero-kicker reveal">Creative partner for ambitious brands</p><h1 className="hero-title reveal">SALFAR HUB<br /><em> IS</em><br /> MARKETING AGENCY<span className="title-dot">.</span></h1><div className="hero-bottom reveal"><p>We help businesses look premium, attract customers, and generate real results.</p><MagneticButton>Start a project</MagneticButton></div></div>
        <div className="hero-side">S / 01</div>
      </section>

      <section className="marquee-section" aria-label="Our capabilities">
        <div className="marquee-track">
          <span>SALFAR HUB <b>✦</b> Marketing <b>✦</b> Social media marketing <b>✦</b> Content creation <b>✦</b> Media production <b>✦</b></span>
          <span aria-hidden="true">SALFAR HUB <b>✦</b> Marketing <b>✦</b> Social media marketing <b>✦</b> Content creation <b>✦</b> Media production <b>✦</b></span>
        </div>
        <div className="marquee-track marquee-reverse">
          <span>Look premium <b>✦</b> Attract customer <b>✦</b> Real results <b>✦</b> Creative Campaigns <b>✦</b> Reels <b>✦</b> Designs <b>✦</b></span>
          <span aria-hidden="true">Look premium <b>✦</b> Attract customer <b>✦</b> Real results <b>✦</b> Creative Campaigns <b>✦</b> Reels <b>✦</b> Designs <b>✦</b></span>
        </div>
      </section>

      <section className="services-section section-pad" id="services">
        <div className="services-header-wrap">
          <div className="section-intro" style={{ margin: 0 }}>
            <SectionLabel>What we do</SectionLabel>
            <h2>Built for brands<br /><em>with ambition.</em></h2>
            <p>Strategy, creative, and performance under one roof. No noise. Just work that moves the needle.</p>
          </div>
          <div className="carousel-controls desktop-controls" style={{ paddingBottom: '1rem' }}>
            <button aria-label="Previous service" onClick={() => scrollServices('left')}><ChevronLeft /></button>
            <button aria-label="Next service" onClick={() => scrollServices('right')}><ChevronRight /></button>
          </div>
        </div>

        <div
          className={`services-grid ${isDragging ? 'dragging' : ''}`}
          ref={servicesRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
        >
          {services.map((service) => (
            <article className="service-card" key={service.number} onMouseEnter={() => setCursorLabel('VIEW')} onMouseLeave={() => setCursorLabel('')}>
              <div className="card-top">
                <span>{service.number}</span>
                <MoveRight size={20} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.copy}</p>
              <div className="tag-row">
                {service.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </article>
          ))}
        </div>

        <div className="carousel-controls mobile-controls">
          <button aria-label="Previous service" onClick={() => scrollServices('left')}><ChevronLeft /></button>
          <button aria-label="Next service" onClick={() => scrollServices('right')}><ChevronRight /></button>
        </div>
      </section>

      {/* Portfolio — 3D page-turn book */}
      <section className="portfolio-section section-pad" id="work">
        <div className="section-intro" style={{ marginBottom: '3rem' }}>
          <SectionLabel>Portfolio</SectionLabel>
          <h2>Our Latest<br /><em>Masterpieces.</em></h2>
        </div>

        <div className="portfolio-layout">
          <aside className="portfolio-sidebar">
            <div className="filters-wrapper">
              <button
                type="button"
                className="filters-toggle"
                onClick={() => setFiltersOpen(open => !open)}
                aria-expanded={filtersOpen}
                aria-controls="portfolio-filter-list"
              >
                <span>
                  {portfolioFilters.find(filter => filter.value === activeFilter)?.name || 'Categories'}
                </span>
                <ChevronDown size={20} className={filtersOpen ? 'rotated' : ''} />
              </button>

              <ul
                id="portfolio-filter-list"
                className={`portfolio-filters ${filtersOpen ? 'filters-open' : ''}`}
              >
                {portfolioFilters.map(filter => (
                  <li
                    key={filter.value}
                    className={activeFilter === filter.value ? 'filter-active' : ''}
                  >
                    <button
                      type="button"
                      className="portfolio-filter-option"
                      aria-pressed={activeFilter === filter.value}
                      onClick={() => {
                        setActiveFilter(filter.value)
                        setCurrentSlide(0)
                        setFiltersOpen(false)
                      }}
                    >
                      {filter.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="portfolio-book">
            <div
              className="book-stage"
              onTouchStart={handlePortfolioTouchStart}
              onTouchEnd={handlePortfolioTouchEnd}
            >
              {filteredItems.length === 0 ? (
                <div className="portfolio-empty">
                  <span>No projects in this category yet.</span>
                </div>
              ) : (
                <div className={`book-pages ${filteredItems.length === 1 ? 'one-page' : filteredItems.length === 2 ? 'two-pages' : ''}`}>
                  {(filteredItems.length === 1
                    ? [{ item: filteredItems[0], position: 'center' }]
                    : filteredItems.length === 2
                      ? [
                          { item: getPortfolioItem(0), position: 'left' },
                          { item: getPortfolioItem(1), position: 'right' },
                        ]
                      : [
                          { item: getPortfolioItem(-1), position: 'left' },
                          { item: getPortfolioItem(0), position: 'center' },
                          { item: getPortfolioItem(1), position: 'right' },
                        ]
                  ).filter(({ item }) => item !== null).map(({ item, position }) => (
                    <article
                      className={`book-page page-${position}`}
                      key={`${item!.id}-${position}-${currentSlide}`}
                    >
                      <div className="portfolio-wrap">
                        <img src={item!.img} alt={item!.title} loading="lazy" />
                        <div className="portfolio-info">
                          <div className="content">
                            <span className="category">{item!.category}</span>
                            <h4>{item!.title}</h4>
                            <div className="portfolio-links">
                              <button
                                type="button"
                                aria-label={`View ${item!.title}`}
                                onClick={() => setActiveWork(item!.id)}
                                onMouseEnter={() => setCursorLabel('VIEW')}
                                onMouseLeave={() => setCursorLabel('')}
                              >
                                <Plus size={20} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>

            {filteredItems.length > 1 && (
              <div className="book-controls" aria-label="Portfolio navigation">
                <button
                  type="button"
                  className="book-arrow"
                  onClick={previousPortfolioSlide}
                  aria-label="Previous projects"
                >
                  <ChevronLeft size={21} />
                </button>

                <div className="book-counter" aria-live="polite">
                  <span>{String(currentSlide + 1).padStart(2, '0')}</span>
                  <span className="counter-line" />
                  <span>{String(filteredItems.length).padStart(2, '0')}</span>
                </div>

                <button
                  type="button"
                  className="book-arrow"
                  onClick={nextPortfolioSlide}
                  aria-label="Next projects"
                >
                  <ChevronRight size={21} />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="impact-section section-pad" id="about"><div className="impact-heading"><SectionLabel>The numbers</SectionLabel><h2>Small team.<br /><em>Big energy.</em></h2></div><div className="bento-grid"><div className="bento bento-large"><span>Avg. campaign ROAS</span><strong>4.7<span>x</span></strong><p>Turning ad spend into actual momentum.</p></div><div className="bento"><span>Campaigns launched</span><strong>80<span>+</span></strong><p>Across 12 industries</p></div><div className="bento bento-accent"><span>Based in</span><strong>PK<span>/</span>∞</strong><p>Working everywhere</p></div><div className="bento"><span>Client retention</span><strong>92<span>%</span></strong><p>Because good work compounds</p></div></div></section>

      <section className="testimonial-section section-pad"><div className="testimonial-top"><SectionLabel>Kind words</SectionLabel><div className="carousel-controls"><button aria-label="Previous testimonial" onClick={() => setQuoteIndex((quoteIndex - 1 + quotes.length) % quotes.length)}><ChevronLeft /></button><span>0{quoteIndex + 1} / 0{quotes.length}</span><button aria-label="Next testimonial" onClick={() => setQuoteIndex((quoteIndex + 1) % quotes.length)}><ChevronRight /></button></div></div><div className="quote-mark">“</div><blockquote>{quote.quote}</blockquote><div className="quote-footer"><div><strong>{quote.name}</strong><span>{quote.role}</span></div><strong className="quote-result">{quote.result}</strong></div></section>

      <section className="final-cta" id="contact"><div className="cta-line"><span>Have a good one?</span><span>Let&apos;s make it great.</span></div><h2>Ready to look<br /><em>premium?</em> <a href="mailto:hello@salfarhub.com" onMouseEnter={() => setCursorLabel('TALK')} onMouseLeave={() => setCursorLabel('')}><span>Let&apos;s talk</span><CircleArrowOutUpRight /></a></h2><div className="cta-orbit" /></section>

      <footer className="footer"><a className="brand" href="#top"><span className="brand-mark">S</span><span>SALFAR<br />HUB</span></a><div className="footer-links"><div><span>Navigate</span><a href="#services">Services</a><a href="#work">Work</a><a href="#about">About</a></div><div><span>Say hello</span><a href="mailto:hello@salfarhub.com">hello@salfarhub.com</a><a href="#contact">Start a project</a></div></div><div className="footer-bottom"><span>© 2024 SALFAR HUB. All rights reserved.</span><span>Digital / Human / Results</span><a href="#top">Back to top <ArrowUpRight size={14} /></a></div></footer>

      {currentWork && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${currentWork.title} details`}
          onClick={() => setActiveWork(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'clamp(12px, 3vw, 36px)',
            background: 'rgba(8, 7, 12, 0.88)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
          }}
        >
          <div
            className="case-modal"
            onClick={(event) => event.stopPropagation()}
            style={{
              position: 'relative',
              width: 'min(1120px, 94vw)',
              maxHeight: '90vh',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              border: '1px solid rgba(255,255,255,0.13)',
              borderRadius: '18px',
              background: '#15121a',
              boxShadow: '0 28px 100px rgba(0,0,0,0.6)',
            }}
          >
            <button
              className="modal-close"
              type="button"
              aria-label="Close modal"
              onClick={() => setActiveWork(null)}
              style={{
                position: 'absolute',
                top: '14px',
                right: '14px',
                zIndex: 3,
                display: 'grid',
                placeItems: 'center',
                width: '42px',
                height: '42px',
                border: '1px solid rgba(255,255,255,0.24)',
                borderRadius: '50%',
                color: '#fff',
                background: 'rgba(10,10,12,0.72)',
                cursor: 'pointer',
                backdropFilter: 'blur(8px)',
              }}
            >
              <X size={20} />
            </button>

            <div
              className="modal-visual"
              style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '100%',
                height: 'clamp(260px, 64vh, 680px)',
                minHeight: 0,
                boxSizing: 'border-box',
                padding: 'clamp(12px, 2.5vw, 28px)',
                background: 'radial-gradient(ellipse at center, #292331 0%, #111015 72%)',
                overflow: 'hidden',
              }}
            >
              <img
                src={currentWork.img}
                alt={currentWork.title}
                style={{
                  display: 'block',
                  width: 'auto',
                  height: 'auto',
                  maxWidth: '100%',
                  maxHeight: '100%',
                  objectFit: 'contain',
                  objectPosition: 'center',
                  borderRadius: '8px',
                  boxShadow: '0 12px 42px rgba(0,0,0,0.35)',
                }}
              />
              <span
                style={{
                  position: 'absolute',
                  left: 'clamp(18px, 3vw, 32px)',
                  bottom: 'clamp(18px, 3vw, 30px)',
                  padding: '7px 12px',
                  border: '1px solid rgba(255,255,255,0.16)',
                  borderRadius: '999px',
                  color: '#fff',
                  background: 'rgba(12,10,16,0.72)',
                  fontSize: '11px',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  backdropFilter: 'blur(8px)',
                }}
              >
                {currentWork.category} / {String(currentWork.id).padStart(2, '0')}
              </span>
            </div>

            <div
              className="modal-copy"
              style={{
                flex: '0 0 auto',
                padding: 'clamp(18px, 3vw, 28px) clamp(20px, 4vw, 42px)',
                borderTop: '1px solid rgba(255,255,255,0.09)',
                background: '#15121a',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '18px', flexWrap: 'wrap' }}>
                <div>
                  <div style={{ marginBottom: '8px', color: '#b7a5c9', fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase' }}>
                    Selected work · {currentWork.category}
                  </div>
                  <h2 style={{ margin: 0, color: '#fff', fontSize: 'clamp(22px, 3vw, 34px)', lineHeight: 1.1 }}>
                    {currentWork.title}
                  </h2>
                </div>
                <span style={{ color: 'rgba(255,255,255,0.48)', fontSize: '11px', letterSpacing: '0.12em' }}>
                  SALFAR HUB / PORTFOLIO
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
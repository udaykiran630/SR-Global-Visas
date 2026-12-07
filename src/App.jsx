import { useEffect, useRef, useState } from 'react';
import heroBg from './assets/hero-bg.jpg';
import srMark from './assets/sr-mark.png';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckCircleIcon,
  CheckIcon,
  CloseIcon,
  GlobeIcon,
  HomeIcon,
  LayersIcon,
  MailIcon,
  MapPinIcon,
  MenuIcon,
  MessageCircleIcon,
  PhoneIcon,
  PlaneIcon,
  ServiceIcon,
  SmileIcon,
  StarIcon,
  StarRow,
} from './components/Icons';
import {
  CONTACT_INFO,
  DESTINATIONS,
  HIGHLIGHTS,
  MARQUEE_ITEMS,
  NAV_LINKS,
  PROCESS_STEPS,
  REVIEWS,
  SERVICES,
} from './data/siteData';

const DEST_FILTERS = ['All', 'Study', 'Work & PR', 'Visit'];

const MOBILE_DOCK_TABS = [
  { id: 'home', label: 'Home', href: '#home', Icon: HomeIcon },
  { id: 'services', label: 'Services', href: '#services', Icon: LayersIcon },
  { id: 'destinations', label: 'Countries', href: '#destinations', Icon: GlobeIcon },
  { id: 'reviews', label: 'Reviews', href: '#reviews', Icon: StarIcon },
  { id: 'contact', label: 'Contact', href: '#contact', Icon: MessageCircleIcon },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [navScrolled, setNavScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [reviewsPaused, setReviewsPaused] = useState(false);
  const [loadPct, setLoadPct] = useState(18);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [destFilter, setDestFilter] = useState('All');
  const [heroTilt, setHeroTilt] = useState({ rx: 0, ry: 0 });
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    visaType: SERVICES[0].title,
    destination: DESTINATIONS[0].name,
    notes: '',
  });
  const [submittedNotice, setSubmittedNotice] = useState('');
  const rootRef = useRef(null);

  // Real resource-aware 60fps preloader (tracks images, fonts, and document load)
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setLoadPct(100);
      setPreloaderDone(true);
      return undefined;
    }

    let cancelled = false;
    let targetPct = 22;
    let currentPct = 8;
    const startedAt = performance.now();
    const minDuration = 1350;

    const bumpTarget = (next) => {
      if (next > targetPct) targetPct = next;
    };

    const preloadImg = (src, milestone) =>
      new Promise((resolve) => {
        const img = new Image();
        img.onload = img.onerror = () => {
          bumpTarget(milestone);
          resolve();
        };
        img.src = src;
        if (img.complete) {
          bumpTarget(milestone);
          resolve();
        }
      });

    const fontsReady = document.fonts?.ready
      ? document.fonts.ready.then(() => bumpTarget(86))
      : Promise.resolve().then(() => bumpTarget(86));

    const winReady =
      document.readyState === 'complete'
        ? Promise.resolve()
        : new Promise((resolve) => window.addEventListener('load', resolve, { once: true }));

    Promise.all([
      preloadImg(srMark, 48),
      preloadImg(heroBg, 74),
      fontsReady,
      winReady,
    ]).then(() => {
      if (!cancelled) bumpTarget(100);
    });

    // Safety fallback in case an external font stalls
    const safetyTimer = window.setTimeout(() => {
      if (!cancelled) bumpTarget(100);
    }, 3200);

    let rafId;
    const tick = (now) => {
      if (cancelled) return;
      const elapsed = now - startedAt;
      const timeCap = Math.min(96, 12 + (elapsed / minDuration) * 86);
      const effectiveTarget = targetPct === 100 && elapsed >= minDuration ? 100 : Math.min(targetPct, timeCap);

      currentPct += (effectiveTarget - currentPct) * 0.14;
      if (effectiveTarget === 100 && currentPct > 99.2) {
        currentPct = 100;
      }

      const rounded = Math.min(100, Math.round(currentPct));
      setLoadPct(rounded);

      if (rounded >= 100 && elapsed >= minDuration) {
        window.setTimeout(() => {
          if (!cancelled) setPreloaderDone(true);
        }, 280);
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'about', 'services', 'destinations', 'reviews', 'contact'];
    const handleScroll = () => {
      const top = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setNavScrolled(top > 24);
      setScrollProgress(docHeight > 0 ? Math.min(100, (top / docHeight) * 100) : 0);

      const probe = top + 160;
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) {
          current = id;
        }
      }
      setActiveSection(current === 'about' ? 'home' : current);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const nodes = rootRef.current?.querySelectorAll('.reveal');
    if (!nodes?.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    nodes.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [destFilter]);

  const handleHeroMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setHeroTilt({ rx: (-y * 10).toFixed(2), ry: (x * 12).toFixed(2) });
  };

  const handleCardSpotlight = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  const handleSelectService = (serviceTitle) => {
    setFormState((prev) => ({ ...prev, visaType: serviceTitle }));
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const buildInquiryBody = () =>
    [
      'Hello SR Global Visas & Immigration,',
      `Name: ${formState.name || 'Prospective Applicant'}`,
      `Phone: ${formState.phone || 'Not provided'}`,
      `Visa Service: ${formState.visaType}`,
      `Target Destination: ${formState.destination}`,
      formState.notes ? `Details: ${formState.notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');

  const handleWhatsAppSubmit = (event) => {
    event.preventDefault();
    const message = encodeURIComponent(buildInquiryBody());
    window.open(`${CONTACT_INFO.whatsappUrl}?text=${message}`, '_blank', 'noopener,noreferrer');
    setSubmittedNotice('Opening WhatsApp with your visa consultation details.');
  };

  const handleEmailSubmit = () => {
    const subject = encodeURIComponent(
      `Visa Consultation Request - ${formState.visaType} (${formState.destination})`
    );
    const body = encodeURIComponent(buildInquiryBody());
    window.location.href = `${CONTACT_INFO.emailHref}?subject=${subject}&body=${body}`;
    setSubmittedNotice('Opening your email client addressed to srglobalvisas@gmail.com.');
  };

  const filteredDestinations =
    destFilter === 'All'
      ? DESTINATIONS
      : DESTINATIONS.filter((item) => item.category === destFilter);

  return (
    <div ref={rootRef}>
      {/* ==================== REAL FLIGHT & ASSET LOADING ANIMATION ==================== */}
      <div
        className={`preloader-overlay ${preloaderDone ? 'is-done' : ''}`}
        aria-hidden={preloaderDone}
      >
        <div className="preloader-card">
          <div className="preloader-orbit">
            <div className="preloader-pulse-ring" />
            <div className="preloader-radar" />
            <div className="preloader-ring" />
            <div className="preloader-plane-orbit">
              <div className="preloader-plane-dot">
                <PlaneIcon className="ui-icon-sm" />
              </div>
            </div>
            <img src={srMark} alt="SR Global Visas" className="preloader-logo" />
          </div>

          <div className="preloader-title">SR GLOBAL</div>
          <div className="preloader-subtitle">VISAS AND IMMIGRATION</div>

          <div className="preloader-status inline-icon-gap">
            {loadPct >= 100 ? (
              <>
                <CheckCircleIcon className="ui-icon-sm" />
                <span>READY FOR TAKEOFF</span>
              </>
            ) : loadPct >= 70 ? (
              <span>VERIFYING REVIEWS &amp; DESK</span>
            ) : loadPct >= 40 ? (
              <span>LOADING DESTINATIONS &amp; ROUTES</span>
            ) : (
              <span>CONNECTING GLOBAL VISA NETWORK</span>
            )}
          </div>

          <div className="preloader-route-row">
            <span className="route-code">HYD</span>
            <div className="preloader-track">
              <div className="preloader-fill" style={{ width: `${loadPct}%` }} />
              <span
                className="route-plane-marker"
                style={{ left: `calc(${loadPct}% - 10px)` }}
                aria-hidden="true"
              >
                <PlaneIcon className="ui-icon-sm" />
              </span>
            </div>
            <span className="route-code">GLOBAL</span>
          </div>

          <div className="preloader-pct-row">
            <span>Loading Experience</span>
            <span className="preloader-pct">{loadPct}%</span>
          </div>
        </div>
      </div>

      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />

      {/* ==================== GLASSMORPHIC NAVBAR & MOBILE APP BAR ==================== */}
      <header className={`top-nav ${navScrolled ? 'is-scrolled' : ''}`}>
        <div className="top-nav-inner">
          <a href="#home" className="nav-brand" onClick={() => setMenuOpen(false)}>
            <img src={srMark} alt="SR Global Visas Logo" className="nav-logo" />
            <span className="nav-brand-text">
              <span className="nav-brand-title">SR GLOBAL</span>
              <span className="nav-brand-sub">VISAS AND IMMIGRATION</span>
            </span>
          </a>

          <div className="mobile-top-actions">
            <a
              href={CONTACT_INFO.phoneHref}
              className="mobile-call-btn"
              aria-label="Call SR Global Visas"
            >
              <PhoneIcon className="ui-icon-sm" />
            </a>
            <button
              type="button"
              className="mobile-menu-toggle"
              aria-expanded={menuOpen}
              aria-label="Toggle navigation menu"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span>{menuOpen ? 'Close' : 'Menu'}</span>
              {menuOpen ? <CloseIcon className="ui-icon-sm" /> : <MenuIcon className="ui-icon-sm" />}
            </button>
          </div>

          <nav
            className={`nav-links ${menuOpen ? 'is-open' : ''}`}
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={
                  item.label === 'CONTACT' ? 'nav-link-cta inline-icon-gap' : 'nav-link'
                }
                onClick={() => setMenuOpen(false)}
              >
                {item.label === 'CONTACT' ? (
                  <>
                    <span>Free Assessment</span>
                    <ArrowRightIcon className="ui-icon-sm" />
                  </>
                ) : (
                  item.label
                )}
              </a>
            ))}

            <div className="drawer-cta-row">
              <a
                href={CONTACT_INFO.phoneHref}
                className="drawer-quick-btn"
                onClick={() => setMenuOpen(false)}
              >
                <PhoneIcon className="ui-icon-sm" />
                <span>Call Now</span>
              </a>
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="drawer-quick-btn"
                onClick={() => setMenuOpen(false)}
              >
                <MessageCircleIcon className="ui-icon-sm" />
                <span>WhatsApp</span>
              </a>
            </div>
          </nav>
        </div>
      </header>

      <main>
        {/* ==================== MODERN ANIMATED HERO ==================== */}
        <section id="home" className="hero-modern" aria-label="SR Global Visas & Immigration Hero">
          <div
            className="hero-bg-layer"
            style={{ backgroundImage: `url(${heroBg})` }}
            aria-hidden="true"
          />
          <div className="hero-grid-overlay" aria-hidden="true" />
          <div className="ambient-orb orb-green" aria-hidden="true" />
          <div className="ambient-orb orb-yellow" aria-hidden="true" />
          <div className="ambient-orb orb-blue" aria-hidden="true" />

          <div className="hero-container">
            <div>
              <div className="hero-pill">
                <span className="live-pulse-dot" aria-hidden="true" />
                <span>HYDERABAD&apos;S TRUSTED VISAS &amp; IMMIGRATION CONSULTANCY</span>
              </div>

              <h1 className="hero-headline">
                SR GLOBAL
                <span className="hero-gradient-text">VISAS AND IMMIGRATION</span>
              </h1>

              <p className="hero-lead">
                Seamless global mobility from <strong>Banjara Hills, Hyderabad</strong>. Whether
                it&apos;s a Master&apos;s student visa in Europe processed smoothly in one month, a
                skilled work permit, permanent residency, or visitor visa - our supportive team
                guides you clearly at every step.
              </p>

              <div className="hero-address-chip">
                <MapPinIcon className="ui-icon" />
                <span>
                  <strong>Workafella:</strong> {CONTACT_INFO.addressLines.join(', ')}
                </span>
              </div>

              <div className="hero-actions">
                <a href="#services" className="btn-modern btn-primary-glow">
                  <span>Explore Visa Services</span>
                  <ArrowRightIcon className="ui-icon" />
                </a>
                <a href={CONTACT_INFO.phoneHref} className="btn-modern btn-glass">
                  <PhoneIcon className="ui-icon" />
                  <span>{CONTACT_INFO.phoneDisplay}</span>
                </a>
                <a href="#reviews" className="btn-modern btn-yellow-soft">
                  <span>5/5 Client Reviews</span>
                  <StarIcon className="ui-icon-sm" />
                </a>
              </div>
            </div>

            <div className="hero-showcase-wrap">
              <div
                className="hero-glass-card"
                onMouseMove={handleHeroMove}
                onMouseLeave={() => setHeroTilt({ rx: 0, ry: 0 })}
                style={{
                  transform: `rotateX(${heroTilt.rx}deg) rotateY(${heroTilt.ry}deg)`,
                }}
              >
                <div className="floating-chip chip-top">
                  <CheckCircleIcon className="ui-icon-sm" />
                  <span>Europe Student Visa · 1 Month</span>
                </div>

                <div className="showcase-image-box">
                  <img
                    src={heroBg}
                    alt="World landmarks, commercial aircraft, globe map and passport"
                  />
                  <div className="showcase-overlay-grad" />

                  <div className="showcase-top-row">
                    <img
                      src={srMark}
                      alt="SR Global Visas & Immigration Seal"
                      className="showcase-seal"
                    />
                    <span className="showcase-live-badge inline-icon-gap">
                      <span>5.0</span>
                      <StarIcon className="ui-icon-sm" />
                      <span>VERIFIED DESK</span>
                    </span>
                  </div>

                  <svg
                    className="flight-arc-svg"
                    viewBox="0 0 420 90"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M 15 74 C 115 16, 285 16, 395 40"
                      stroke="rgba(254, 240, 138, 0.35)"
                      strokeWidth="2.5"
                      strokeDasharray="6 7"
                      strokeLinecap="round"
                    />
                    <path
                      className="flight-trail-glow"
                      d="M 15 74 C 115 16, 285 16, 395 40"
                      stroke="url(#flightGrad)"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="flightGrad" x1="0" y1="0" x2="420" y2="0">
                        <stop offset="0%" stopColor="#4ade80" />
                        <stop offset="100%" stopColor="#fef08a" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                <div className="showcase-metrics">
                  <div className="mini-metric">
                    <strong>5.0 / 5</strong>
                    <span>Client Rating</span>
                  </div>
                  <div className="mini-metric">
                    <strong>30 Days</strong>
                    <span>Europe Process</span>
                  </div>
                  <div className="mini-metric">
                    <strong>25+</strong>
                    <span>Destinations</span>
                  </div>
                </div>

                <div className="showcase-live-loader" aria-hidden="true">
                  <div className="live-loader-head">
                    <span>LIVE VISA PROCESSING DESK</span>
                    <span>ACTIVE</span>
                  </div>
                  <div className="live-loader-track">
                    <div className="live-loader-bar" />
                  </div>
                </div>

                <div className="floating-chip chip-bottom">
                  <CheckCircleIcon className="ui-icon-sm" />
                  <span>Your Global Adventure Starts Now</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== KINETIC MARQUEE ==================== */}
        <div className="marquee-band" aria-hidden="true">
          <div className="marquee-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="marquee-item">
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* ==================== ABOUT & PROCESS (WHITE SECTION) ==================== */}
        <section id="about" className="section-wrap section-white">
          <div className="container">
            <div className="section-header reveal">
              <div>
                <span className="eyebrow-badge eyebrow-light">Why SR Global Visas</span>
                <h2 className="section-title">Clear Guidance. Zero Stress.</h2>
              </div>
              <p className="section-subtitle">
                Recognized by clients for polite, responsive support - we explain every embassy
                requirement clearly and stand with you from profile evaluation to passport stamping.
              </p>
            </div>

            <div className="stats-grid">
              {HIGHLIGHTS.map((stat, idx) => (
                <div
                  key={stat.label}
                  className="stat-tile reveal"
                  style={{ '--delay': `${idx * 80}ms` }}
                >
                  <div className="stat-number">{stat.value}</div>
                  <div className="stat-caption">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="process-timeline">
              {PROCESS_STEPS.map((item, idx) => (
                <article
                  key={item.step}
                  className="process-step-card reveal"
                  style={{ '--delay': `${idx * 90}ms` }}
                >
                  <div className="step-badge">{item.step}</div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== VISA SERVICES (SOFT GRAY + MOUSE SPOTLIGHT) ==================== */}
        <section id="services" className="section-wrap section-gray">
          <div className="container">
            <div className="section-header reveal">
              <div>
                <span className="eyebrow-badge eyebrow-light">Our Visa Services</span>
                <h2 className="section-title">Tailored Global Mobility Solutions</h2>
              </div>
              <p className="section-subtitle">
                Hover to explore and click any category to pre-fill your free visa assessment.
              </p>
            </div>

            <div className="services-grid">
              {SERVICES.map((service, idx) => (
                <article
                  key={service.id}
                  className="spotlight-card reveal"
                  style={{ '--delay': `${idx * 70}ms` }}
                  onMouseMove={handleCardSpotlight}
                >
                  <div className="service-media-wrap">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      className="service-media-img"
                      loading="lazy"
                    />
                    <div className="service-media-overlay" aria-hidden="true" />
                    <div className="service-media-top">
                      <span className="service-tag">{service.badge}</span>
                      <span className="service-icon-dot" aria-hidden="true">
                        <ServiceIcon id={service.id} className="ui-icon-lg" />
                      </span>
                    </div>
                  </div>

                  <div className="service-card-body">
                    <h3>{service.title}</h3>
                    <p>{service.summary}</p>
                    <ul className="service-list">
                      {service.bullets.map((bullet) => (
                        <li key={bullet}>
                          <CheckIcon className="service-list-icon" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      className="service-action-btn"
                      onClick={() => handleSelectService(service.title)}
                    >
                      <span>Consult for {service.title}</span>
                      <ArrowRightIcon className="ui-icon-sm" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== DESTINATIONS (DARK BLUE + INTERACTIVE FILTER) ==================== */}
        <section id="destinations" className="section-wrap section-dark">
          <div className="ambient-orb orb-green" style={{ opacity: 0.45 }} aria-hidden="true" />
          <div className="ambient-orb orb-yellow" style={{ opacity: 0.35 }} aria-hidden="true" />

          <div className="container">
            <div className="section-header reveal">
              <div>
                <span className="eyebrow-badge eyebrow-dark">Global Destinations</span>
                <h2 className="section-title">Where Will Your Journey Take You?</h2>
              </div>

              <div className="filter-tabs" role="tablist" aria-label="Filter destinations">
                {DEST_FILTERS.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={destFilter === tab}
                    className={`filter-tab ${destFilter === tab ? 'is-active' : ''}`}
                    onClick={() => setDestFilter(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="destinations-grid">
              {filteredDestinations.map((dest, idx) => (
                <article
                  key={dest.code}
                  className="dest-glass-card reveal"
                  style={{ '--delay': `${idx * 70}ms` }}
                >
                  <div className="dest-flag-wrap">
                    <img
                      src={dest.flag}
                      alt={`${dest.name} flag`}
                      className="dest-flag-img"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <span className="dest-tag-chip">{dest.tag}</span>
                    <h3>{dest.name}</h3>
                    <p>{dest.visas}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== COMPLETE CLIENT REVIEWS (WHITE + GRAY, IMAGES 2 & 3) ==================== */}
        <section id="reviews" className="section-wrap section-gray">
          <div className="container">
            <div className="section-header reveal">
              <div>
                <span className="eyebrow-badge eyebrow-light">Verified Client Stories</span>
                <h2 className="section-title">Real Words From Approved Clients</h2>
              </div>

              <div className="reviews-controls">
                <div className="rating-pill-modern">
                  <StarRow className="star-row rating-pill-stars" />
                  <span>5/5 Star Rated Consultancy</span>
                </div>
                <button
                  type="button"
                  className="reviews-toggle-btn"
                  aria-pressed={reviewsPaused}
                  onClick={() => setReviewsPaused((prev) => !prev)}
                >
                  {reviewsPaused ? 'Resume Auto-Scroll' : 'Pause Auto-Scroll'}
                </button>
              </div>
            </div>

            <div className="reviews-marquee reveal">
              <div className={`reviews-track ${reviewsPaused ? 'is-paused' : ''}`}>
                {[...REVIEWS, ...REVIEWS].map((review, idx) => (
                  <article key={`${review.id}-${idx}`} className="review-modern-card">
                    <div className="review-top">
                      <span className="review-stars-pill">
                        <StarRow />
                      </span>
                      <span className="review-verified-pill inline-icon-gap">
                        <CheckCircleIcon className="ui-icon-sm" />
                        <span>Verified Review</span>
                      </span>
                    </div>

                    <div className="review-content">
                      {review.paragraphs.map((paragraph, pIdx) => {
                        const isLast = pIdx === review.paragraphs.length - 1;
                        return (
                          <p key={pIdx}>
                            {paragraph}
                            {isLast && review.hasSmileIcon && (
                              <>
                                {' '}
                                <SmileIcon className="ui-icon-sm" />
                              </>
                            )}
                          </p>
                        );
                      })}
                      {review.signOff && <p className="review-signoff">{review.signOff}</p>}
                    </div>

                    <footer className="review-meta-footer">
                      <div className="review-avatar">
                        <div className="review-initial" aria-hidden="true">
                          {review.author.charAt(0)}
                        </div>
                        <div>
                          <div className="review-author-name">{review.author}</div>
                          <div className="review-author-role">{review.role}</div>
                        </div>
                      </div>
                      <span className="review-timestamp">{review.timestamp}</span>
                    </footer>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ==================== OFFICE ADDRESS & CONSULTATION (DARK BLUE, IMAGE 4) ==================== */}
        <section id="contact" className="section-wrap section-dark">
          <div className="container">
            <div className="section-header reveal">
              <div>
                <span className="eyebrow-badge eyebrow-dark">Visit or Connect</span>
                <h2 className="section-title">Office Address &amp; Free Consultation</h2>
              </div>
              <p className="section-subtitle">
                Meet our Hyderabad visa advisors in Erram Manzil, Banjara Hills or submit your
                assessment request instantly via WhatsApp or Email.
              </p>
            </div>

            <div className="contact-grid">
              <div className="contact-glass-panel reveal">
                <div className="address-banner-modern">
                  <span className="address-pill-tag inline-icon-gap">
                    <MapPinIcon className="ui-icon-sm" />
                    <span>OFFICIAL OFFICE ADDRESS</span>
                  </span>
                  <address className="address-lines-modern" style={{ fontStyle: 'normal' }}>
                    {CONTACT_INFO.addressLines.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </address>
                </div>

                <div className="contact-tiles-grid">
                  <a href={CONTACT_INFO.phoneHref} className="contact-glass-tile">
                    <span className="inline-icon-gap">
                      <PhoneIcon className="ui-icon-sm" />
                      <span>CALL DIRECTLY</span>
                    </span>
                    <strong>{CONTACT_INFO.phoneDisplay}</strong>
                  </a>

                  <a href={CONTACT_INFO.emailHref} className="contact-glass-tile">
                    <span className="inline-icon-gap">
                      <MailIcon className="ui-icon-sm" />
                      <span>EMAIL DESK</span>
                    </span>
                    <strong>{CONTACT_INFO.email}</strong>
                  </a>

                  <a
                    href={CONTACT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-glass-tile"
                  >
                    <span className="inline-icon-gap">
                      <MessageCircleIcon className="ui-icon-sm" />
                      <span>WHATSAPP SUPPORT</span>
                    </span>
                    <strong className="inline-icon-gap">
                      <span>Message Instantly</span>
                      <ArrowUpRightIcon className="ui-icon-sm" />
                    </strong>
                  </a>

                  <a
                    href={CONTACT_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-glass-tile"
                  >
                    <span className="inline-icon-gap">
                      <MapPinIcon className="ui-icon-sm" />
                      <span>DIRECTIONS</span>
                    </span>
                    <strong className="inline-icon-gap">
                      <span>Open Google Maps</span>
                      <ArrowUpRightIcon className="ui-icon-sm" />
                    </strong>
                  </a>
                </div>

                <div className="map-modern-wrap">
                  <iframe
                    title="SR Global Visas & Immigration Office - Workafella Erram Manzil, Banjara Hills, Hyderabad"
                    src={CONTACT_INFO.mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              <form className="form-white-panel reveal" onSubmit={handleWhatsAppSubmit}>
                <div>
                  <span className="eyebrow-badge eyebrow-light">Book Free Assessment</span>
                  <h3 style={{ fontSize: '1.45rem', color: 'var(--blue-900)' }}>
                    Start Your Visa Application
                  </h3>
                </div>

                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="applicant-name">Full Name</label>
                    <input
                      id="applicant-name"
                      type="text"
                      required
                      placeholder="Enter your name"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="applicant-phone">Phone / WhatsApp Number</label>
                    <input
                      id="applicant-phone"
                      type="tel"
                      required
                      placeholder="+91 98XXXXXXXX"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="visa-type">Visa Category</label>
                    <select
                      id="visa-type"
                      value={formState.visaType}
                      onChange={(e) => setFormState({ ...formState, visaType: e.target.value })}
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-field">
                    <label htmlFor="target-country">Target Country</label>
                    <select
                      id="target-country"
                      value={formState.destination}
                      onChange={(e) =>
                        setFormState({ ...formState, destination: e.target.value })
                      }
                    >
                      {DESTINATIONS.map((d) => (
                        <option key={d.code} value={d.name}>
                          {d.name}
                        </option>
                      ))}
                      <option value="Other Country">Other Country</option>
                    </select>
                  </div>

                  <div className="form-field form-field-full">
                    <label htmlFor="visa-notes">Questions or Target Intake</label>
                    <textarea
                      id="visa-notes"
                      rows="4"
                      placeholder="Share your education, work experience, or travel timeline..."
                      value={formState.notes}
                      onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn-modern btn-primary-glow">
                    <MessageCircleIcon className="ui-icon" />
                    <span>Send via WhatsApp</span>
                    <ArrowRightIcon className="ui-icon-sm" />
                  </button>
                  <button
                    type="button"
                    className="btn-modern btn-dark-blue"
                    onClick={handleEmailSubmit}
                  >
                    <MailIcon className="ui-icon" />
                    <span>Send via Email</span>
                  </button>
                </div>

                {submittedNotice && (
                  <p className="submit-notice inline-icon-gap" role="status">
                    <CheckCircleIcon className="ui-icon" />
                    <span>{submittedNotice}</span>
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* ==================== FOOTER ==================== */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <div className="footer-brand">
              <img src={srMark} alt="SR Global Visas & Immigration" />
              <div>
                <div className="footer-brand-name">{CONTACT_INFO.brandName}</div>
                <div className="footer-tagline">{CONTACT_INFO.tagline}</div>
              </div>
            </div>
            <p style={{ fontSize: '0.88rem', maxWidth: '380px', color: 'var(--gray-400)' }}>
              Trusted consultancy in Erram Manzil, Banjara Hills, Hyderabad for Student Visas, Work
              Permits, Permanent Residency, and Tourist Visas worldwide.
            </p>
          </div>

          <div>
            <div className="footer-col-title">QUICK NAVIGATION</div>
            <ul className="footer-list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer-col-title">HYDERABAD OFFICE</div>
            <ul className="footer-list">
              {CONTACT_INFO.addressLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
              <li>
                <a href={CONTACT_INFO.phoneHref} className="inline-icon-gap">
                  <PhoneIcon className="ui-icon-sm" />
                  <span>{CONTACT_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={CONTACT_INFO.emailHref} className="inline-icon-gap">
                  <MailIcon className="ui-icon-sm" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; {new Date().getFullYear()} SR Global Visas &amp; Immigration. All rights reserved.
          </span>
          <span>Workafella · Erram Manzil · Banjara Hills · Hyderabad - 500 004</span>
        </div>
      </footer>

      {/* ==================== MOBILE BOTTOM APP NAVIGATION DOCK ==================== */}
      <nav className="mobile-app-dock" aria-label="Mobile app bottom navigation">
        {MOBILE_DOCK_TABS.map(({ id, label, href, Icon }) => (
          <a
            key={id}
            href={href}
            className={`dock-tab ${activeSection === id ? 'is-active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            <Icon className="ui-icon-lg" />
            <span>{label}</span>
          </a>
        ))}
      </nav>
    </div>
  );
}

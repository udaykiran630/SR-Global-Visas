import { useState } from 'react';
import heroBg from './assets/hero-bg.jpg';
import srLogo from './assets/sr-logo.png';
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

const ACCENT_BG = {
  yellow: 'bg-yellow',
  cyan: 'bg-cyan',
  orange: 'bg-orange',
  mint: 'bg-mint',
};

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    visaType: SERVICES[0].title,
    destination: DESTINATIONS[0].name,
    notes: '',
  });
  const [submittedNotice, setSubmittedNotice] = useState('');

  const handleSelectService = (serviceTitle) => {
    setFormState((prev) => ({ ...prev, visaType: serviceTitle }));
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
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
      `Visa Consultation Request — ${formState.visaType} (${formState.destination})`
    );
    const body = encodeURIComponent(buildInquiryBody());
    window.location.href = `${CONTACT_INFO.emailHref}?subject=${subject}&body=${body}`;
    setSubmittedNotice('Opening your email app addressed to srglobalvisas@gmail.com.');
  };

  return (
    <div className="page-shell">
      {/* ==================== STICKY TOP NAVBAR ==================== */}
      <header className="top-nav">
        <div className="top-nav-inner">
          <a href="#home" className="nav-brand" onClick={() => setMenuOpen(false)}>
            <img src={srLogo} alt="SR Global Visas Logo" className="nav-logo" />
            <span className="nav-brand-badge">SR GLOBAL VISAS</span>
          </a>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? 'CLOSE ✕' : 'MENU ☰'}
          </button>

          <nav
            className={`nav-links ${menuOpen ? 'is-open' : ''}`}
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link-btn ${item.label === 'CONTACT' ? 'nav-link-cta' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        {/* ==================== SPLIT NEO-BRUTALIST HERO ==================== */}
        <section id="home" className="hero-split" aria-label="SR Global Visas & Immigration Hero">
          <div className="hero-left">
            <span className="sticker sticker-year">2026</span>
            <span className="sticker sticker-tagline">GLOBAL VISAS</span>
            <span className="sticker sticker-vertical" aria-hidden="true">
              START NOW!
            </span>

            <div className="hero-chevrons" aria-hidden="true">
              <span className="chevron-cyan">&laquo;</span>
              <span className="chevron-orange">&laquo;</span>
              <span className="chevron-ink">&laquo;</span>
            </div>

            <div className="comic-polaroid">
              <div className="comic-art-box">
                <div className="comic-badge-row">
                  <img
                    src={srLogo}
                    alt="SR Global Visas & Immigration seal"
                    className="comic-seal"
                  />
                  <span className="comic-stamp">5/5 ★ VERIFIED</span>
                </div>
                <img
                  src={heroBg}
                  alt="Global landmarks, airplane and passport"
                  className="comic-hero-img"
                />
              </div>
              <div className="comic-caption">
                <span className="comic-caption-title">YOUR GLOBAL ADVENTURE</span>
                <a href="#services" className="comic-caption-sub">
                  SCROLL DOWN ↓
                </a>
              </div>
            </div>

            <div className="hero-target-ring" aria-hidden="true" />
          </div>

          <div className="hero-right">
            <span className="hero-kicker">
              #1 TRUSTED VISAS &amp; IMMIGRATION CONSULTANCY IN HYDERABAD
            </span>

            <h1 className="hero-boxed-title">
              <span className="title-box-white">SR GLOBAL</span>
              <span className="title-box-black">VISAS &amp; IMMIGRATION</span>
            </h1>

            <div className="hero-ticker-bar">
              STUDENT VISAS · WORK PERMITS · PR &amp; MIGRATION · TOURIST VISAS · EUROPE · UK · USA
              · CANADA
            </div>

            <div className="hero-summary-card">
              <p>
                <strong>SR Global Visas &amp; Immigration</strong> is your dedicated international
                mobility partner in Banjara Hills, Hyderabad. From Master&apos;s student visas in
                Europe completed in as fast as one month to skilled work permits, permanent
                residency, and tourist visas — we guide every step with clear communication and
                stress-free documentation.
              </p>
              <p className="hero-summary-address">
                📍 {CONTACT_INFO.addressLines.join(', ')}
              </p>
            </div>

            <div className="hero-cta-row">
              <a href="#services" className="brutal-btn btn-orange">
                OUR SERVICES &rarr;
              </a>
              <a href={CONTACT_INFO.phoneHref} className="brutal-btn btn-white">
                📞 {CONTACT_INFO.phoneDisplay}
              </a>
              <a href="#reviews" className="brutal-btn btn-yellow">
                CLIENT REVIEWS ★
              </a>
            </div>

            <div className="hero-starburst" aria-hidden="true" />
          </div>
        </section>

        {/* ==================== SCROLLING MARQUEE ==================== */}
        <div className="marquee-strip" aria-hidden="true">
          <div className="marquee-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="marquee-item">
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* ==================== ABOUT & 4-STEP PROCESS ==================== */}
        <section id="about" className="section-block section-cream">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="section-eyebrow">WHY SR GLOBAL</span>
                <h2 className="section-title">CLEAR PROCESS. REAL RESULTS.</h2>
              </div>
              <p className="section-desc">
                Clients consistently praise our polite, supportive team for explaining every
                requirement clearly, answering every question patiently, and keeping visa filing
                stress-free.
              </p>
            </div>

            <div className="stats-grid">
              {HIGHLIGHTS.map((stat) => (
                <div key={stat.label} className={`stat-card ${ACCENT_BG[stat.accent]}`}>
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="process-grid">
              {PROCESS_STEPS.map((item) => (
                <article key={item.step} className="process-card">
                  <div className={`process-top ${ACCENT_BG[item.accent]}`}>
                    <span>STEP {item.step}</span>
                    <span>→</span>
                  </div>
                  <div className="process-body">
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== VISA SERVICES ==================== */}
        <section id="services" className="section-block section-yellow">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="section-eyebrow">OUR SERVICES</span>
                <h2 className="section-title">COMPLETE VISA &amp; IMMIGRATION SOLUTIONS</h2>
              </div>
              <p className="section-desc">
                Select any service below to start a personalized assessment with our Hyderabad
                consultancy desk.
              </p>
            </div>

            <div className="services-grid">
              {SERVICES.map((service) => (
                <article key={service.id} className="service-card">
                  <div className={`service-card-head ${ACCENT_BG[service.accent]}`}>
                    <span className="service-badge">{service.badge}</span>
                    <span aria-hidden="true">✦</span>
                  </div>
                  <div className="service-card-body">
                    <h3>{service.title}</h3>
                    <p>{service.summary}</p>
                    <ul className="service-bullets">
                      {service.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      className="brutal-btn btn-black"
                      onClick={() => handleSelectService(service.title)}
                    >
                      CONSULT FOR THIS VISA →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== GLOBAL DESTINATIONS ==================== */}
        <section id="destinations" className="section-block section-white">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="section-eyebrow">GLOBAL REACH</span>
                <h2 className="section-title">TOP IMMIGRATION &amp; STUDY DESTINATIONS</h2>
              </div>
              <p className="section-desc">
                Dedicated country specialists across Europe, the UK, North America, Australia, and
                the Middle East.
              </p>
            </div>

            <div className="destinations-grid">
              {DESTINATIONS.map((dest) => (
                <article key={dest.code} className="destination-card">
                  <div className={`dest-code ${ACCENT_BG[dest.accent]}`}>{dest.code}</div>
                  <div>
                    <span className="dest-tag">{dest.tag}</span>
                    <h3>{dest.name}</h3>
                    <p>{dest.visas}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== COMPLETE VERIFIED CLIENT REVIEWS (IMAGES 2 & 3) ==================== */}
        <section id="reviews" className="section-block section-cyan">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="section-eyebrow">CLIENT TESTIMONIALS</span>
                <h2 className="section-title">WHAT OUR CLIENTS SAY</h2>
              </div>

              <div className="rating-summary-pill">
                <span className="rating-stars" aria-label="5 out of 5 stars">
                  ★★★★★
                </span>
                <span>5/5 STAR RATED CONSULTANCY</span>
              </div>
            </div>

            <div className="reviews-grid">
              {REVIEWS.map((review) => (
                <article key={review.id} className="review-card">
                  <div className={`review-head ${ACCENT_BG[review.accent]}`}>
                    <span className="review-stars-badge" aria-label="5 out of 5 stars">
                      ★★★★★
                    </span>
                    <span className="review-verified">VERIFIED REVIEW</span>
                  </div>

                  <div className="review-body">
                    {review.paragraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                    {review.signOff && <p className="review-signoff">{review.signOff}</p>}
                  </div>

                  <footer className="review-footer">
                    <div>
                      <div className="review-author">— {review.author}</div>
                      <div className="review-role">{review.role}</div>
                    </div>
                    <span className="review-time">{review.timestamp}</span>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== OFFICE ADDRESS & CONTACT (IMAGE 4) ==================== */}
        <section id="contact" className="section-block section-cream">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="section-eyebrow">VISIT OR MESSAGE US</span>
                <h2 className="section-title">OFFICE ADDRESS &amp; FREE CONSULTATION</h2>
              </div>
              <p className="section-desc">
                Visit our Banjara Hills office in Hyderabad or book an instant consultation over
                phone, WhatsApp, or email.
              </p>
            </div>

            <div className="contact-grid">
              <div className="contact-card">
                <div className="address-highlight-box">
                  <span className="address-box-label">OFFICIAL OFFICE ADDRESS</span>
                  <address className="address-lines" style={{ fontStyle: 'normal' }}>
                    {CONTACT_INFO.addressLines.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </address>
                </div>

                <div className="contact-actions-list">
                  <a href={CONTACT_INFO.phoneHref} className="contact-tile">
                    <span className="contact-tile-label">CALL DIRECTLY</span>
                    <span className="contact-tile-value">{CONTACT_INFO.phoneDisplay}</span>
                  </a>

                  <a href={CONTACT_INFO.emailHref} className="contact-tile">
                    <span className="contact-tile-label">EMAIL US</span>
                    <span className="contact-tile-value">{CONTACT_INFO.email}</span>
                  </a>

                  <a
                    href={CONTACT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-tile"
                  >
                    <span className="contact-tile-label">WHATSAPP DESK</span>
                    <span className="contact-tile-value">Chat on WhatsApp ↗</span>
                  </a>

                  <a
                    href={CONTACT_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-tile"
                  >
                    <span className="contact-tile-label">DIRECTIONS</span>
                    <span className="contact-tile-value">Open Google Maps ↗</span>
                  </a>
                </div>

                <div className="map-frame-wrap">
                  <iframe
                    title="SR Global Visas & Immigration Office Location — Workafella Erram Manzil, Banjara Hills, Hyderabad"
                    src={CONTACT_INFO.mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              <form className="form-card" onSubmit={handleWhatsAppSubmit}>
                <div>
                  <span className="section-eyebrow">BOOK A CALLBACK</span>
                  <h3 style={{ fontFamily: "'Archivo Black', sans-serif", fontSize: '1.45rem' }}>
                    START YOUR VISA APPLICATION
                  </h3>
                </div>

                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="applicant-name">YOUR FULL NAME</label>
                    <input
                      id="applicant-name"
                      type="text"
                      required
                      placeholder="e.g., Vinay / Karishma"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="applicant-phone">PHONE / WHATSAPP NUMBER</label>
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
                    <label htmlFor="visa-type">VISA CATEGORY</label>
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
                    <label htmlFor="target-country">TARGET COUNTRY</label>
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
                    <label htmlFor="visa-notes">YOUR QUESTIONS OR TIMELINE</label>
                    <textarea
                      id="visa-notes"
                      rows="4"
                      placeholder="Tell us about your intake, qualification, or travel dates..."
                      value={formState.notes}
                      onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-actions">
                  <button type="submit" className="brutal-btn btn-orange">
                    SEND VIA WHATSAPP →
                  </button>
                  <button
                    type="button"
                    className="brutal-btn btn-cyan"
                    onClick={handleEmailSubmit}
                  >
                    SEND VIA EMAIL ✉
                  </button>
                </div>

                {submittedNotice && (
                  <p
                    role="status"
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      background: 'var(--mint)',
                      border: '2px solid var(--ink)',
                      padding: '8px 12px',
                    }}
                  >
                    ✓ {submittedNotice}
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
              <img src={srLogo} alt="SR Global Visas & Immigration" />
              <div>
                <div className="footer-brand-title">{CONTACT_INFO.brandName}</div>
                <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.75)' }}>
                  {CONTACT_INFO.tagline}
                </div>
              </div>
            </div>
            <p className="footer-note">
              Trusted consultancy in Banjara Hills, Hyderabad for Student Visas, Skilled Work
              Permits, Permanent Residency, and Visitor Visas worldwide.
            </p>
          </div>

          <div>
            <div className="footer-heading">QUICK LINKS</div>
            <ul className="footer-list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="footer-heading">HYDERABAD OFFICE</div>
            <ul className="footer-list">
              {CONTACT_INFO.addressLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
              <li>
                <a href={CONTACT_INFO.phoneHref}>📞 {CONTACT_INFO.phoneDisplay}</a>
              </li>
              <li>
                <a href={CONTACT_INFO.emailHref}>✉ {CONTACT_INFO.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} SR GLOBAL VISAS &amp; IMMIGRATION. ALL RIGHTS RESERVED.
          </span>
          <span>BANJARA HILLS MAIN ROAD · HYDERABAD - 500 004</span>
        </div>
      </footer>
    </div>
  );
}

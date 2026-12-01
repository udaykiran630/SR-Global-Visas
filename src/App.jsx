import heroBg from './assets/hero-bg.jpg';
import srLogo from './assets/sr-logo.png';

const FLIGHT_PATH =
  'M 18 90 C 95 36, 195 30, 292 42 C 362 50, 418 46, 462 30';

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/place/17%C2%B025'01.4%22N+78%C2%B027'05.7%22E/@17.4170634,78.4490093,989m/data=!3m2!1e3!4b1!4m4!3m3!8m2!3d17.4170634!4d78.4515842!5m1!1e2?hl=en&entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D";

export default function App() {
  return (
    <main className="hero-page" aria-label="SR Global Visas & Immigration Coming Soon">
      <img
        src={heroBg}
        alt="World landmarks including Christ the Redeemer, Big Ben, Colosseum, Eiffel Tower, Burj Khalifa, Statue of Liberty, Sydney Opera House, Pyramids, world map, and passport"
        className="hero-bg"
      />
      <div className="hero-sky-blend" aria-hidden="true" />
      <div className="horizon-mist" aria-hidden="true" />
      <div className="horizon-shimmer" aria-hidden="true" />

      <div className="brand-logo-wrap">
        <img
          src={srLogo}
          alt="SR Global Visas & Immigration — Your Global Adventure Starts Here"
          className="brand-logo"
        />
      </div>

      <header className="hero-header">
        <h1 className="hero-title">VISAS &amp; IMMIGRATION</h1>

        <p className="hero-subtitle" role="status" aria-live="polite">
          COMING SOON
          <span className="loading-dots" aria-hidden="true">
            <span>.</span>
            <span>.</span>
            <span>.</span>
          </span>
        </p>

        <div
          className="loading-bar-track"
          role="progressbar"
          aria-label="Website launching soon"
          aria-valuetext="Loading"
        >
          <div className="loading-bar-fill" />
        </div>

        <div className="swoosh-plane-wrap" aria-hidden="true">
          <svg
            className="swoosh-plane-svg"
            viewBox="0 0 540 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Subtle persistent flight route guide */}
            <path
              d={FLIGHT_PATH}
              stroke="#12387a"
              strokeOpacity="0.28"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray="8 10"
            />
            {/* Continuously drawing curved flight trail */}
            <path
              className="swoosh-path-loop"
              d={FLIGHT_PATH}
              stroke="#12387a"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Airplane gliding continuously along the flight curve */}
            <g className="plane-runner">
              <path
                d="M 38 0
                   C 34 -3.2, 24 -4, 15 -4
                   L -3 -26
                   L -11 -26
                   L -1 -4
                   L -19 -4
                   L -27 -13
                   L -33 -13
                   L -28 0
                   L -33 13
                   L -27 13
                   L -19 4
                   L -1 4
                   L -11 26
                   L -3 26
                   L 15 4
                   C 24 4, 34 3.2, 38 0 Z"
                fill="#12387a"
              />
            </g>
          </svg>
        </div>
      </header>

      <footer className="bottom-bar">
        <div className="contact-pill" aria-label="Contact information">
          <a href="tel:+917702021277" className="contact-item">
            <span className="contact-icon-circle" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <span className="contact-value">+91 7702021277</span>
          </a>

          <span className="contact-divider" aria-hidden="true" />

          <a href="mailto:srglobalvisas@gmail.com" className="contact-item">
            <span className="contact-icon-circle" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm8 7.5L4.8 7.6 4 9.1l8 5.4 8-5.4-.8-1.5L12 12.5z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <span className="contact-value">srglobalvisas@gmail.com</span>
          </a>
        </div>

        <a
          href={GOOGLE_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="address-card"
          aria-label="Open office location on Google Maps"
        >
          <span className="address-pin" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"
                fill="currentColor"
              />
            </svg>
          </span>
          <span className="address-details">
            <span className="address-label">OFFICE ADDRESS</span>
            <span className="address-text">
              Judge Kushan Road, Naveen Nagar, Banjara Hills, Hyderabad, Telangana 500034
            </span>
          </span>
          <span className="address-cta">
            Map
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M6 14L14 6M14 6H8M14 6V12"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </a>
      </footer>
    </main>
  );
}

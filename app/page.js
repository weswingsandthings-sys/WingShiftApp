import Link from 'next/link';

const APP_STORE_URL = '#';
const GOOGLE_PLAY_URL = '#';
const SUPPORT_EMAIL = 'support@wingshift.net';

export default function HomePage() {
  return (
    <main>
      <div className="container">
        <nav className="nav">
          <Link className="logo" href="/">
            <span className="logo-mark">W</span>
            <span>WingShift</span>
          </Link>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href={`mailto:${SUPPORT_EMAIL}`}>Contact</a>
            <Link href="/privacy-policy">Privacy Policy</Link>
          </div>
        </nav>

        <section className="hero">
          <div>
            <div className="badge">Built for busy restaurant teams</div>
            <h1>Smarter scheduling for <span className="highlight">restaurant teams.</span></h1>
            <p className="lead">
              WingShift helps managers and employees simplify scheduling, shift communication, and team updates from one easy-to-use app.
            </p>
            <div className="buttons">
              <a className="store-button" href={APP_STORE_URL}>Download on the App Store</a>
              <a className="store-button secondary" href={GOOGLE_PLAY_URL}>Get it on Google Play</a>
            </div>
          </div>

          <div className="mockup-wrap" aria-hidden="true">
            <div className="glow" />
            <div className="phone">
              <div className="phone-top" />
              <div className="app-title">Today’s Shifts</div>
              <div className="app-subtitle">Tuesday, July 8</div>
              <div className="shift-card">
                <strong>Kitchen Team</strong>
                <span>10:00 AM – 4:00 PM</span>
                <div className="status-pill">3 confirmed</div>
              </div>
              <div className="shift-card">
                <strong>Front of House</strong>
                <span>4:00 PM – 10:00 PM</span>
                <div className="status-pill">Shift swap pending</div>
              </div>
              <div className="shift-card">
                <strong>Manager Note</strong>
                <span>Updated schedule posted for the weekend.</span>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="section" id="features">
        <div className="container">
          <h2>Everything your team needs to stay on schedule.</h2>
          <p className="section-intro">
            WingShift keeps restaurant scheduling simple, clear, and mobile-friendly for managers and employees.
          </p>
          <div className="feature-grid">
            <div className="feature-card">
              <div className="feature-icon">📅</div>
              <h3>Easy Scheduling</h3>
              <p>Create and manage employee schedules without the back-and-forth.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔄</div>
              <h3>Shift Swaps</h3>
              <p>Help employees request and track shift changes more clearly.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💬</div>
              <h3>Team Updates</h3>
              <p>Keep everyone informed with important schedule and team updates.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔔</div>
              <h3>Notifications</h3>
              <p>Make it easier for team members to stay aware of changes.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta">
            <div>
              <h2>Download WingShift</h2>
              <p>App Store and Google Play links can be added as soon as the app is live.</p>
            </div>
            <div className="buttons">
              <a className="store-button" href={APP_STORE_URL}>App Store</a>
              <a className="store-button secondary" href={GOOGLE_PLAY_URL}>Google Play</a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <div>© {new Date().getFullYear()} WingShift. All rights reserved.</div>
          <div>
            <Link href="/privacy-policy">Privacy Policy</Link> · <Link href="/terms-of-service">Terms</Link> · <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

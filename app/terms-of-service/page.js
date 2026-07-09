import Link from 'next/link';

export const metadata = { title: 'Terms of Service | WingShift' };

export default function TermsPage() {
  return (
    <main>
      <div className="container">
        <nav className="nav">
          <Link className="logo" href="/"><span className="logo-mark">W</span><span>WingShift</span></Link>
          <div className="nav-links"><Link href="/">Home</Link><Link href="/privacy-policy">Privacy Policy</Link></div>
        </nav>
        <article className="legal-page">
          <h1>Terms of Service</h1>
          <p>Last updated: July 8, 2026</p>
          <p>
            These Terms of Service govern your access to and use of WingShift. By using WingShift, you agree to these terms.
          </p>
          <h2>Use of WingShift</h2>
          <p>
            WingShift is intended to help restaurant teams manage scheduling, communication, and shift-related information. You agree to use the service responsibly and only for lawful purposes.
          </p>
          <h2>Accounts</h2>
          <p>
            You are responsible for maintaining the confidentiality of your account information and for activity that occurs under your account.
          </p>
          <h2>Service Changes</h2>
          <p>
            We may update, modify, or discontinue features of WingShift at any time as the product develops.
          </p>
          <h2>No Warranty</h2>
          <p>
            WingShift is provided “as is” without warranties of any kind, to the fullest extent permitted by law.
          </p>
          <h2>Contact</h2>
          <p>
            For questions about these terms, contact us at <a href="mailto:support@wingshift.net">support@wingshift.net</a>.
          </p>
        </article>
      </div>
    </main>
  );
}

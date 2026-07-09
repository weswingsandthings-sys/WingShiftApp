import Link from 'next/link';

export const metadata = { title: 'Privacy Policy | WingShift' };

export default function PrivacyPolicyPage() {
  return (
    <main>
      <div className="container">
        <nav className="nav">
          <Link className="logo" href="/"><span className="logo-mark">W</span><span>WingShift</span></Link>
          <div className="nav-links"><Link href="/">Home</Link><Link href="/terms-of-service">Terms</Link></div>
        </nav>
        <article className="legal-page">
          <h1>Privacy Policy</h1>
          <p>Last updated: July 8, 2026</p>
          <p>
            WingShift respects your privacy. This Privacy Policy explains how we collect, use, and protect information when you use the WingShift website and mobile application.
          </p>
          <h2>Information We Collect</h2>
          <p>
            We may collect information you provide directly, such as your name, email address, account details, restaurant or workplace information, scheduling details, and support messages.
          </p>
          <h2>How We Use Information</h2>
          <p>
            We use information to provide and improve WingShift, manage schedules, support communication between team members, respond to support requests, and maintain app security.
          </p>
          <h2>Sharing of Information</h2>
          <p>
            We do not sell your personal information. We may share limited information with service providers who help us operate the app, comply with legal requirements, or protect our users and services.
          </p>
          <h2>Data Security</h2>
          <p>
            We use reasonable safeguards to help protect information. No system is completely secure, and we cannot guarantee absolute security.
          </p>
          <h2>Your Choices</h2>
          <p>
            You may contact us to request access, updates, or deletion of certain personal information, subject to applicable law and operational requirements.
          </p>
          <h2>Contact</h2>
          <p>
            For privacy questions, contact us at <a href="mailto:support@wingshift.net">support@wingshift.net</a>.
          </p>
        </article>
      </div>
    </main>
  );
}

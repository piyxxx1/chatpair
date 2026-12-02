import React from 'react'

interface HomeProps {
  onNavigate: (path: string) => void
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault()
    onNavigate(path)
  }

  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="badge">Social Discovery &amp; Dating</div>
        <h1 className="hero-title">CHATPAIR</h1>
        <p className="hero-tagline">Find Your Connection</p>
        <p className="hero-description">
          ChatPair is a social discovery and dating application designed to help people
          discover new connections, communicate, and build meaningful relationships.
        </p>
      </section>

      <section className="legal-support-section">
        <h2>Legal &amp; Support</h2>
        <div className="cards-grid">
          <a
            href="/privacy-policy"
            onClick={(e) => handleLinkClick(e, '/privacy-policy')}
            className="nav-card"
          >
            <h3>Privacy Policy</h3>
            <p>Learn how ChatPair collects, uses, stores, shares, and protects your personal information.</p>
            <span className="card-link">Read Privacy Policy &rarr;</span>
          </a>

          <a
            href="/terms-and-conditions"
            onClick={(e) => handleLinkClick(e, '/terms-and-conditions')}
            className="nav-card"
          >
            <h3>Terms &amp; Conditions</h3>
            <p>Review the rules, eligibility requirements, and community guidelines for using ChatPair.</p>
            <span className="card-link">Read Terms &rarr;</span>
          </a>

          <a
            href="/delete-account"
            onClick={(e) => handleLinkClick(e, '/delete-account')}
            className="nav-card"
          >
            <h3>Delete Account</h3>
            <p>Instructions for permanently deleting your ChatPair account and associated personal data.</p>
            <span className="card-link">Account Deletion &rarr;</span>
          </a>
        </div>

        <div className="support-box">
          <p>
            Need assistance? Contact Support:{' '}
            <a href="mailto:contact@qikkspace.com">contact@qikkspace.com</a>
          </p>
        </div>
      </section>
    </div>
  )
}

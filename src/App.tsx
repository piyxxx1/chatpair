import { useEffect, useState } from 'react'
import { Home } from './pages/Home'
import { PrivacyPolicy } from './pages/PrivacyPolicy'
import { TermsAndConditions } from './pages/TermsAndConditions'
import { DeleteAccount } from './pages/DeleteAccount'
import './App.css'

const PAGE_TITLES: Record<string, string> = {
  '/': 'ChatPair – Find Your Connection',
  '/privacy-policy': 'Privacy Policy – ChatPair',
  '/terms-and-conditions': 'Terms & Conditions – ChatPair',
  '/delete-account': 'Account & Data Deletion – ChatPair',
}

function normalizePath(pathname: string): string {
  const cleaned = pathname.replace(/\/+$/, '') || '/'
  return cleaned in PAGE_TITLES ? cleaned : '/'
}

export function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  )

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname))
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    document.title = PAGE_TITLES[currentPath] || PAGE_TITLES['/']
    window.scrollTo(0, 0)
  }, [currentPath])

  const navigate = (path: string) => {
    const normalized = normalizePath(path)
    if (normalized !== currentPath) {
      window.history.pushState({}, '', normalized)
      setCurrentPath(normalized)
    }
  }

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault()
    navigate(path)
  }

  return (
    <div className="site-wrapper">
      <header className="site-header">
        <div className="header-inner">
          <a href="/" onClick={(e) => handleNavClick(e, '/')} className="brand-logo">
            <span className="brand-name">CHATPAIR</span>
            <span className="brand-sub">Find Your Connection</span>
          </a>
          <nav className="site-nav" aria-label="Primary navigation">
            <a
              href="/privacy-policy"
              onClick={(e) => handleNavClick(e, '/privacy-policy')}
              className={currentPath === '/privacy-policy' ? 'active' : ''}
            >
              Privacy Policy
            </a>
            <a
              href="/terms-and-conditions"
              onClick={(e) => handleNavClick(e, '/terms-and-conditions')}
              className={currentPath === '/terms-and-conditions' ? 'active' : ''}
            >
              Terms &amp; Conditions
            </a>
            <a
              href="/delete-account"
              onClick={(e) => handleNavClick(e, '/delete-account')}
              className={currentPath === '/delete-account' ? 'active' : ''}
            >
              Delete Account
            </a>
          </nav>
        </div>
      </header>

      <main className="site-main">
        {currentPath === '/privacy-policy' && <PrivacyPolicy />}
        {currentPath === '/terms-and-conditions' && <TermsAndConditions />}
        {currentPath === '/delete-account' && <DeleteAccount />}
        {currentPath === '/' && <Home onNavigate={navigate} />}
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <strong>CHATPAIR</strong> &mdash; Find Your Connection
          </div>
          <div className="footer-links">
            <a href="/privacy-policy" onClick={(e) => handleNavClick(e, '/privacy-policy')}>
              Privacy Policy
            </a>
            <a
              href="/terms-and-conditions"
              onClick={(e) => handleNavClick(e, '/terms-and-conditions')}
            >
              Terms &amp; Conditions
            </a>
            <a href="/delete-account" onClick={(e) => handleNavClick(e, '/delete-account')}>
              Delete Account
            </a>
            <a href="mailto:contact@qikkspace.com">Support: contact@qikkspace.com</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

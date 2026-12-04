import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link, NavLink, Navigate, useLocation } from 'react-router-dom'
import { Home } from './pages/Home'
import { PrivacyPolicy } from './pages/PrivacyPolicy'
import { TermsAndConditions } from './pages/TermsAndConditions'
import { DeleteAccount } from './pages/DeleteAccount'
import { ChildPolicy } from './pages/ChildPolicy'
import './App.css'

const PAGE_TITLES: Record<string, string> = {
  '/': 'ChatPair – Find Your Connection',
  '/privacy-policy': 'Privacy Policy – ChatPair',
  '/terms-and-conditions': 'Terms & Conditions – ChatPair',
  '/delete-account': 'Account & Data Deletion – ChatPair',
  '/childpolicy': 'Child Safety Standards – ChatPair',
}

function ScrollAndTitle() {
  const { pathname } = useLocation()

  useEffect(() => {
    document.title = PAGE_TITLES[pathname] || PAGE_TITLES['/']
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function Layout() {
  return (
    <div className="site-wrapper">
      <ScrollAndTitle />
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="brand-logo">
            <span className="brand-name">CHATPAIR</span>
            <span className="brand-sub">Find Your Connection</span>
          </Link>
          <nav className="site-nav" aria-label="Primary navigation">
            <NavLink to="/privacy-policy" className={({ isActive }) => (isActive ? 'active' : '')}>
              Privacy Policy
            </NavLink>
            <NavLink
              to="/terms-and-conditions"
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              Terms &amp; Conditions
            </NavLink>
            <NavLink to="/delete-account" className={({ isActive }) => (isActive ? 'active' : '')}>
              Delete Account
            </NavLink>
            <NavLink to="/childpolicy" className={({ isActive }) => (isActive ? 'active' : '')}>
              Child Safety
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="site-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
          <Route path="/delete-account" element={<DeleteAccount />} />
          <Route path="/childpolicy" element={<ChildPolicy />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <strong>CHATPAIR</strong> &mdash; Find Your Connection
          </div>
          <div className="footer-links">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
            <Link to="/delete-account">Delete Account</Link>
            <Link to="/childpolicy">Child Safety</Link>
            <a href="mailto:contact@qikkspace.com">Support: contact@qikkspace.com</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  )
}

export default App

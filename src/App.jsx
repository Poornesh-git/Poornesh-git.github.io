import { useEffect, useState } from 'react'
import PortfolioNav from './components/PortfolioNav'
import PortfolioSections from './components/PortfolioSections'
import { profile } from './data/portfolio'

function App() {
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <PortfolioNav
        theme={theme}
        onThemeChange={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
      />
      <PortfolioSections />
      <footer className="site-footer">
        <div className="page-width footer-content">
          <a className="footer-brand" href="#home">{profile.name}<span> · Product Management</span></a>
          <p>Business context, engineering depth, and a product mindset.</p>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <span>© {new Date().getFullYear()} {profile.name}</span>
        </div>
      </footer>
    </div>
  )
}

export default App

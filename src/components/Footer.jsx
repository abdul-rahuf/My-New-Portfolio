import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import { portfolio } from '../data/portfolioData.js'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <a className="brand footer-brand" href="#home" aria-label="Abdul Rahuf, back to top">
          <span className="brand-mark">AR</span><span className="brand-name">abdulrahuf<span>.</span></span>
        </a>
        <p className="footer-signoff">Built with curiosity <span>and a little bit of code.</span></p>
        <nav className="footer-nav" aria-label="Footer navigation">
          {portfolio.navigation.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
        </nav>
        <div className="footer-socials">
          {portfolio.links.github && <a href={portfolio.links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>}
          {portfolio.links.linkedin && <a href={portfolio.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>}
          {portfolio.links.email && <a href={`mailto:${portfolio.links.email}`} aria-label={`Email Abdul Rahuf at ${portfolio.links.email}`}><Mail size={17} /></a>}
          <a href="#contact" aria-label="Contact"><ArrowUpRight size={17} /></a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {portfolio.name}. All rights reserved.</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  )
}

export default Footer

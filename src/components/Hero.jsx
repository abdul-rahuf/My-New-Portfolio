import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Sparkles } from 'lucide-react'
import { portfolio } from '../data/portfolioData.js'
import profileImage from '../../images/Profile.jpeg'

function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-grid container">
        <div className="hero-copy">
          <div className="availability-pill hero-enter">
            <span className="availability-dot" /> Open to opportunities
          </div>
          <p className="eyebrow hero-enter hero-enter-delay-1">Hello, I’m</p>
          <h1 className="hero-title hero-enter hero-enter-delay-1">
            Abdul <span>Rahuf</span><span className="title-period">.</span>
          </h1>
          <p className="hero-role hero-enter hero-enter-delay-2">{portfolio.title}</p>
          <p className="hero-description hero-enter hero-enter-delay-2">{portfolio.heroDescription}</p>
          <div className="hero-actions hero-enter hero-enter-delay-3">
            <a className="button button-primary" href="#projects">
              View my projects <ArrowDownRight size={17} />
            </a>
            <a className="button button-quiet" href="#contact">
              Contact me <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="hero-socials hero-enter hero-enter-delay-3" aria-label="Social links">
            <span className="social-caption">Find me on</span>
            <a
              className={`social-link${portfolio.links.github ? '' : ' social-link-disabled'}`}
              href={portfolio.links.github || undefined}
              target={portfolio.links.github ? '_blank' : undefined}
              rel={portfolio.links.github ? 'noreferrer' : undefined}
              aria-label={portfolio.links.github ? 'GitHub profile' : 'GitHub profile link not provided'}
              aria-disabled={!portfolio.links.github}
              title={portfolio.links.github ? 'GitHub' : 'Add your GitHub URL in portfolioData.js'}
              onClick={(event) => !portfolio.links.github && event.preventDefault()}
            ><Github size={17} /></a>
            <a
              className={`social-link${portfolio.links.linkedin ? '' : ' social-link-disabled'}`}
              href={portfolio.links.linkedin || undefined}
              target={portfolio.links.linkedin ? '_blank' : undefined}
              rel={portfolio.links.linkedin ? 'noreferrer' : undefined}
              aria-label={portfolio.links.linkedin ? 'LinkedIn profile' : 'LinkedIn profile link not provided'}
              aria-disabled={!portfolio.links.linkedin}
              title={portfolio.links.linkedin ? 'LinkedIn' : 'Add your LinkedIn URL in portfolioData.js'}
              onClick={(event) => !portfolio.links.linkedin && event.preventDefault()}
            ><Linkedin size={17} /></a>
            <a
              className="social-link"
              href={portfolio.links.email ? `mailto:${portfolio.links.email}` : '#contact'}
              aria-label={portfolio.links.email ? `Email Abdul Rahuf at ${portfolio.links.email}` : 'Go to the contact form'}
              title={portfolio.links.email ? portfolio.links.email : 'Contact'}
            ><Mail size={17} /></a>
          </div>
        </div>

        <div className="hero-art hero-enter hero-enter-delay-2">
          <div className="art-glow" />
          <div className="portrait-card">
            <div className="portrait-topline"><span /><span /><span /><span className="portrait-label">PROFILE / 001</span></div>
            <div className="portrait-placeholder">
              <img className="portrait-image" src={profileImage} alt={portfolio.name} />
            </div>
            <div className="portrait-bottomline">
              <div><span className="mini-label">BASED IN</span><strong>{portfolio.location}</strong></div>
              <span className="portrait-index">01 — 04</span>
            </div>
          </div>
          <div className="floating-note note-top"><span className="note-icon"><Sparkles size={15} /></span><span><strong>Always curious</strong><small>Always building</small></span></div>
          <div className="floating-note note-bottom"><span className="note-monogram">AR</span><span><strong>Clean code.</strong><small>Thoughtful design.</small></span></div>
          <div className="art-index">01 <span>—</span> 04</div>
        </div>
      </div>
      <div className="hero-bottom container">
        <span>WEB DEVELOPMENT · UI MINDED</span>
        <a href="#about">Scroll to explore <span className="scroll-line" /></a>
      </div>
    </section>
  )
}

export default Hero

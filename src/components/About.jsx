import { ArrowUpRight, BookOpen, MapPin, Sparkles } from 'lucide-react'
import { portfolio } from '../data/portfolioData.js'

function About() {
  const details = [
    { label: 'Education', value: portfolio.degree, icon: BookOpen },
    { label: 'College', value: portfolio.college, icon: Sparkles },
    { label: 'Location', value: portfolio.location, icon: MapPin },
  ]

  return (
    <section className="section-shell section-muted" id="about">
      <div className="container section-content">
        <div className="section-heading reveal">
          <p className="eyebrow"><span className="eyebrow-line" /> A little introduction</p>
          <h2>About <span>me</span></h2>
        </div>
        <div className="about-layout">
          <div className="about-copy reveal">
            <p className="about-lede">
              I’m a curious developer who believes the best digital experiences feel
              <span> effortless to use</span> and are built with care.
            </p>
            <p>{portfolio.introduction}</p>
            <p>
              I have hands-on experience with React, JavaScript, Redux Toolkit, and
              TanStack Query. I continuously improve my technical skills by working on
              practical projects and learning new technologies.
            </p>
            <a className="text-link" href="#contact">Let’s connect <ArrowUpRight size={16} /></a>
          </div>
          <div className="about-aside reveal">
            <div className="details-card">
              {details.map(({ label, value, icon: Icon }) => (
                <div className="detail-row" key={label}>
                  <span className="detail-icon"><Icon size={17} /></span>
                  <div><span className="mini-label">{label}</span><strong>{value}</strong></div>
                </div>
              ))}
            </div>
            <div className="interests-card">
              <span className="mini-label">WHAT I’M INTO</span>
              <div className="interest-list">
                {portfolio.interests.map((interest) => <span className="interest-chip" key={interest}>{interest}</span>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

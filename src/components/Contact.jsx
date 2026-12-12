import { useState } from 'react'
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react'
import { portfolio } from '../data/portfolioData.js'

function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!event.currentTarget.reportValidity()) return
    setSubmitted(true)
    event.currentTarget.reset()
  }

  return (
    <section className="section-shell section-muted contact-section" id="contact">
      <div className="container section-content">
        <div className="section-heading reveal">
          <p className="eyebrow"><span className="eyebrow-line" /> Have a good one in mind?</p>
          <h2>Let’s work <span>together</span></h2>
          <p className="section-subtitle">I’m always interested in learning, collaborating, and exploring new opportunities.</p>
        </div>
        <div className="contact-layout">
          <div className="contact-copy reveal">
            <div className="contact-note">
              <span className="contact-note-mark">“</span>
              <p>Good things start with a conversation. Tell me what you’re working on.</p>
            </div>
            <div className="contact-detail">
              <span className="contact-detail-icon"><MapPin size={18} /></span>
              <div><span className="mini-label">BASED IN</span><strong>{portfolio.location}</strong></div>
            </div>
            {portfolio.links.email && (
              <a className="contact-detail contact-detail-link" href={`mailto:${portfolio.links.email}`}>
                <span className="contact-detail-icon"><Mail size={18} /></span>
                <div><span className="mini-label">EMAIL</span><strong>{portfolio.links.email}</strong></div>
                <ArrowUpRight size={16} />
              </a>
            )}
            <div className="contact-socials">
              <span className="mini-label">ELSEWHERE</span>
              {portfolio.links.github ? <a href={portfolio.links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a> : <span className="contact-social-disabled" title="Add GitHub URL in portfolioData.js"><Github size={17} /></span>}
              {portfolio.links.linkedin ? <a href={portfolio.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a> : <span className="contact-social-disabled" title="Add LinkedIn URL in portfolioData.js"><Linkedin size={17} /></span>}
            </div>
          </div>
          <form className="contact-form reveal" onSubmit={handleSubmit} onChange={() => submitted && setSubmitted(false)}>
            <div className="form-row">
              <label className="form-field">Name<input name="name" type="text" autoComplete="name" placeholder="Your name" required minLength={2} /></label>
              <label className="form-field">Email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
            </div>
            <label className="form-field">Subject<input name="subject" type="text" placeholder="What’s on your mind?" required minLength={3} /></label>
            <label className="form-field">Message<textarea name="message" rows="4" placeholder="A little about what you have in mind..." required minLength={10} /></label>
            <p className="form-disclaimer">This form is a demo and does not send messages. An email service needs to be configured to enable delivery.</p>
            <div className="form-footer">
              <button className="button button-primary" type="submit">Validate message <Send size={15} /></button>
              {submitted && <p className="form-status" role="status">Form validated. No message was sent; connect an email service to enable delivery.</p>}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact

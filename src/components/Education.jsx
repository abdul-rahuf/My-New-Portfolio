import { ArrowUpRight } from "lucide-react";
import { portfolio } from "../data/portfolioData.js";
import alShifaLogo from "../../images/Alshifa-logo.jpg";
import bridgeonLogo from "../../images/Bridgeon-logo.jpg";

function Education() {
  return (
    <section className="section-shell" id="education">
      <div className="container section-content">
        <div className="section-heading reveal">
          <p className="eyebrow">
            <span className="eyebrow-line" /> The foundation
          </p>
          <h2>
            Education &amp; <span>growth</span>
          </h2>
        </div>

        <article className="education-card internship-card reveal">
          <div className="education-icon education-icon-with-logo">
            <img
              className="education-college-logo"
              src={bridgeonLogo}
              alt="Bridgeon logo"
            />
          </div>
          <div className="education-copy">
            <span className="mini-label">CURRENT INTERNSHIP</span>
            <h3>{portfolio.internship.role}</h3>
            <p>{portfolio.internship.company}</p>
          </div>
          <span className="education-tag">{portfolio.internship.status}</span>
          <div className="education-watermark" aria-hidden="true">
            02
          </div>
        </article>
        <article className="education-card reveal">
          <div className="education-icon education-icon-with-logo">
            <img
              className="education-college-logo"
              src={alShifaLogo}
              alt="Al Shifa College of Arts & Science logo"
            />
          </div>
          <div className="education-copy">
            <span className="mini-label">ACADEMIC BACKGROUND</span>
            <h3>{portfolio.degree}</h3>
            <p>{portfolio.college}</p>
            <span className="education-location">{portfolio.location}</span>
          </div>
          <span className="education-tag">Graduate</span>
          <div className="education-watermark" aria-hidden="true">
            01
          </div>
        </article>

        <div className="education-footnote reveal">
          <span>Learning doesn’t stop at graduation.</span>
          <a className="text-link" href="#skills">
            Explore my toolkit <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Education;

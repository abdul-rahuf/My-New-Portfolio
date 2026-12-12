import { ArrowUpRight, Github } from 'lucide-react'
import { portfolio } from '../data/portfolioData.js'
import ProjectPreview from './ProjectPreview.jsx'

function ProjectLink({ href, children, label }) {
  if (!href) {
    return <span className="project-link project-link-disabled" title={`${label} link not provided`} aria-label={`${label} link not provided`}>{children}</span>
  }
  return <a className="project-link" href={href} target="_blank" rel="noreferrer" aria-label={label}>{children}</a>
}

function Projects() {
  return (
    <section className="section-shell section-muted projects-section" id="projects">
      <div className="container section-content">
        <div className="section-heading reveal">
          <p className="eyebrow"><span className="eyebrow-line" /> Selected work</p>
          <h2>Things I’ve <span>built</span></h2>
          <p className="section-subtitle">A few projects where ideas became useful, working products.</p>
        </div>
        <div className="projects-grid">
          {portfolio.projects.map((project, index) => (
            <article className="project-card reveal" key={project.name} style={{ '--delay': `${index * 90}ms` }}>
              <ProjectPreview kind={project.kind} name={project.name} image={project.image} />
              <div className="project-card-content">
                <div className="project-topline"><span className="project-category">{project.category}</span><span className="project-number">0{index + 1}</span></div>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
                <div className="technology-list" aria-label="Technologies used">
                  {project.technologies.map((technology) => <span className="technology-badge" key={technology}>{technology}</span>)}
                </div>
                <div className="project-actions">
                  <ProjectLink href={project.links.demo} label={`${project.name} live demo`}><span>Live demo</span><ArrowUpRight size={15} /></ProjectLink>
                  <ProjectLink href={project.links.github} label={`${project.name} GitHub repository`}><Github size={15} /><span>GitHub</span></ProjectLink>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="projects-note reveal">Project images and destination links can be added in <code>src/data/portfolioData.js</code>.</p>
      </div>
    </section>
  )
}

export default Projects

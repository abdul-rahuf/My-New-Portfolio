import {
  Code2, Database, GitBranch, Globe2, Layers3, Palette, PanelsTopLeft,
  Radio, Rocket, Terminal, Workflow,
} from 'lucide-react'
import { portfolio } from '../data/portfolioData.js'

const skillIcons = {
  HTML5: Globe2,
  CSS3: Palette,
  JavaScript: Code2,
  'React.js': PanelsTopLeft,
  'Redux Toolkit': Layers3,
  'TanStack Query': Radio,
  Axios: Workflow,
  Git: GitBranch,
  GitHub: Code2,
  'VS Code': Terminal,
  Vite: Rocket,
}

const categoryIcons = {
  Frontend: Code2,
  'State management': Layers3,
  'Data fetching': Database,
  'Development tools': Terminal,
}

function Skills() {
  return (
    <section className="section-shell" id="skills">
      <div className="container section-content">
        <div className="section-heading reveal">
          <p className="eyebrow"><span className="eyebrow-line" /> Tools of the trade</p>
          <h2>Skills &amp; <span>technologies</span></h2>
          <p className="section-subtitle">A growing toolkit for building thoughtful, reliable web experiences.</p>
        </div>
        <div className="skills-grid">
          {portfolio.skillGroups.map((group, index) => {
            const CategoryIcon = categoryIcons[group.title]
            return (
              <article className="skill-group-card reveal" key={group.title} style={{ '--delay': `${index * 70}ms` }}>
                <div className="skill-group-heading">
                  <span className="skill-category-icon"><CategoryIcon size={19} /></span>
                  <div><span className="mini-label">0{index + 1} / TOOLKIT</span><h3>{group.title}</h3></div>
                </div>
                <div className="skill-list">
                  {group.skills.map((skill) => {
                    const SkillIcon = skillIcons[skill]
                    return (
                      <div className="skill-item" key={skill}>
                        <span className="skill-icon"><SkillIcon size={16} strokeWidth={1.8} /></span>
                        <span>{skill}</span>
                      </div>
                    )
                  })}
                </div>
              </article>
            )
          })}
        </div>
        <div className="skills-footnote reveal"><span className="availability-dot" /> Currently growing with every project</div>
      </div>
    </section>
  )
}

export default Skills

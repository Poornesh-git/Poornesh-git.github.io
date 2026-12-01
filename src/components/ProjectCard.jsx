import { FiArrowUpRight } from 'react-icons/fi'

export default function ProjectCard({ project, featured = false }) {
  return (
    <article className={`project-card${featured ? ' project-card--featured' : ''}`}>
      <div className="project-card-main">
        <div className="project-card-meta">
          <span className="project-category">{project.category}</span>
          <span>{project.type}</span>
        </div>
        <h3>{project.title}</h3>
        <div className="project-story">
          <div>
            <h4>Problem</h4>
            <p>{project.problem}</p>
          </div>
          <div>
            <h4>Proposed solution</h4>
            <p>{project.solution}</p>
          </div>
        </div>
        <p className="project-audience"><strong>For:</strong> {project.audience}</p>

        <details className="project-details">
          <summary>Explore product details</summary>
          <div className="project-details-content">
            <div>
              <h4>Product insight</h4>
              <p>{project.insight}</p>
            </div>
            <div>
              <h4>Core capabilities</h4>
              <ul>
                {project.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
            </div>
            <div>
              <h4>My contribution</h4>
              <p>{project.contribution}</p>
            </div>
            <div>
              <h4>Implementation</h4>
              <div className="tag-list">
                {project.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}
              </div>
            </div>
            <div>
              <h4>Status & limitations</h4>
              <p><strong>{project.status}.</strong> {project.limitation}</p>
            </div>
          </div>
        </details>
      </div>

      <aside className="project-card-aside" aria-label={`${project.title} project links`}>
        <span className="project-status">{project.status}</span>
        {project.links.length > 0 ? (
          <div className="project-links">
            {project.links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}<FiArrowUpRight aria-hidden="true" />
              </a>
            ))}
          </div>
        ) : (
          <p className="project-link-note">No public link provided</p>
        )}
      </aside>
    </article>
  )
}

import { useState } from 'react'
import { FiArrowDownRight, FiArrowUpRight, FiMail, FiPhone } from 'react-icons/fi'
import {
  caseStudyFields,
  certifications,
  education,
  experience,
  journey,
  productExperience,
  projects,
  profile,
  publication,
  skills,
} from '../data/portfolio'
import CaseStudyCard from './CaseStudyCard'
import ProjectCard from './ProjectCard'
import SectionHeading from './SectionHeading'

const projectFilters = ['All work', ...new Set(projects.map((project) => project.category))]

function HeroSection() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-inner page-width">
        <div className="hero-copy">
          <p className="availability"><span aria-hidden="true" /> Exploring product roles</p>
          <h1>{profile.headline}</h1>
          <p className="hero-intro">{profile.introduction}</p>
          <div className="role-list" aria-label="Target roles and focus">
            {profile.roleLabels.map((label) => <span key={label}>{label}</span>)}
          </div>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore My Work<FiArrowDownRight aria-hidden="true" />
            </a>
            <a className="button button-secondary" href="#contact">
              Let&apos;s Connect<FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>

        <div
          className="product-map"
          role="img"
          aria-label="Product thinking connects customer needs, business context, and technology to a product opportunity"
        >
          <div className="map-heading">A product perspective</div>
          <div className="map-flow">
            <div className="map-inputs">
              <span className="map-node map-customer">Customer needs</span>
              <span className="map-node map-business">Business context</span>
              <span className="map-node map-technology">Technical depth</span>
            </div>
            <div className="map-connector" aria-hidden="true"><span /><span /><span /></div>
            <div className="map-outcome">
              <span className="outcome-mark" aria-hidden="true">+</span>
              <span>Product<br />opportunity</span>
            </div>
          </div>
          <p className="map-caption">Connecting what people need with what is feasible and valuable.</p>
          <div className="map-proof">
            <span>Business-facing experience</span>
            <span>Engineering foundation</span>
            <span>AI research</span>
          </div>
        </div>
      </div>
      <a className="hero-scroll" href="#about" aria-label="Scroll to About">
        <span>Scroll to explore</span><FiArrowDownRight aria-hidden="true" />
      </a>
    </section>
  )
}

function AboutSection() {
  return (
    <section className="section section-about" id="about">
      <div className="page-width">
        <SectionHeading
          title="Engineering perspective. Business context. Product ambition."
          description="I’m building toward Product Management by bringing customer-facing business experience together with the technical fluency to work closely with engineering."
        />
        <div className="about-layout">
          <div className="about-narrative">
            {profile.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <aside className="positioning-note">
            <span className="note-mark" aria-hidden="true">“</span>
            <p>{profile.positioning}</p>
            <span className="note-caption">The perspective I bring to product work</span>
          </aside>
        </div>
      </div>
    </section>
  )
}

function ProductExperienceSection() {
  return (
    <section className="section section-tinted" id="product-experience">
      <div className="page-width">
        <SectionHeading
          title="Product thinking, grounded in the field."
          description="My current role is not a PM role. It does give me practical exposure to customer needs, commercial decisions, and the operations that turn commitments into service."
        />
        <div className="lifecycle" aria-label="A customer and business workflow from understanding needs to delivering a commitment">
          {productExperience.map((stage, index) => (
            <article className="lifecycle-step" key={stage.label}>
              <div className="lifecycle-step-head">
                <span className="lifecycle-index">0{index + 1}</span>
                <span className="lifecycle-label">{stage.label}</span>
              </div>
              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
            </article>
          ))}
        </div>
        <p className="experience-boundary">
          <span>What this is—and isn’t</span>
          It is transferable business experience that informs a product mindset. It is not formal product ownership.
        </p>
      </div>
    </section>
  )
}

function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All work')
  const visibleProjects = activeFilter === 'All work'
    ? projects
    : projects.filter((project) => project.category === activeFilter)

  return (
    <section className="section" id="projects">
      <div className="page-width">
        <SectionHeading
          title="Featured projects"
          description="Product problems first, implementation second: a mix of personal projects, internal workflow work, and academic research."
        />
        <div className="project-filters" role="group" aria-label="Filter projects by category">
          {projectFilters.map((filter) => (
            <button
              className={activeFilter === filter ? 'filter-button is-active' : 'filter-button'}
              type="button"
              key={filter}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
            >
              {filter}
            </button>
          ))}
        </div>
        <p className="project-results" aria-live="polite">
          Showing {visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}.
        </p>
        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} featured={project.id === 'nammavoice'} />
          ))}
        </div>
      </div>
    </section>
  )
}

function JourneySection() {
  return (
    <section className="section section-journey" id="journey">
      <div className="page-width">
        <SectionHeading
          title="Product Management Journey"
          description="An honest snapshot of completed project work, the perspective I’m developing now, and the PM artifacts I plan to publish next."
        />
        <div className="journey-status-grid">
          <article className="journey-status journey-status--complete">
            <span className="status-label"><span aria-hidden="true" /> Completed</span>
            <h3>{journey.completed.title}</h3>
            <p>{journey.completed.description}</p>
            <p className="status-footnote">{journey.completed.note}</p>
            <a href="#projects">Explore project work<FiArrowUpRight aria-hidden="true" /></a>
          </article>
          <article className="journey-status journey-status--progress">
            <span className="status-label"><span aria-hidden="true" /> In progress</span>
            <h3>{journey.inProgress.title}</h3>
            <p>{journey.inProgress.description}</p>
            <p className="status-footnote">{journey.inProgress.note}</p>
            <a href="#experience">See business experience<FiArrowUpRight aria-hidden="true" /></a>
          </article>
        </div>
        <div className="planned-work-heading">
          <h3>Planned PM work</h3>
          <p>These are plans, not completed case studies.</p>
        </div>
        <div className="case-study-grid">
          {journey.planned.map((item) => (
            <CaseStudyCard key={item.title} item={item} fields={caseStudyFields} status={item.status} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ExpertiseSection() {
  return (
    <section className="section" id="expertise">
      <div className="page-width">
        <SectionHeading
          title="AI & technical expertise"
          description="Technical depth is a product advantage: it helps me ask better questions, understand trade-offs, and collaborate across business and engineering."
        />
        <div className="skills-intro">
          <p>Skills are grouped by how I use them—not as a list of proficiency scores.</p>
          <span>Professional exposure and learning interests are labeled separately.</span>
        </div>
        <div className="skills-grid">
          {Object.values(skills).map((group) => (
            <article className={`skill-group${group.title === 'PM craft in progress' ? ' skill-group--learning' : ''}`} key={group.title}>
              <div className="skill-group-heading">
                <h3>{group.title}</h3>
                <span>{group.label}</span>
              </div>
              <ul className="tag-list">
                {group.items.map((skill) => <li className="tag" key={skill}>{skill}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ResearchSection() {
  return (
    <section className="section section-research" id="research">
      <div className="page-width">
        <SectionHeading
          title="Research & publications"
          description="A co-authored IEEE Access paper that demonstrates experience engaging with AI architecture, evaluation methods, and technical trade-offs."
        />
        <article className="publication-card">
          <div className="publication-main">
            <span className="publication-label">IEEE Access · {publication.date}</span>
            <h3>{publication.title}</h3>
            <p>{publication.summary}</p>
            <a className="text-link" href={publication.link} target="_blank" rel="noopener noreferrer">
              Read IEEE Publication<FiArrowUpRight aria-hidden="true" />
            </a>
            <p className="publication-authorship">Co-author · Shared research contribution; not an independently led study.</p>
          </div>
          <div className="research-methods">
            <h4>Research components</h4>
            <ol>
              {publication.methods.map((method, index) => (
                <li key={method}><span>0{index + 1}</span>{method}</li>
              ))}
            </ol>
            <p>DOI: {publication.doi}</p>
          </div>
        </article>
      </div>
    </section>
  )
}

function ExperienceSection() {
  return (
    <section className="section" id="experience">
      <div className="page-width">
        <SectionHeading
          title="Experience"
          description="Customer-facing commercial work is where I’m learning how requirements, business priorities, stakeholders, and service operations intersect."
        />
        <article className="experience-entry">
          <div className="experience-date">
            <span>{experience.period}</span>
            <span>{experience.location}</span>
          </div>
          <div className="experience-body">
            <div className="experience-title">
              <div>
                <h3>{experience.role}</h3>
                <p>{experience.company}</p>
              </div>
              <span className="current-role">Current role</span>
            </div>
            <p className="experience-summary">{experience.summary}</p>
            <ul className="responsibility-list">
              {experience.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}
            </ul>
            <div className="product-lens-note">
              <strong>Product lens</strong>
              <p>{experience.productLens}</p>
            </div>
            <div className="capability-list" aria-label="Transferable product management capabilities">
              {experience.capabilities.map((capability) => <span key={capability}>{capability}</span>)}
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}

function EducationSection() {
  return (
    <section className="section section-tinted" id="education">
      <div className="page-width">
        <SectionHeading
          title="Education & certifications"
          description="Business studies build my management lens; engineering provides the technical foundation behind my interest in AI and technology products."
        />
        <div className="education-layout">
          <div className="education-list">
            {education.map((item) => (
              <article className="education-item" key={item.qualification}>
                <div className="education-period">{item.period}</div>
                <div>
                  <h3>{item.qualification}</h3>
                  <p className="education-institution">{item.institution}</p>
                  {item.result && <p className="education-result">{item.result}</p>}
                  <p>{item.context}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="certification-panel">
            <h3>Certifications</h3>
            <div className="certification-list">
              {certifications.map((certification) => (
                <article className="credential" key={`${certification.title}-${certification.detail}`}>
                  <span className="credential-mark" aria-hidden="true">↗</span>
                  <div>
                    <h4>{certification.title}</h4>
                    {certification.detail && <p>{certification.detail}</p>}
                    {certification.issuer && <span>{certification.issuer}</span>}
                  </div>
                </article>
              ))}
            </div>
            <p className="credential-note">No certificate IDs or verification links are listed because none were provided.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  const resumeHref = profile.resumePath
    ? `${import.meta.env.BASE_URL}${profile.resumePath.replace(/^\/+/, '')}`
    : null

  return (
    <section className="section section-contact" id="contact">
      <div className="page-width">
        <div className="contact-panel">
          <div className="contact-copy">
            <SectionHeading
              title="Let’s talk about product, AI, and customer problems."
              description="I’m exploring Associate Product Manager and AI Product Manager opportunities where business context and technical depth can work together."
            />
            <a className="button button-primary" href={`mailto:${profile.email}`}>
              <FiMail aria-hidden="true" /> Email Allam
            </a>
          </div>
          <div className="contact-links">
            <a href={`mailto:${profile.email}`}><span>Email</span><strong>{profile.email}</strong><FiArrowUpRight aria-hidden="true" /></a>
            <a href={`tel:${profile.phone.replace(/[^\d+]/g, '')}`}><span>Phone</span><strong>{profile.phone}</strong><FiPhone aria-hidden="true" /></a>
            <a href={profile.linkedIn} target="_blank" rel="noopener noreferrer"><span>LinkedIn</span><strong>Connect professionally</strong><FiArrowUpRight aria-hidden="true" /></a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer"><span>GitHub</span><strong>Explore repositories</strong><FiArrowUpRight aria-hidden="true" /></a>
            {resumeHref && (
              <a href={resumeHref} download>
                <span>Resume</span><strong>Download PDF</strong><FiArrowUpRight aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default function PortfolioSections() {
  return (
    <main id="main-content">
      <HeroSection />
      <AboutSection />
      <ProductExperienceSection />
      <ProjectsSection />
      <JourneySection />
      <ExpertiseSection />
      <ResearchSection />
      <ExperienceSection />
      <EducationSection />
      <ContactSection />
    </main>
  )
}

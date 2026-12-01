import { FiArrowRight } from 'react-icons/fi'

export default function CaseStudyCard({ item, fields, status = 'Coming Soon' }) {
  const resolvedStatus = item.status || status
  const caseStudyContent = item.sections
    ? fields.filter((field) => item.sections[field]?.trim())
    : []
  const isPlanned = resolvedStatus === 'Coming Soon'

  return (
    <article className="case-study-card">
      <div className="case-study-card-top">
        <span className={isPlanned ? 'coming-soon' : 'case-study-status'}>{resolvedStatus}</span>
        <FiArrowRight aria-hidden="true" />
      </div>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <details>
        <summary>{isPlanned ? 'Planned case-study structure' : 'Read case study'}</summary>
        {isPlanned ? (
          <ul className="case-study-fields">
            {fields.map((field) => <li key={field}>{field}</li>)}
          </ul>
        ) : (
          <div className="case-study-content">
            {caseStudyContent.map((field) => (
              <section key={field}>
                <h4>{field}</h4>
                <p>{item.sections[field]}</p>
              </section>
            ))}
          </div>
        )}
      </details>
    </article>
  )
}

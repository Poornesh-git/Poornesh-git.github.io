export default function SectionHeading({ title, description, compact = false }) {
  return (
    <div className={`section-heading${compact ? ' section-heading--compact' : ''}`}>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

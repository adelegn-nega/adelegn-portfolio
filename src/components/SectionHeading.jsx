export default function SectionHeading({ number, eyebrow, title, children }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">
        <span className="eyebrow-number">{number}</span>
        <span className="eyebrow-rule" />
        {eyebrow}
      </p>
      <h2>{title}</h2>
      {children}
    </div>
  );
}

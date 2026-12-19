import SectionHeading from "./SectionHeading.jsx";

const coursework = [
  "Database systems",
  "Data structures & algorithms",
  "Web and mobile development",
];

export default function Education() {
  return (
    <section className="content-section education-section page-width" id="education">
      <div className="section-intro">
        <SectionHeading
          eyebrow="EDUCATION"
          number="04"
          title={<>Learning with purpose<span>.</span></>}
        />
        <span className="education-status">
          <span />
          3rd-year student
        </span>
      </div>
      <article className="education-card">
        <div aria-hidden="true" className="education-monogram">UoG</div>
        <div className="education-details">
          <p className="education-degree">B.Sc. IN INFORMATION SYSTEMS</p>
          <h3>University of Gondar</h3>
          <p>Tewodros Campus · Gondar, Ethiopia</p>
        </div>
        <div className="coursework">
          <p className="coursework-label">COURSEWORK AREAS</p>
          <ul>
            {coursework.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </article>
    </section>
  );
}

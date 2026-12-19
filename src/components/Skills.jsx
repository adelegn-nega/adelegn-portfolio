import SectionHeading from "./SectionHeading.jsx";

const skillGroups = [
  {
    label: "Languages",
    index: "01",
    items: ["Java", "JavaScript", "SQL", "HTML & CSS"],
  },
  {
    label: "Frameworks",
    index: "02",
    items: ["React", "Node.js", "Spring Boot", "Flutter"],
  },
  {
    label: "Databases",
    index: "03",
    items: ["MySQL Server 8.0", "Oracle AI Database 26ai", "H2 Database"],
  },
  {
    label: "Tools & Platforms",
    index: "04",
    items: ["Git", "GitHub", "Vite", "VS Code", "MySQL Workbench", "Oracle SQL Developer"],
  },
];

export default function Skills() {
  return (
    <section className="content-section skills-section" id="skills">
      <div className="page-width">
        <SectionHeading
          eyebrow="TECHNICAL SKILLS"
          number="03"
          title={<>A growing toolkit<span>.</span></>}
        />
        <div className="skill-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.index}>
              <div className="skill-card-top">
                <span>{group.index}</span>
                <span className="skill-card-mark" aria-hidden="true">✳</span>
              </div>
              <h3>{group.label}</h3>
              <ul>
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

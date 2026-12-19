import { projects } from "../data/projects.js";
import { ArrowIcon } from "./Icons.jsx";
import SectionHeading from "./SectionHeading.jsx";

export default function Projects() {
  return (
    <section className="content-section projects-section page-width" id="projects">
      <div className="section-intro">
        <SectionHeading
          eyebrow="SELECTED WORK"
          number="02"
          title={<>Featured projects<span>.</span></>}
        />
        <p className="section-description">
          A selection of coursework, collaborative builds, and personal projects.
        </p>
      </div>
      <div className="project-grid">
        {projects.map((project) => {
          const projectContent = (
            <>
              <div className={`project-art ${project.theme}`}>
                <span className="project-index">{project.number} / 05</span>
                <span aria-hidden="true" className="project-initials">
                  {project.initials}
                </span>
                <span className="project-art-label">{project.category}</span>
                {project.href && (
                  <span className="project-link-icon">
                    <ArrowIcon diagonal />
                  </span>
                )}
              </div>
              <div className="project-details">
                <p className="project-category">{project.category}</p>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-meta">
                  <span>{project.repository}</span>
                  {project.href && <ArrowIcon diagonal />}
                </div>
                <ul aria-label="Project technologies" className="project-stack">
                  {project.stack.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </>
          );

          return project.href ? (
            <a
              aria-label={`${project.name} GitHub repository`}
              className="project-card project-card-link"
              href={project.href}
              key={project.number}
              rel="noreferrer"
              target="_blank"
            >
              {projectContent}
            </a>
          ) : (
            <article className="project-card" key={project.number}>
              {projectContent}
            </article>
          );
        })}
      </div>
    </section>
  );
}

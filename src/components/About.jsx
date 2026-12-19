import SectionHeading from "./SectionHeading.jsx";

export default function About() {
  return (
    <section className="content-section about-section" id="about">
      <div className="page-width about-layout">
        <SectionHeading
          eyebrow="ABOUT"
          number="01"
          title={<>Making technology useful, one idea at a time.</>}
        />
        <div className="about-copy">
          <p>
            I’m an Information Systems student at the University of Gondar,
            Tewodros Campus. My interests span building for the web and mobile,
            and designing relational databases that keep information organized
            and useful.
          </p>
          <p>
            I learn by making projects, exploring new tools, and collaborating
            with others. I’m currently growing my skills across software
            development, database systems, and the ideas that connect them.
          </p>
          <div className="about-pill-row">
            <span>Web development</span>
            <span>Mobile apps</span>
            <span>Relational databases</span>
          </div>
        </div>
      </div>
    </section>
  );
}

import { ArrowIcon, GithubIcon } from "./Icons.jsx";

export default function Hero() {
  const baseUrl = import.meta.env.BASE_URL;
  const cvUrl = import.meta.env.BASE_URL + "Adelegn_Nega_CV.pdf";

  return (
    <section className="hero page-width" id="home">
      <div className="hero-copy">
        <p className="availability">
          <span className="availability-dot" />
          <span className="availability-copy">OPEN TO LEARNING & COLLABORATION</span>
        </p>
        <p className="hero-overline">HELLO, I’M</p>
        <h1>Adelegn Nega<span>.</span></h1>
        <h2>Information Systems Student</h2>
        <p className="hero-description">
          I’m a third-year student exploring web, mobile, and relational database
          development—and how thoughtful technology can solve practical problems.
        </p>
        <div className="hero-location">
          <span>Gondar, Ethiopia</span>
          <span className="location-separator" />
          <span>University of Gondar · Tewodros Campus</span>
        </div>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            View projects <ArrowIcon />
          </a>
          <a
            className="button button-secondary"
            download
            href={cvUrl}
          >
            Download CV <ArrowIcon diagonal />
          </a>
          <a
            aria-label="Visit Adelegn Nega on GitHub"
            className="hero-github"
            href="https://github.com/adelegn-nega"
            rel="noreferrer"
            target="_blank"
          >
            <GithubIcon />
            <span>GitHub</span>
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-grid-pattern" />
        <div className="hero-orbit orbit-outer" />
        <div className="hero-orbit orbit-inner" />
        <figure className="hero-photo-card">
          <img
            alt="Portrait of Adelegn Nega"
            className="hero-photo"
            src={`${baseUrl}adelegn-nega.png`}
          />
          <figcaption>
            <span>BUILDING A FOUNDATION</span>
            <span>IS / 3RD YEAR</span>
          </figcaption>
        </figure>
        <span className="hero-visual-label">STUDENT · BUILDER · LIFELONG LEARNER</span>
        <span aria-hidden="true" className="hero-spark">✳</span>
      </div>
      <a className="scroll-cue" href="#about">
        <span />
        SCROLL TO EXPLORE
      </a>
    </section>
  );
}

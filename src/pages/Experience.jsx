import "./Experience.css";

export default function Experience() {
  return (
    <section id="experience" className="experience-section">

      <span className="experience-label">
        05 / PROFESSIONAL EXPERIENCE
      </span>

      <h2 className="experience-heading">
        Beyond the
        <br />
        <span>classroom.</span>
      </h2>

      <p className="experience-intro">
        Real projects. Real responsibilities. Real experience.
        Turning technical knowledge into practical solutions.
      </p>

      <div className="experience-card">

        <div className="experience-top">
          <span>01 / INTERNSHIP</span>
          <span>COMPLETED ✓</span>
        </div>

        <h3>Full Stack Developer Intern</h3>

        <h4>Ardhaya IT Company — Goa, India</h4>

        <div className="experience-stats">

          <div>
            <strong>3 Months</strong>
            <p>Internship Experience</p>
          </div>

          <div>
            <strong>120 Hrs</strong>
            <p>Internship Training</p>
          </div>

        </div>

        <p className="experience-description">
          Gained practical experience in full-stack web
          development, working with real-world projects,
          professional development workflows and
          problem-solving.
        </p>

        <div className="experience-tags">
          <span>Full Stack Development</span>
          <span>Problem Solving</span>
          <span>Team Collaboration</span>
          <span>Real-world Projects</span>
        </div>

        <a href="#certificates" className="experience-link">
          Explore Certificates ↗
        </a>

      </div>

    </section>
  );
}
import {
  GraduationCap,
  Download,
  ArrowUpRight,
  BookOpen,
} from "lucide-react";

import "./Education.css";

export default function Education() {
  return (
    <section id="education" className="education-section">

      <span className="education-label reveal">
        03 / MY JOURNEY
      </span>

      <h2 className="education-heading reveal">
        Learning today.
        <br />
        Building tomorrow.
      </h2>

      <div className="education-grid">

        <article className="education-card reveal">

          <div className="education-icon">
            <GraduationCap size={35} strokeWidth={1.5} />
          </div>

          <span className="education-status">
            CURRENTLY PURSUING
          </span>

          <h3>Bachelor of Computer Applications</h3>

          <p>
            GVM's GGPR College of Commerce & Economics
          </p>

          <p>Ponda, Goa, India</p>

          <span className="education-year">
            Final Year — BCA
          </span>

        </article>

        <article className="education-card reveal">

          <div className="education-icon">
            <BookOpen size={35} strokeWidth={1.5} />
          </div>

          <span className="education-status">
            BEYOND THE CLASSROOM
          </span>

          <h3>Learning by building.</h3>

          <p>
            I believe real learning happens when ideas
            become working projects.
          </p>

          <p>
            Through internships, freelance development
            and personal projects, I continue to grow
            as a developer and problem solver.
          </p>

        </article>

      </div>

      <div className="resume-banner reveal">

        <div>
          <span>WANT TO KNOW MORE?</span>

          <h3>My experience. On paper.</h3>

          <p>
            Explore my education, technical skills
            and professional experience.
          </p>
        </div>

        <div className="resume-buttons">

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            View Resume
            <ArrowUpRight size={18} />
          </a>

          <a
            href="/resume.pdf"
            download="Sayeed_Momin_Resume.pdf"
            className="resume-download"
          >
            Download CV
            <Download size={18} />
          </a>

        </div>

      </div>

    </section>
  );
}
import {
  ArrowUpRight,
  Monitor,
  Server,
  Database,
  Terminal,
} from "lucide-react";

import { skills } from "../data/skills";
import "./Skills.css";

const icons = [Monitor, Server, Database, Terminal];

export default function Skills() {
  return (
    <section id="skills" className="skills-section">

      <div className="skills-header reveal">
        <span className="skills-label">
          02 / MY DIGITAL TOOLBOX
        </span>

        <ArrowUpRight size={35} strokeWidth={1.3} />
      </div>

      <h2 className="skills-heading reveal">
        Good ideas deserve
        <br />
        <span>great technology.</span>
      </h2>

      <p className="skills-intro reveal">
        Technology is my toolbox. Creativity is my approach.
        Here's what I work with to build modern websites
        and digital solutions.
      </p>

      <div className="skills-grid">

        {skills.map((group, index) => {
          const Icon = icons[index];

          return (
            <article
              key={group.number}
              className="skill-card reveal"
            >

              <div className="skill-card-header">
                <span>{group.number} /</span>
                <Icon size={30} strokeWidth={1.4} />
              </div>

              <h3>{group.category}</h3>

              <p>{group.description}</p>

              <div className="technology-list">
                {group.technologies.map((technology) => (
                  <span
                    className="technology-tag"
                    key={technology}
                  >
                    {technology}
                  </span>
                ))}
              </div>

            </article>
          );
        })}

      </div>

      <div className="skills-bottom reveal">
        <span className="learning-dot"></span>
        Always learning. Always building. Always improving.
      </div>

    </section>
  );
}
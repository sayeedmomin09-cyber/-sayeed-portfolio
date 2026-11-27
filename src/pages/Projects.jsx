import { useState } from "react";
import {
  ArrowUpRight,
  Code2,
  Globe,
  Layers,
} from "lucide-react";

import { projects } from "../data/projects";
import "./Projects.css";

const filters = [
  "All Projects",
  "Live",
  "Other Projects",
];

function ProjectCard({ project }) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="project-card">

      <div
        className="project-visual"
        style={{ backgroundColor: project.color }}
      >
        <span className="project-status">
          {project.status}
        </span>

        {!imageError ? (
          <img
            src={project.image}
            alt={`${project.name} website preview`}
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="project-placeholder">
            <Layers size={45} strokeWidth={1.2} />
            <h3>{project.name}</h3>
            <p>{project.type}</p>
          </div>
        )}

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-view-button"
            aria-label={`Visit ${project.name}`}
          >
            View Project
            <ArrowUpRight size={20} />
          </a>
        )}
      </div>

      <div className="project-title-row">
        <h3>{project.name}</h3>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-arrow"
            aria-label={`Open ${project.name}`}
          >
            <ArrowUpRight size={24} />
          </a>
        )}
      </div>

      <div className="project-category">
        {project.category} — {project.type}
      </div>

      <p className="project-description">
        {project.description}
      </p>

      <div className="project-technologies">
        {project.technologies.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>

    </article>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] =
    useState("All Projects");

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === "All Projects") return true;
    if (activeFilter === "Live") return Boolean(project.liveUrl);
    return !project.liveUrl;
  });

  return (
    <section id="work" className="projects-section">

      <div className="projects-header reveal">
        <span>04 / SELECTED WORK</span>
        <Globe size={30} strokeWidth={1.3} />
      </div>

      <h2 className="projects-heading reveal">
        Less talking.
        <br />
        More <span>building.</span>
      </h2>

      <p className="projects-intro reveal">
        Real ideas. Real challenges. Real solutions.
        Explore some of the websites and applications
        I've worked on.
      </p>

      <div className="project-filters">

        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={activeFilter === filter}
            className={
              activeFilter === filter
                ? "project-filter active"
                : "project-filter"
            }
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}

      </div>

      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}
      </div>

      <div className="projects-bottom">
        <a
          href="https://github.com/sayeedmomin09-cyber"
          target="_blank"
          rel="noopener noreferrer"
          className="github-project-button"
        >
          <Code2 size={21} />
          Explore my GitHub
          <ArrowUpRight size={18} />
        </a>
      </div>

    </section>
  );
}
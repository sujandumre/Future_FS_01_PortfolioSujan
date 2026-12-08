
import {
  ExternalLink,
  ArrowUpRight,
  Code2
} from "lucide-react";

export const ProjectCard = ({ project }) => {
  return (
    <article
      className={`project-card ${
        project.featured ? "featured-project" : ""
      }`}
    >
      <div className="project-image">
        <img
          src={project.image}
          alt={`${project.title} project preview`}
          loading="lazy"
        />

        {project.featured && (
          <span className="featured-label">
            Featured Project
          </span>
        )}

        {!project.demo && (
          <span className="project-status">
            GitHub Available
          </span>
        )}
      </div>

      <div className="project-content">

        <span className="project-category">
          {project.category}
        </span>

        <div className="project-title-row">
          <h3>{project.title}</h3>
          <ArrowUpRight
            className="project-arrow"
            size={22}
          />
        </div>

        <p className="project-description">
          {project.description}
        </p>

        <div className="project-technologies">
          {project.technologies.map((technology) => (
            <span key={technology}>
              {technology}
            </span>
          ))}
        </div>

        <div className="project-links">

          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link github-link"
          >
            
            <Code2 size={18} />
            GitHub
          </a>

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link demo-link"
            >
              <ExternalLink size={17} />
              Live Demo
            </a>
          )}

        </div>
      </div>
    </article>
  );
};



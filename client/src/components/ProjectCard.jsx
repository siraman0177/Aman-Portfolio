import { FiArrowUpRight } from "react-icons/fi";

export default function ProjectCard({
  project,
  category = "PROJECT"
}) {
  return (
    <article className="project-card">

      <div className="project-top">
        <span className="mono">
          {project.number} / {category}
        </span>

        <span className="project-date">
          {project.date}
        </span>
      </div>

      <h3>{project.title}</h3>

      <ul>
        {project.description.map((line, i) => (
          <li key={i}>{line}</li>
        ))}
      </ul>

      <div className="tags">
        {project.stack.map(t => (
          <span key={t}>{t}</span>
        ))}
      </div>

      {project.links?.length > 0 && (
        <div className="project-links">
          {project.links.map(link => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noreferrer"
            >
              {link.label}
              <FiArrowUpRight />
            </a>
          ))}
        </div>
      )}

    </article>
  );
}

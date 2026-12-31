import { projects, research } from "../data.js";
import ProjectCard from "../components/ProjectCard.jsx";

export default function Projects() {
  return (
    <div className="wrap page">

      {/* Projects Section */}
      <section>
        <p className="eyebrow">01 / PROJECTS</p>

        <h1 className="page-title">
          Selected engineering work.
        </h1>

        <p className="page-intro">
          AI-powered applications and software engineering
          projects focused on solving real-world problems.
        </p>

        <div className="project-grid">
          {projects.map(p => (
            <ProjectCard
              key={p.number}
              project={p}
            />
          ))}
        </div>
      </section>

      {/* Research Section */}
      <section className="section" id="research">

        <div className="section-head">
          <div>
            <p className="eyebrow">02 / RESEARCH</p>

            <h2>Research and experimentation.</h2>
          </div>
        </div>

        <div className="project-grid">
          {research.map(r => (
            <ProjectCard
              key={r.number}
              project={r}
              category="RESEARCH"
            />
          ))}
        </div>

      </section>

    </div>
  );
}

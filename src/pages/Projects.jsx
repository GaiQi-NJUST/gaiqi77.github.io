import { useNavigate } from 'react-router-dom';
import projects from '../data/projects';
import '../styles/projects.css';

export default function Projects() {
  const navigate = useNavigate();

  return (
    <div className="page container">
      <div className="page-header">
        <h1>项目作品</h1>
        <p>这里展示了我参与和开发的一些项目，涵盖机器人、嵌入式、前端等多个领域。</p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <div
            key={project.id}
            className="project-card"
            onClick={() => navigate(`/projects/${project.id}`)}
          >
            <img
              className="project-card-image"
              src={project.image}
              alt={project.title}
            />
            <div className="project-card-body">
              <h3>{project.title}</h3>
              <p className="project-subtitle">{project.subtitle}</p>
              <p className="project-description">{project.description}</p>
              <div className="project-tags">
                {project.techStack.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="project-card-footer">
                <span className="project-year">{project.year}</span>
                <span className="project-link">了解更多 →</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

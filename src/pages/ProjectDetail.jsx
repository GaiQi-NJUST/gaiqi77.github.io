import { useParams, useNavigate } from 'react-router-dom';
import projects from '../data/projects';
import '../styles/projects.css';

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="page container" style={{ textAlign: 'center' }}>
        <h1>项目未找到</h1>
        <p style={{ margin: '20px 0', color: '#666' }}>抱歉，找不到该项目。</p>
        <button className="btn btn-primary" onClick={() => navigate('/projects')}>
          返回项目列表
        </button>
      </div>
    );
  }

  return (
    <div className="page container">
      <div className="project-detail">
        <div className="project-detail-header">
          <h1>{project.title}</h1>
          <p className="project-detail-subtitle">{project.subtitle}</p>
          <div className="project-tags">
            {project.techStack.map((tech) => (
              <span key={tech} className="tag">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <img
          className="project-detail-image"
          src={project.image}
          alt={project.title}
        />

        <p className="project-detail-description">{project.description}</p>

        <div className="project-detail-section">
          <h2>技术栈</h2>
          <div className="project-tags">
            {project.techStack.map((tech) => (
              <span key={tech} className="tag" style={{ fontSize: '0.9rem', padding: '6px 16px' }}>
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="project-detail-section">
          <h2>链接</h2>
          <div className="project-detail-links">
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                访问项目 →
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                查看源码 →
              </a>
            )}
          </div>
        </div>

        <div style={{ marginTop: 48, textAlign: 'center' }}>
          <button
            className="btn btn-outline"
            onClick={() => navigate('/projects')}
          >
            ← 返回项目列表
          </button>
        </div>
      </div>
    </div>
  );
}

import { useNavigate } from 'react-router-dom';
import projects from '../data/projects';
import posts from '../data/posts';
import '../styles/home.css';

export default function Home() {
  const navigate = useNavigate();

  const featuredProjects = projects.filter((p) => p.featured);
  const recentPosts = posts.slice(0, 3);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>gaiqi77</h1>
          <p className="hero-subtitle">学生 · 开发者 · 技术爱好者</p>
          <p className="hero-description">
            南京理工大学在读，热爱 ROS2 机器人、嵌入式开发和前端技术。
            这里记录我的学习历程与项目实践。
          </p>
          <div className="hero-buttons">
            <button
              className="btn btn-primary"
              onClick={() => window.open('https://gaiqi77.github.io/automath/', '_blank')}
            >
              查看我的作品 →
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => navigate('/about')}
            >
              关于我
            </button>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="featured-section">
        <div className="container">
          <h2 className="section-title">精选项目</h2>
          <div className="featured-grid">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="featured-card"
                onClick={() => navigate(`/projects/${project.id}`)}
              >
                <div className="featured-card-icon">📦</div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <span className="card-link">
                  了解更多 →
                </span>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center' }}>
            <button
              className="btn btn-outline"
              onClick={() => navigate('/projects')}
            >
              查看全部项目
            </button>
          </div>
        </div>
      </section>

      {/* Recent Blog Posts */}
      <section className="home-blog-preview">
        <div className="container">
          <h2 className="section-title">最新文章</h2>
          <div className="blog-preview-list">
            {recentPosts.map((post) => (
              <div
                key={post.id}
                className="blog-preview-item"
                onClick={() => navigate(`/blog/${post.id}`)}
              >
                <div className="post-date">{post.date}</div>
                <h3>{post.title}</h3>
                <p>{post.summary}</p>
              </div>
            ))}
          </div>
          <div className="view-all">
            <button
              className="btn btn-outline"
              onClick={() => navigate('/blog')}
            >
              阅读更多文章
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

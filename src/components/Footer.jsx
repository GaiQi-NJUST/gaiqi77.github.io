import { Link } from 'react-router-dom';
import '../styles/footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-info">
            <h3>gaiqi77</h3>
            <p>
              南京理工大学学生 · ROS2 机器人 · 嵌入式开发 · 前端技术
              <br />
              用代码探索世界，用技术创造价值
            </p>
          </div>
          <div className="footer-social">
            <a
              href="https://github.com/gaiqi-NJUST"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              GH
            </a>
            <Link to="/about" aria-label="关于" title="关于我">
              👤
            </Link>
            <Link to="/blog" aria-label="博客" title="博客">
              📝
            </Link>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} gaiqi77. Built with React & Vite.</p>
        </div>
      </div>
    </footer>
  );
}

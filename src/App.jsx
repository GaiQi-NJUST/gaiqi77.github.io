import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Skills from './pages/Skills';
import './styles/global.css';

export default function App() {
  return (
    <Router>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogPost />} />
          <Route path="/skills" element={<Skills />} />
          {/* 404 */}
          <Route
            path="*"
            element={
              <div
                className="page container"
                style={{ textAlign: 'center', paddingTop: '160px' }}
              >
                <h1 style={{ fontSize: '4rem', color: '#0078d4' }}>404</h1>
                <p style={{ margin: '20px 0', color: '#666', fontSize: '1.2rem' }}>
                  页面未找到
                </p>
                <a href="/" className="btn btn-primary">
                  返回首页
                </a>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

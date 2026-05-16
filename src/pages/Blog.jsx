import { useNavigate } from 'react-router-dom';
import posts from '../data/posts';
import '../styles/blog.css';

export default function Blog() {
  const navigate = useNavigate();

  return (
    <div className="page container">
      <div className="page-header">
        <h1>博客文章</h1>
        <p>分享技术学习笔记、项目经验和成长感悟。</p>
      </div>

      <div className="blog-list">
        {posts.map((post) => (
          <div
            key={post.id}
            className="blog-post-item"
            onClick={() => navigate(`/blog/${post.id}`)}
          >
            <div className="post-meta">
              <span className="post-date">{post.date}</span>
              <div className="post-tags">
                {post.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <h2>{post.title}</h2>
            <p className="post-summary">{post.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

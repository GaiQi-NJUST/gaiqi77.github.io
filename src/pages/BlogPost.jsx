import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import posts from '../data/posts';
import '../styles/blog.css';

export default function BlogPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);

  const post = posts.find((p) => p.id === id);

  useEffect(() => {
    if (!post) {
      setLoading(false);
      return;
    }

    setLoading(true);
    // Fetch markdown content from the public directory
    fetch(post.contentFile)
      .then((res) => {
        if (!res.ok) throw new Error('文章加载失败');
        return res.text();
      })
      .then((text) => {
        setContent(text);
        setLoading(false);
      })
      .catch(() => {
        // Fallback: render inline content if fetch fails
        setContent(`# ${post.title}\n\n> 这篇文章的内容正在加载中，请稍后再试。\n\n${post.summary}`);
        setLoading(false);
      });
  }, [post]);

  if (!post) {
    return (
      <div className="page container" style={{ textAlign: 'center' }}>
        <h1>文章未找到</h1>
        <p style={{ margin: '20px 0', color: '#666' }}>抱歉，找不到该文章。</p>
        <button className="btn btn-primary" onClick={() => navigate('/blog')}>
          返回博客列表
        </button>
      </div>
    );
  }

  return (
    <div className="page container">
      <div className="blog-post-detail">
        <div className="post-header">
          <h1>{post.title}</h1>
          <div className="post-meta">
            <span>{post.date}</span>
            <div className="post-tags">
              {post.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#999' }}>
            加载中...
          </div>
        ) : (
          <div className="markdown-content">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
          </div>
        )}

        <div style={{ marginTop: 48, textAlign: 'center' }}>
          <button
            className="btn btn-outline"
            onClick={() => navigate('/blog')}
          >
            ← 返回博客列表
          </button>
        </div>
      </div>
    </div>
  );
}

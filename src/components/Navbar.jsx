import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import '../styles/navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span className="navbar-logo-icon">G</span>
          gaiqi77
        </Link>

        <button
          className="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="切换菜单"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <NavLink to="/" onClick={closeMenu} end>
            首页
          </NavLink>
          <NavLink to="/about" onClick={closeMenu}>
            关于
          </NavLink>
          <NavLink to="/projects" onClick={closeMenu}>
            项目
          </NavLink>
          <NavLink to="/blog" onClick={closeMenu}>
            博客
          </NavLink>
          <NavLink to="/skills" onClick={closeMenu}>
            技能
          </NavLink>
          <NavLink to="/about" onClick={closeMenu}>
            联系
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

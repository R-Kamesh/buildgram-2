// src/components/Navbar.tsx
import { Link } from 'react-router-dom';
import { currentUser } from '../mockData';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          BuildGram
        </Link>

        {/* Nav Icons */}
        <div className="navbar-icons">
          <Link to="/" className="navbar-icon" title="Home">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
              <path d="M9 21V12h6v9" />
            </svg>
          </Link>

          <button className="navbar-icon" title="Explore">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>

          <button className="navbar-icon" title="Notifications">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 01-3.46 0" />
            </svg>
          </button>

          {/* Avatar → navigate to own profile */}
          <Link to={`/profile/${currentUser.username}`} className="navbar-avatar-link" title="My Profile">
            <img
              src={currentUser.avatarUrl}
              alt={currentUser.username}
              className="navbar-avatar"
            />
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

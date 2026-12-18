import { useContext, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Navbar() {
  const { currentUser, logout } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          CampusConnect
        </Link>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>

        <nav className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/communities" onClick={closeMenu}>
            Communities
          </NavLink>
          <NavLink to="/study-groups" onClick={closeMenu}>
            Study Groups
          </NavLink>
          <NavLink to="/study-partners" onClick={closeMenu}>
            Study Partners
          </NavLink>
          <NavLink to="/mentorship" onClick={closeMenu}>
            Mentorship
          </NavLink>
          <NavLink to="/support" onClick={closeMenu}>
            Support
          </NavLink>
          <NavLink to="/feedback" onClick={closeMenu}>
            Feedback
          </NavLink>

          <div className="navbar-auth">
            {currentUser ? (
              <>
                <span className="user-greeting">Hi, {currentUser.name}</span>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className="btn btn-outline btn-sm" onClick={closeMenu}>
                  Login
                </NavLink>
                <NavLink to="/register" className="btn btn-primary btn-sm" onClick={closeMenu}>
                  Register
                </NavLink>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;

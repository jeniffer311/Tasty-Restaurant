import React, { useEffect, useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import logo from '../assets/logo.png';
import './Navbar.css';

const Navbars = ({ isAuth, onLogout }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [adminMenuOpen, setAdminMenuOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : 'auto';
  }, [menuOpen]);

  const handleNavClick = (sectionId) => {
    closeMenu();
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleAdminMenu = () => {
    setAdminMenuOpen((prev) => !prev);
  };

  const handleLogout = () => {
    closeMenu();
    onLogout();
    setAdminMenuOpen(false);
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <img src={logo} alt="Tasty House" />
      </div>

      <div className="menu-icon" onClick={toggleMenu}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

      <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
        <li><button onClick={() => handleNavClick('home')} className="nav-button-link">Home</button></li>
        <li><button onClick={() => handleNavClick('menu')} className="nav-button-link">Menu</button></li>
        <li><button onClick={() => handleNavClick('contact')} className="nav-button-link">Contact</button></li>

        <li className="admin-dropdown">
          {isAuth ? (
            <div className="dropdown-container">
              <button onClick={toggleAdminMenu} className="admin-link">
                Admin Panel ▾
              </button>
              {adminMenuOpen && (
                <ul className="dropdown-menu">
                  <li>
                    <Link to="/menuadmin" onClick={() => { closeMenu(); setAdminMenuOpen(false); }}>
                      Dashboard
                    </Link>
                  </li>
                  <li>
                    <button onClick={handleLogout}>
                      Logout
                    </button>
                  </li>
                </ul>
              )}
            </div>
          ) : (
            <Link to="/admin" onClick={closeMenu} className="admin-link">Admin</Link>
          )}
        </li>
      </ul>
    </nav>
  );
};

export default Navbars;

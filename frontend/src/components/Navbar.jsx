import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from './Logo';

import { Sun, Moon, Menu, X } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Initialize theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setIsDark(false);
      document.documentElement.setAttribute('data-theme', 'light');
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    if (newTheme) {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav style={{ 
      position: 'fixed', 
      top: 0, 
      left: 0, 
      right: 0, 
      zIndex: 1000,
      padding: scrolled ? '1rem 0' : '1.5rem 0',
      background: scrolled ? 'var(--nav-bg)' : 'transparent',
      backdropFilter: scrolled ? 'blur(10px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--glass-border)' : '1px solid transparent',
      transition: 'all 0.3s ease'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to={user ? "/dashboard" : "/"} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.8rem', zIndex: 1001 }}>
          <div style={{ background: 'rgba(212, 175, 55, 0.1)', padding: '0.4rem', borderRadius: '12px', display: 'flex' }}>
            <Logo size={32} color="#D4AF37" />
          </div>
          <span style={{ fontSize: '1.5rem', fontWeight: '700', color: isDark ? 'white' : 'var(--text-main)', letterSpacing: '-0.5px' }}>QuickInsure</span>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>

          <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <Link to="/" className="nav-link" style={{ marginLeft: 0 }}>Home</Link>
            <Link to="/about" className="nav-link" style={{ marginLeft: 0 }}>About</Link>
            <Link to="/contact" className="nav-link" style={{ marginLeft: 0 }}>Contact</Link>
            {user && (
              <Link to="/dashboard" className="nav-link" style={{ marginLeft: 0 }}>Dashboard</Link>
            )}
            
            {!user ? (
              <>
                <Link to="/login" className="nav-link" style={{ marginLeft: 0 }}>Login</Link>
                <Link to="/register" className="nav-link" style={{ 
                  marginLeft: 0, 
                  padding: '0.6rem 1.5rem', 
                  background: 'rgba(212, 175, 55, 0.1)', 
                  borderRadius: '50px', 
                  color: 'var(--text-primary)',
                  border: '1px solid rgba(212, 175, 55, 0.3)'
                }}>
                  Register
                </Link>
              </>
            ) : (
              <>
                <span style={{ color: 'var(--accent-gold)', fontWeight: '500' }}>
                  Hi! {user.fullName || user.username || 'User'}
                </span>
                <button 
                  onClick={handleLogout} 
                  className="nav-link" 
                  style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', fontFamily: 'inherit', marginLeft: 0 }}
                >
                  Logout
                </button>
              </>
            )}
          </div>


          <button 
            onClick={toggleTheme}
            style={{ 
              background: 'transparent', 
              border: 'none', 
              cursor: 'pointer', 
              color: 'var(--text-primary)',
              display: 'flex',
              alignItems: 'center',
              padding: '0.5rem'
            }}
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>


          <button 
            className="mobile-nav-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-primary)',
              cursor: 'pointer',
              zIndex: 1001,
              display: 'none' // Handled by CSS
            }}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>


        <div className={`mobile-nav ${isMobileMenuOpen ? 'active' : ''}`}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
            <Link to="/" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
            <Link to="/about" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
            <Link to="/contact" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
            {user && (
              <Link to="/dashboard" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Dashboard</Link>
            )}
            
            {!user ? (
              <>
                <Link to="/login" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Login</Link>
                <Link to="/register" className="nav-link" onClick={() => setIsMobileMenuOpen(false)} style={{ 
                  padding: '0.8rem 2rem', 
                  background: 'rgba(212, 175, 55, 0.1)', 
                  borderRadius: '50px', 
                  color: 'var(--text-primary)',
                  border: '1px solid rgba(212, 175, 55, 0.3)'
                }}>
                  Register
                </Link>
              </>
            ) : (
              <>
                <span style={{ color: 'var(--accent-gold)', fontWeight: '500', fontSize: '1.2rem' }}>
                  Hi! {user.fullName || user.username || 'User'}
                </span>
                <button 
                  onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }}
                  className="nav-link" 
                  style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem', fontFamily: 'inherit' }}
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

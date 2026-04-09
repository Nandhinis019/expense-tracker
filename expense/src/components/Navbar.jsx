import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { FiLogOut, FiUser } from 'react-icons/fi';

const Navbar = () => {
  const [user, setUser] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const userEmail = localStorage.getItem('userEmail');
    if (userEmail) {
      setUser(userEmail);
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('userEmail');
    setUser(null);
    navigate('/');
  };

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 999,
      transition: 'all 0.3s ease',
      background: isScrolled
        ? 'rgba(10, 10, 30, 0.95)'
        : 'rgba(10, 10, 30, 0.75)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      borderBottom: isScrolled
        ? '1px solid rgba(139,92,246,0.25)'
        : '1px solid rgba(255,255,255,0.08)',
      boxShadow: isScrolled ? '0 4px 24px rgba(0,0,0,0.35)' : 'none',
      fontFamily: "'Inter', sans-serif",
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 64 }}>
          {/* Brand */}
          <Link
            to="/"
            style={{
              fontSize: '1.25rem', fontWeight: 800, textDecoration: 'none',
              background: 'linear-gradient(135deg,#a78bfa,#60a5fa)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              fontFamily: "'Outfit', sans-serif",
              letterSpacing: '-0.01em',
            }}
          >
            💰 Expense Tracker
          </Link>

          {/* Nav Items */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  style={{
                    padding: '8px 16px', borderRadius: 8, fontWeight: 500,
                    color: 'rgba(255,255,255,0.85)', textDecoration: 'none',
                    transition: 'all 0.2s', fontSize: '0.9rem',
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.1)',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(167,139,250,0.15)'; e.currentTarget.style.color = '#a78bfa'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.color = 'rgba(255,255,255,0.85)'; }}
                >
                  Dashboard
                </Link>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  padding: '6px 12px', borderRadius: 8,
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}>
                  <FiUser style={{ color: '#a78bfa', fontSize: '0.9rem' }} />
                  <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'rgba(255,255,255,0.8)' }}>
                    {user.split('@')[0]}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 6,
                    padding: '8px 16px', borderRadius: 8, fontWeight: 600,
                    background: 'linear-gradient(135deg,#ef4444,#ec4899)',
                    color: 'white', border: 'none', cursor: 'pointer',
                    fontSize: '0.9rem', transition: 'all 0.2s',
                    boxShadow: '0 2px 10px rgba(239,68,68,0.3)',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(239,68,68,0.45)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 10px rgba(239,68,68,0.3)'; }}
                >
                  <FiLogOut />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/Login"
                  style={{
                    padding: '8px 16px', borderRadius: 8, fontWeight: 600,
                    color: 'rgba(255,255,255,0.9)', textDecoration: 'none',
                    transition: 'all 0.2s', fontSize: '0.9rem',
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.15)',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(167,139,250,0.2)'; e.currentTarget.style.color = '#c4b5fd'; e.currentTarget.style.borderColor = 'rgba(167,139,250,0.4)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.color = 'rgba(255,255,255,0.9)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; }}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  style={{
                    padding: '8px 16px', borderRadius: 8, fontWeight: 600,
                    background: 'linear-gradient(135deg,#059669,#0d9488)',
                    color: 'white', textDecoration: 'none',
                    transition: 'all 0.2s', fontSize: '0.9rem',
                    boxShadow: '0 2px 10px rgba(5,150,105,0.35)',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(5,150,105,0.5)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 10px rgba(5,150,105,0.35)'; }}
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
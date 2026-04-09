import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import FloatingIcons from '../components/FloatingIcons';
import ReceiptFallOverlay from '../components/ReceiptFallOverlay';

const Register = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showReceiptAnim, setShowReceiptAnim] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('https://expensetracker-backend-na5h.onrender.com/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setLoading(false);
        // Show receipt-fall animation on success
        setShowReceiptAnim(true);
      } else {
        setMessage(data.message || 'Registration failed');
        setLoading(false);
      }
    } catch {
      setMessage('Network error. Please try again.');
      setLoading(false);
    }
  };

  const handleAnimComplete = () => {
    navigate('/Login');
  };

  return (
    <>
      {showReceiptAnim && <ReceiptFallOverlay onComplete={handleAnimComplete} />}

      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(-45deg, #0f2027, #203a43, #0a1628, #0d2137, #091a14, #0f3020)',
        backgroundSize: '400% 400%',
        animation: 'gradientShift 20s ease infinite',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '48px 16px',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: "'Inter', sans-serif",
      }}>
        {/* Floating background icons */}
        <FloatingIcons />

        {/* Ambient glow orbs */}
        <div style={{
          position: 'absolute', top: '-8%', left: '-8%',
          width: 360, height: 360,
          background: 'radial-gradient(circle, rgba(16,185,129,0.22) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: '-10%', right: '-8%',
          width: 400, height: 400,
          background: 'radial-gradient(circle, rgba(6,182,212,0.18) 0%, transparent 70%)',
          borderRadius: '50%', pointerEvents: 'none',
        }} />

        {/* Card */}
        <div className="animate-fadeIn" style={{
          width: '100%', maxWidth: 440, position: 'relative', zIndex: 1,
        }}>
          <div style={{
            background: 'rgba(255,255,255,0.06)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: 24,
            padding: '44px 40px',
            boxShadow: '0 30px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)',
          }}>

            {/* Logo / Icon area */}
            <div style={{ textAlign: 'center', marginBottom: 32 }}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                width: 64, height: 64, borderRadius: 18,
                background: 'linear-gradient(135deg, #059669, #0d9488)',
                boxShadow: '0 8px 24px rgba(5,150,105,0.45)',
                fontSize: '1.8rem', marginBottom: 16,
              }}>
                📊
              </div>
              <h2 style={{
                fontSize: '1.9rem', fontWeight: 800, margin: 0,
                background: 'linear-gradient(135deg,#34d399,#22d3ee)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                fontFamily: "'Outfit', sans-serif",
              }}>
                Create Account
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.45)', margin: '6px 0 0', fontSize: '0.9rem' }}>
                Start tracking your expenses today
              </p>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {/* Email */}
              <div>
                <label style={{
                  display: 'block', fontSize: '0.82rem', fontWeight: 600,
                  color: 'rgba(255,255,255,0.6)', marginBottom: 8, letterSpacing: '0.04em',
                }}>
                  EMAIL ADDRESS
                </label>
                <div style={{ position: 'relative' }}>
                  <div style={{
                    position: 'absolute', top: '50%', left: 14, transform: 'translateY(-50%)',
                    color: 'rgba(52,211,153,0.7)', fontSize: '1rem', pointerEvents: 'none',
                  }}>
                    <FiMail />
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    style={{
                      width: '100%', padding: '13px 14px 13px 42px',
                      borderRadius: 12, fontSize: '0.9rem',
                      boxSizing: 'border-box',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.15)',
                      color: 'white',
                      outline: 'none',
                      transition: 'all 0.25s ease',
                      fontFamily: "'Inter', sans-serif",
                    }}
                    onFocus={e => { e.target.style.borderColor = 'rgba(52,211,153,0.8)'; e.target.style.boxShadow = '0 0 0 3px rgba(16,185,129,0.25), 0 0 20px rgba(16,185,129,0.2)'; e.target.style.background = 'rgba(255,255,255,0.09)'; }}
                    onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.15)'; e.target.style.boxShadow = 'none'; e.target.style.background = 'rgba(255,255,255,0.06)'; }}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label style={{
                  display: 'block', fontSize: '0.82rem', fontWeight: 600,
                  color: 'rgba(255,255,255,0.6)', marginBottom: 8, letterSpacing: '0.04em',
                }}>
                  PASSWORD
                </label>
                <div style={{ position: 'relative' }}>
                  <div style={{
                    position: 'absolute', top: '50%', left: 14, transform: 'translateY(-50%)',
                    color: 'rgba(52,211,153,0.7)', fontSize: '1rem', pointerEvents: 'none',
                  }}>
                    <FiLock />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    style={{
                      width: '100%', padding: '13px 42px 13px 42px',
                      borderRadius: 12, fontSize: '0.9rem',
                      boxSizing: 'border-box',
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.15)',
                      color: 'white',
                      outline: 'none',
                      transition: 'all 0.25s ease',
                      fontFamily: "'Inter', sans-serif",
                    }}
                    onFocus={e => { e.target.style.borderColor = 'rgba(52,211,153,0.8)'; e.target.style.boxShadow = '0 0 0 3px rgba(16,185,129,0.25), 0 0 20px rgba(16,185,129,0.2)'; e.target.style.background = 'rgba(255,255,255,0.09)'; }}
                    onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.15)'; e.target.style.boxShadow = 'none'; e.target.style.background = 'rgba(255,255,255,0.06)'; }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute', top: '50%', right: 14, transform: 'translateY(-50%)',
                      background: 'none', border: 'none', cursor: 'pointer',
                      color: 'rgba(255,255,255,0.4)', fontSize: '1rem', padding: 0,
                    }}
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
                <p style={{ margin: '6px 0 0', fontSize: '0.75rem', color: 'rgba(255,255,255,0.28)' }}>
                  Minimum 6 characters
                </p>
              </div>

              {/* Error / Message */}
              {message && (
                <div style={{
                  background: message.includes('successful')
                    ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)',
                  border: `1px solid ${message.includes('successful') ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)'}`,
                  borderRadius: 10, padding: '10px 14px',
                  color: message.includes('successful') ? '#34d399' : '#f87171',
                  fontSize: '0.85rem',
                  animation: 'fadeIn 0.3s ease-out',
                }}>
                  {message.includes('successful') ? '✅' : '⚠️'} {message}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                style={{
                  marginTop: 4,
                  width: '100%',
                  padding: '13px 24px',
                  background: loading ? 'rgba(5,150,105,0.5)' : 'linear-gradient(135deg,#059669,#0d9488)',
                  color: 'white',
                  fontWeight: 700,
                  fontSize: '1rem',
                  letterSpacing: '0.03em',
                  border: 'none',
                  borderRadius: 12,
                  cursor: loading ? 'not-allowed' : 'pointer',
                  transition: 'all 0.25s ease',
                  boxShadow: loading ? 'none' : '0 4px 20px rgba(5,150,105,0.45)',
                  fontFamily: "'Outfit', sans-serif",
                }}
                onMouseEnter={e => { if (!loading) { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(5,150,105,0.65)'; } }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(5,150,105,0.45)'; }}
              >
                {loading ? (
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                    <span style={{
                      width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)',
                      borderTopColor: 'white', borderRadius: '50%',
                      display: 'inline-block', animation: 'spin 0.8s linear infinite',
                    }} />
                    Creating Account…
                  </span>
                ) : '🚀 Create Account'}
              </button>
            </form>

            {/* Footer link */}
            <div style={{ marginTop: 24, textAlign: 'center' }}>
              <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.85rem' }}>
                Already have an account?{' '}
                <Link
                  to="/Login"
                  style={{
                    color: '#34d399', fontWeight: 600, textDecoration: 'none',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={e => (e.target.style.color = '#22d3ee')}
                  onMouseLeave={e => (e.target.style.color = '#34d399')}
                >
                  Sign in instead →
                </Link>
              </p>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes gradientShift {
            0%   { background-position: 0% 50%; }
            50%  { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(16px); }
            to   { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </div>
    </>
  );
};

export default Register;
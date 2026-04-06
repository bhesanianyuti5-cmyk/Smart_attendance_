import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { GraduationCap, Loader2, ArrowRight, CheckCircle, Shield, Zap, Clock } from 'lucide-react';

export const Login = () => {
  const { login } = useAuth();
  const [name, setName] = useState('Dr. Sarah Mitchell');
  const [empId, setEmpId] = useState('FAC2024001');
  const [isLoading, setIsLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (!name.trim() || !empId.trim() || isLoading) return;
    setIsLoading(true);
    setTimeout(() => {
      setDone(true);
      setTimeout(() => login(name.trim(), empId.trim()), 700);
    }, 1200);
  };

  return (
    <div className="min-h-screen hero-bg flex items-center justify-center" style={{ padding: '2rem' }}>
      {/* Decorative blobs */}
      <div style={{ position: 'fixed', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 0 }}>
        <div style={{ position: 'absolute', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,.18) 0%, transparent 70%)', top: '-12%', left: '-8%', animation: 'float 6s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', width: 420, height: 420, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,.14) 0%, transparent 70%)', bottom: '-8%', right: '-6%', animation: 'float 8s ease-in-out infinite', animationDelay: '2s' }} />
        <div style={{ position: 'absolute', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(16,185,129,.10) 0%, transparent 70%)', top: '40%', right: '25%', animation: 'float 7s ease-in-out infinite', animationDelay: '1s' }} />
      </div>

      <div className="login-grid" style={{ width: '100%', maxWidth: 1060, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center', position: 'relative', zIndex: 1 }}>

        {/* ─── LEFT: Branding ─── */}
        <div className="animate-fade-up">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '.75rem', marginBottom: '2rem' }}>
            <div style={{ width: 56, height: 56, borderRadius: 16, background: 'linear-gradient(135deg,#2563eb,#4f46e5)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 28px rgba(37,99,235,.4)' }}>
              <GraduationCap size={30} color="#fff" />
            </div>
            <span style={{ fontSize: '1.375rem', fontWeight: 800, color: '#1e40af', letterSpacing: '-.02em' }}>SmartAttend</span>
          </div>

          <h1 style={{ fontSize: '3.25rem', fontWeight: 900, lineHeight: 1.08, letterSpacing: '-.03em', color: '#0f172a', marginBottom: '1.25rem' }}>
            Smart Attendance<br />
            <span style={{ background: 'linear-gradient(135deg,#2563eb,#7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Management</span>
          </h1>
          <p style={{ fontSize: '1.0625rem', color: '#475569', lineHeight: 1.75, maxWidth: 420, marginBottom: '2.5rem' }}>
            QR-powered attendance tracking for modern classrooms. Generate, scan, and record — all in one seamless workflow.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '.85rem' }}>
            {[
              { icon: <Zap size={18} />, text: 'Instant QR Code Generation', color: '#f59e0b' },
              { icon: <Shield size={18} />, text: 'Secure Time-bound Sessions', color: '#6366f1' },
              { icon: <Clock size={18} />, text: 'Real-time Attendance Tracking', color: '#10b981' },
            ].map((f, i) => (
              <div key={i} className="animate-fade-up" style={{ display: 'flex', alignItems: 'center', gap: '.75rem', animationDelay: `${(i + 1) * 100}ms` }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, background: f.color + '18', display: 'flex', alignItems: 'center', justifyContent: 'center', color: f.color }}>{f.icon}</div>
                <span style={{ fontWeight: 600, color: '#334155', fontSize: '.9375rem' }}>{f.text}</span>
                <CheckCircle size={15} style={{ color: f.color, marginLeft: 'auto', opacity: .7 }} />
              </div>
            ))}
          </div>

          <div style={{ marginTop: '2.5rem', display: 'flex', gap: '.75rem', flexWrap: 'wrap' }}>
            {['500+ Institutions', '2M+ Students', '99.9% Uptime'].map((b, i) => (
              <div key={i} style={{ padding: '.4rem 1rem', background: 'rgba(255,255,255,.65)', backdropFilter: 'blur(8px)', borderRadius: 8, border: '1px solid rgba(255,255,255,.7)', fontSize: '.8rem', fontWeight: 600, color: '#475569' }}>{b}</div>
            ))}
          </div>
        </div>

        {/* ─── RIGHT: Login Card ─── */}
        <div className="card-glass card-elevated animate-scale-in" style={{ padding: '2.75rem', borderRadius: 28 }}>
          {done ? (
            <div className="animate-scale-in" style={{ textAlign: 'center', padding: '3rem 0' }}>
              <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg,#10b981,#059669)', margin: '0 auto 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 28px rgba(16,185,129,.45)', animation: 'pulse2 2s ease infinite' }}>
                <CheckCircle size={40} color="#fff" />
              </div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '.5rem', color: '#0f172a' }}>Welcome, {name.split(' ')[0]}!</h2>
              <p style={{ color: '#64748b' }}>Redirecting to your dashboard…</p>
            </div>
          ) : (
            <>
              <div style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', marginBottom: '.4rem' }}>Faculty Login</h2>
                <p style={{ color: '#64748b', fontSize: '.9rem' }}>Enter your credentials to start taking attendance</p>
              </div>

              <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <label className="input-label">Full Name</label>
                  <input className="input" type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Dr. Sarah Mitchell" required />
                </div>
                <div>
                  <label className="input-label">Employee ID</label>
                  <input className="input" type="text" value={empId} onChange={e => setEmpId(e.target.value)} placeholder="FAC2024001" required />
                </div>

                <button type="submit" disabled={!name.trim() || !empId.trim() || isLoading} className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: '.5rem' }}>
                  {isLoading ? (
                    <><Loader2 size={20} style={{ animation: 'spinSlow 1s linear infinite' }} /> Authenticating…</>
                  ) : (
                    <>Sign In <ArrowRight size={18} /></>
                  )}
                </button>
              </form>

              <p style={{ textAlign: 'center', fontSize: '.8rem', color: '#94a3b8', marginTop: '1.75rem' }}>
                🔐 Secure Faculty Portal · Pre-filled for demo
              </p>
            </>
          )}
        </div>
      </div>

      {/* Removed old inline script style hack */}
    </div>
  );
};

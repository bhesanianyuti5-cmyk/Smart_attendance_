import React from 'react';
import { Outlet, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GraduationCap, LogOut, BookOpen, QrCode, Bell } from 'lucide-react';

export const Layout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (!user) return <Navigate to="/" replace />;

  const initials = user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

  const navItems = [
    { label: 'Select Subject', icon: <BookOpen size={17} />, path: '/subjects' },
    { label: 'Session', icon: <QrCode size={17} />, path: '/session' },
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#f8fafc' }}>
      <header className="app-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem' }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: 'linear-gradient(135deg,#2563eb,#4f46e5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <GraduationCap size={20} color="#fff" />
          </div>
          <span style={{ fontWeight: 800, fontSize: '1.125rem', color: '#1e40af', letterSpacing: '-.02em' }}>SmartAttend</span>
        </div>

        {/* Nav */}
        <nav className="nav-links" style={{ display: 'flex', gap: '.4rem', overflowX: 'auto' }}>
          {navItems.map(item => {
            const active = location.pathname === item.path;
            return (
              <button key={item.path} onClick={() => navigate(item.path)} style={{
                display: 'flex', alignItems: 'center', gap: '.4rem', padding: '.5rem 1rem', borderRadius: 10, border: 'none', cursor: 'pointer',
                background: active ? 'linear-gradient(135deg,rgba(37,99,235,.1),rgba(79,70,229,.07))' : 'transparent',
                color: active ? '#2563eb' : '#64748b', fontWeight: active ? 700 : 500, fontSize: '.875rem', fontFamily: 'inherit', transition: 'all .2s',
              }}>{item.icon}{item.label}</button>
            );
          })}
        </nav>

        {/* User */}
        <div className="header-actions" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button style={{ width: 36, height: 36, borderRadius: 10, background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer', color: '#64748b' }}><Bell size={17} /></button>
          <div style={{ display: 'flex', alignItems: 'center', gap: '.6rem', padding: '.4rem .7rem', background: '#f8fafc', borderRadius: 12, border: '1px solid #e2e8f0' }}>
            <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg,#2563eb,#4f46e5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '.8rem', color: '#fff', flexShrink: 0 }}>{initials}</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '.8125rem', color: '#0f172a', lineHeight: 1.2 }}>{user.name}</div>
              <div style={{ fontSize: '.7rem', color: '#94a3b8' }}>ID: {user.empId}</div>
            </div>
            <span style={{ padding: '.2rem .55rem', borderRadius: 9999, background: '#dbeafe', color: '#1e40af', fontWeight: 700, fontSize: '.625rem', letterSpacing: '.04em', textTransform: 'uppercase' }}>Faculty</span>
          </div>
          <button onClick={() => { logout(); navigate('/'); }} style={{ display: 'flex', alignItems: 'center', gap: '.4rem', padding: '.5rem .9rem', borderRadius: 10, border: '1.5px solid #e2e8f0', background: '#fff', cursor: 'pointer', fontWeight: 600, fontSize: '.8125rem', color: '#64748b', fontFamily: 'inherit', transition: 'all .15s' }}
            onMouseEnter={e => { e.currentTarget.style.color = '#ef4444'; e.currentTarget.style.borderColor = '#fecaca'; }}
            onMouseLeave={e => { e.currentTarget.style.color = '#64748b'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
          ><LogOut size={15} /> Logout</button>
        </div>
      </header>

      <main style={{ flex: 1, padding: '2rem', maxWidth: 1200, width: '100%', margin: '0 auto', animation: 'fadeUp .4s cubic-bezier(.22,.61,.36,1) both' }}>
        <Outlet />
      </main>
    </div>
  );
};

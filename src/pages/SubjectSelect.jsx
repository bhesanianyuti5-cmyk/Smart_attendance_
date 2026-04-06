import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useAttendance } from '../context/AttendanceContext';
import { format } from 'date-fns';
import { PlayCircle, ChevronRight, BookOpen, GraduationCap } from 'lucide-react';

const SUBJECTS = [
  { code: 'CS101',   name: 'Introduction to Programming',       icon: '💻', color: '#6366f1', bg: '#ede9fe' },
  { code: 'CS202',   name: 'Data Structures & Algorithms',       icon: '🌳', color: '#2563eb', bg: '#dbeafe' },
  { code: 'CS303',   name: 'Database Management Systems',        icon: '🗄️', color: '#0891b2', bg: '#cffafe' },
  { code: 'ENG101',  name: 'Technical Communication',            icon: '📝', color: '#7c3aed', bg: '#f3e8ff' },
  { code: 'MATH201', name: 'Discrete Mathematics',               icon: '∑',  color: '#d97706', bg: '#fef3c7' },
  { code: 'PHY101',  name: 'Applied Physics',                    icon: '⚛️', color: '#059669', bg: '#d1fae5' },
];

export const SubjectSelect = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { resetSession } = useAttendance();

  const startSession = (subj) => {
    resetSession();
    navigate(`/session?code=${subj.code}&name=${encodeURIComponent(subj.name)}&color=${encodeURIComponent(subj.color)}&icon=${encodeURIComponent(subj.icon)}`);
  };

  return (
    <div style={{ animation: 'fadeUp .4s ease both', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Banner */}
      <div className="banner-wrap" style={{ borderRadius: 24, background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 50%, #4f46e5 100%)', padding: '2.25rem 2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 12px 40px rgba(37,99,235,.3)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'rgba(255,255,255,.06)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -30, right: 140, width: 130, height: 130, borderRadius: '50%', background: 'rgba(255,255,255,.04)', pointerEvents: 'none' }} />
        <div>
          <p style={{ color: 'rgba(255,255,255,.65)', fontSize: '.8125rem', fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: '.4rem' }}>
            {format(new Date(), 'EEEE, MMMM d, yyyy')}
          </p>
          <h1 style={{ color: '#fff', fontSize: '1.75rem', fontWeight: 800, letterSpacing: '-.02em', marginBottom: '.4rem' }}>
            Welcome, {user.name}! 👋
          </h1>
          <p style={{ color: 'rgba(255,255,255,.7)', fontSize: '.9375rem' }}>
            Select a subject to begin taking attendance for your lecture.
          </p>
        </div>
        <div className="banner-icon" style={{ padding: '1.25rem', background: 'rgba(255,255,255,.12)', borderRadius: 18, backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,.12)' }}>
          <GraduationCap size={44} color="white" />
        </div>
      </div>

      {/* Section title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem' }}>
        <div style={{ width: 40, height: 40, borderRadius: 12, background: '#dbeafe', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <BookOpen size={20} color="#2563eb" />
        </div>
        <div>
          <h2 style={{ fontWeight: 800, fontSize: '1.125rem', color: '#0f172a' }}>Your Subjects</h2>
          <p style={{ color: '#64748b', fontSize: '.8125rem' }}>Tap a subject card to start the attendance session</p>
        </div>
      </div>

      {/* Subject Grid */}
      <div className="subjects-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem' }}>
        {SUBJECTS.map((subj, i) => (
          <button
            key={subj.code}
            onClick={() => startSession(subj)}
            className="animate-fade-up"
            style={{
              animationDelay: `${i * 60}ms`,
              padding: '1.5rem',
              borderRadius: 20,
              border: '2px solid #e2e8f0',
              background: '#fff',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all .25s cubic-bezier(.22,.61,.36,1)',
              fontFamily: 'inherit',
              display: 'flex',
              flexDirection: 'column',
              gap: '.5rem',
              position: 'relative',
              overflow: 'hidden',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = subj.color;
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = `0 12px 32px ${subj.color}25`;
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = '#e2e8f0';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            {/* Decorative circle */}
            <div style={{ position: 'absolute', top: -20, right: -20, width: 80, height: 80, borderRadius: '50%', background: subj.bg, opacity: .5, pointerEvents: 'none' }} />
            
            <div style={{ fontSize: '2rem', marginBottom: '.25rem' }}>{subj.icon}</div>
            <div style={{ fontWeight: 800, fontSize: '1rem', color: subj.color, letterSpacing: '-.01em' }}>{subj.code}</div>
            <div style={{ fontSize: '.875rem', color: '#475569', lineHeight: 1.4 }}>{subj.name}</div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '.4rem', marginTop: '.75rem', color: subj.color, fontWeight: 600, fontSize: '.8125rem' }}>
              <PlayCircle size={16} /> Start Session <ChevronRight size={15} style={{ marginLeft: 'auto' }} />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import QRCodePackage from 'react-qr-code';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { useAttendance } from '../context/AttendanceContext';
import { ArrowLeft, Timer, RefreshCw, Users, Camera, Upload, CheckCircle, Wifi, ShieldAlert, Hash, Clock as ClockIcon } from 'lucide-react';

export const AttendanceSession = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const code  = searchParams.get('code') || 'CS101';
  const color = searchParams.get('color') ? decodeURIComponent(searchParams.get('color')) : '#2563eb';
  const icon  = searchParams.get('icon') ? decodeURIComponent(searchParams.get('icon')) : '📚';

  const { presentStudents, markNextStudent, scannedCount, totalStudents, resetSession } = useAttendance();

  // Use the underlying render function to bypass React 19 forwardRef object validation issues
  const QRComp = typeof QRCodePackage === 'function' ? QRCodePackage : (
    QRCodePackage?.render || QRCodePackage?.default?.render || QRCodePackage?.QRCode?.render || 
    (() => <div style={{width:120, height:120, background:'#cbd5e1', borderRadius:8}} />)
  );

  // QR timer
  const [timeLeft, setTimeLeft] = useState(60);
  const [expired, setExpired] = useState(false);
  const [sessionId] = useState(() => `sess_${Math.random().toString(36).substr(2, 8)}_${Date.now()}`);

  // Scanner tab
  const [activeTab, setActiveTab] = useState('scanner'); // 'scanner' | 'upload'
  const [scanFeedback, setScanFeedback] = useState(null); // { type: 'success'|'error', msg, student? }
  const fileInputRef = useRef(null);
  const scannerRef = useRef(null);
  const scannerActive = useRef(false);

  // Timer countdown
  useEffect(() => {
    if (timeLeft <= 0) { setExpired(true); return; }
    const t = setInterval(() => setTimeLeft(p => p - 1), 1000);
    return () => clearInterval(t);
  }, [timeLeft]);

  // QR data
  const qrValue = JSON.stringify({ class: code, sessionId, ts: Date.now() });

  // Renew QR
  const renewQR = () => {
    setTimeLeft(60);
    setExpired(false);
  };

  // Handle a scan event (camera or upload) — adds next dummy student
  const handleScanResult = () => {
    const result = markNextStudent(code);
    if (result.success) {
      setScanFeedback({ type: 'success', msg: `${result.student.name} marked present!`, student: result.student });
    } else {
      setScanFeedback({ type: 'error', msg: result.error });
    }
    // Clear feedback after 3s
    setTimeout(() => setScanFeedback(null), 3000);
  };

  // Initialize camera scanner
  useEffect(() => {
    if (activeTab !== 'scanner') return;
    if (scannerActive.current) return;

    // Small delay so DOM is ready
    const timer = setTimeout(() => {
      const el = document.getElementById('qr-reader');
      if (!el) return;

      scannerActive.current = true;
      const scanner = new Html5QrcodeScanner(
        'qr-reader',
        { fps: 10, qrbox: { width: 220, height: 220 }, aspectRatio: 1.0 },
        false
      );
      scanner.render(
        (text) => { 
          handleScanResult(); 
        },
        () => {} // ignore frame errors
      );
      scannerRef.current = scanner;
    }, 300);

    return () => {
      clearTimeout(timer);
      if (scannerRef.current) {
        scannerRef.current.clear().catch(() => {});
        scannerActive.current = false;
        scannerRef.current = null;
      }
    };
  // eslint-disable-next-line
  }, [activeTab]);

  // Handle image upload
  const handleUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    // Simulate scanning delay
    setScanFeedback({ type: 'loading', msg: 'Processing QR from image…' });
    setTimeout(() => {
      handleScanResult();
    }, 1200);
    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Timer ring SVG
  const circumference = 2 * Math.PI * 46;
  const progress = timeLeft / 60;
  const dashOffset = circumference * (1 - progress);
  const timerColor = timeLeft <= 10 ? '#ef4444' : timeLeft <= 20 ? '#f59e0b' : color;

  return (
    <div style={{ animation: 'fadeUp .4s ease both', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

      {/* ── Top bar ── */}
      <div className="top-bar-mobile" style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        <button onClick={() => navigate('/subjects')} className="btn btn-outline btn-sm" style={{ gap: '.4rem' }}>
          <ArrowLeft size={15} /> Back
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '.6rem', flex: 1 }}>
          <span style={{ fontSize: '1.5rem' }}>{icon}</span>
          <div>
            <h1 style={{ fontWeight: 800, fontSize: '1.25rem', color: '#0f172a', letterSpacing: '-.02em' }}>{code} — {name}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '.35rem', color: '#10b981', fontSize: '.8125rem', fontWeight: 600 }}>
              <Wifi size={13} /> Live Session
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem', padding: '.5rem 1rem', background: '#f0fdf4', borderRadius: 10, border: '1px solid #bbf7d0' }}>
          <span className="live-dot" />
          <span style={{ fontWeight: 700, fontSize: '.9375rem', color: '#065f46' }}>{scannedCount}</span>
          <span style={{ color: '#64748b', fontSize: '.8125rem' }}>/ {totalStudents} Present</span>
        </div>
      </div>

      {/* ── Main 3-column grid ── */}
      <div className="session-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 320px) minmax(320px, 1fr) minmax(280px, 320px)', gap: '1.5rem', alignItems: 'start' }}>

        {/* ─── COL 1: QR Code ─── */}
        <div className="card" style={{ padding: '1.75rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: -25, right: -25, width: 100, height: 100, borderRadius: '50%', background: `${color}10`, pointerEvents: 'none' }} />

          <h3 style={{ fontWeight: 700, fontSize: '.9375rem', color: '#0f172a', marginBottom: '.25rem' }}>Attendance QR Code</h3>
          <p style={{ color: '#94a3b8', fontSize: '.75rem', marginBottom: '1.25rem' }}>Students scan this to mark present</p>

          {/* QR with ring */}
          <div style={{ position: 'relative', display: 'inline-block', marginBottom: '1.25rem' }}>
            {/* timer ring */}
            <svg width="160" height="160" style={{ position: 'absolute', top: -8, left: -8, transform: 'rotate(-90deg)', pointerEvents: 'none', zIndex: 2 }}>
              <circle cx="80" cy="80" r="74" fill="none" stroke="#f1f5f9" strokeWidth="4" />
              <circle cx="80" cy="80" r="74" fill="none" stroke={timerColor} strokeWidth="4" strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 74} strokeDashoffset={(2 * Math.PI * 74) * (1 - progress)}
                style={{ transition: 'stroke-dashoffset .9s linear, stroke .3s' }} />
            </svg>
            <div style={{
              width: 144, height: 144, padding: 12, background: '#fff', borderRadius: 16,
              border: '2px solid #f1f5f9', boxShadow: expired ? '0 0 0 3px #fee2e2' : `0 0 0 3px ${color}15`,
              filter: expired ? 'blur(4px) grayscale(.8)' : 'none', opacity: expired ? .35 : 1,
              transition: 'all .4s', position: 'relative', zIndex: 1,
            }}>
              <QRComp value={qrValue} size={120} level="H" />
            </div>
            {expired && (
              <div className="animate-scale-in" style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}>
                <ShieldAlert size={26} color="#ef4444" />
                <span style={{ fontWeight: 700, fontSize: '.7rem', color: '#ef4444', marginTop: '.25rem' }}>Expired</span>
              </div>
            )}
          </div>

          {/* Timer */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '.6rem', padding: '.75rem', background: '#f8fafc', borderRadius: 12, marginBottom: '1rem' }}>
            <Timer size={18} color={timerColor} style={{ animation: timeLeft <= 10 && !expired ? 'pulse2 .8s ease infinite' : 'none' }} />
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '.65rem', fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: '#94a3b8' }}>Expires in</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 900, color: timerColor, lineHeight: 1, fontVariantNumeric: 'tabular-nums', transition: 'color .3s' }}>
                00:{timeLeft.toString().padStart(2, '0')}
              </div>
            </div>
          </div>

          {expired ? (
            <button onClick={renewQR} className="btn btn-primary" style={{ width: '100%', gap: '.4rem' }}>
              <RefreshCw size={16} /> New Code
            </button>
          ) : (
            <p style={{ fontSize: '.75rem', color: '#94a3b8' }}>🔒 Auto-expires for security</p>
          )}
        </div>

        {/* ─── COL 2: Scanner / Upload ─── */}
        <div className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
          {/* Tab switcher */}
          <div style={{ display: 'flex', gap: '.5rem', marginBottom: '1.25rem', background: '#f1f5f9', borderRadius: 12, padding: '.3rem' }}>
            {[
              { key: 'scanner', label: 'Camera Scanner', icon: <Camera size={15} /> },
              { key: 'upload', label: 'Upload QR Image', icon: <Upload size={15} /> },
            ].map(tab => (
              <button key={tab.key} onClick={() => { setActiveTab(tab.key); if (scannerRef.current) { scannerRef.current.clear().catch(() => {}); scannerActive.current = false; scannerRef.current = null; } }}
                style={{
                  flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '.4rem',
                  padding: '.6rem .75rem', borderRadius: 10, border: 'none', cursor: 'pointer',
                  background: activeTab === tab.key ? '#fff' : 'transparent',
                  boxShadow: activeTab === tab.key ? '0 1px 4px rgba(0,0,0,.08)' : 'none',
                  color: activeTab === tab.key ? '#0f172a' : '#64748b',
                  fontWeight: activeTab === tab.key ? 700 : 500,
                  fontSize: '.8125rem', fontFamily: 'inherit', transition: 'all .2s',
                }}>
                {tab.icon}{tab.label}
              </button>
            ))}
          </div>

          {/* Scanner view */}
          {activeTab === 'scanner' && (
            <div style={{ flex: 1 }}>
              <div id="qr-reader" style={{ width: '100%', borderRadius: 14, overflow: 'hidden', minHeight: 280, backgroundColor: '#f8fafc' }} />
              <style>{`
                #qr-reader { border: none !important; font-family: Inter, sans-serif !important; }
                #qr-reader button { background: ${color} !important; color: white !important; border: none !important; padding: 8px 16px !important; border-radius: 8px !important; font-weight: 600 !important; cursor: pointer !important; margin: 8px 4px !important; font-family: Inter, sans-serif !important; }
                #qr-reader select { padding: 6px 10px !important; border-radius: 8px !important; border: 1.5px solid #e2e8f0 !important; margin: 6px 0 !important; font-family: Inter, sans-serif !important; width: 100% !important; }
                #qr-reader__dashboard_section_csr { padding: 10px !important; }
                #qr-reader__status_span { color: #64748b !important; font-family: Inter !important; }
                #qr-reader__camera_selection { min-width: 200px; }
              `}</style>
              <p style={{ fontSize: '.8125rem', color: '#94a3b8', textAlign: 'center', marginTop: '.75rem' }}>
                Scan any QR code → a student will be marked present
              </p>
            </div>
          )}

          {/* Upload view */}
          {activeTab === 'upload' && (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1.5rem', padding: '2rem 1rem' }}>
              <div
                onClick={() => fileInputRef.current?.click()}
                style={{
                  width: '100%', maxWidth: 320, aspectRatio: '1', borderRadius: 20,
                  border: '3px dashed #cbd5e1', background: '#f8fafc',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '.75rem',
                  cursor: 'pointer', transition: 'all .2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = color; e.currentTarget.style.background = `${color}08`; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#cbd5e1'; e.currentTarget.style.background = '#f8fafc'; }}
              >
                <div style={{ width: 64, height: 64, borderRadius: 16, background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Upload size={30} color={color} />
                </div>
                <div style={{ textAlign: 'center' }}>
                  <p style={{ fontWeight: 700, fontSize: '.9375rem', color: '#0f172a' }}>Drop QR image here</p>
                  <p style={{ fontSize: '.8125rem', color: '#94a3b8', marginTop: '.25rem' }}>or click to browse files</p>
                </div>
                <span style={{ fontSize: '.75rem', color: '#94a3b8' }}>Supports: PNG, JPG, JPEG</span>
              </div>
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleUpload} style={{ display: 'none' }} />
              <p style={{ fontSize: '.8125rem', color: '#94a3b8', textAlign: 'center' }}>
                Upload any QR image → a student will be marked present
              </p>
            </div>
          )}

          {/* Scan feedback toast */}
          {scanFeedback && (
            <div className="animate-scale-in" style={{
              marginTop: '1rem', padding: '1rem 1.25rem', borderRadius: 14,
              display: 'flex', alignItems: 'center', gap: '.75rem',
              background: scanFeedback.type === 'success' ? '#f0fdf4' : scanFeedback.type === 'error' ? '#fef2f2' : '#f8fafc',
              border: `1.5px solid ${scanFeedback.type === 'success' ? '#bbf7d0' : scanFeedback.type === 'error' ? '#fecaca' : '#e2e8f0'}`,
            }}>
              {scanFeedback.type === 'success' && <CheckCircle size={22} color="#10b981" />}
              {scanFeedback.type === 'error' && <ShieldAlert size={22} color="#ef4444" />}
              {scanFeedback.type === 'loading' && <div style={{ width: 22, height: 22, borderRadius: '50%', border: '3px solid #e2e8f0', borderTopColor: color, animation: 'spinSlow 1s linear infinite' }} />}
              <div>
                <div style={{ fontWeight: 700, fontSize: '.875rem', color: scanFeedback.type === 'success' ? '#065f46' : scanFeedback.type === 'error' ? '#991b1b' : '#334155' }}>
                  {scanFeedback.msg}
                </div>
                {scanFeedback.student && (
                  <div style={{ fontSize: '.75rem', color: '#64748b', marginTop: '.15rem' }}>
                    Roll: {scanFeedback.student.rollNo} · ID: {scanFeedback.student.id}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* ─── COL 3: Quick scan buttons (demo) ─── */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontWeight: 700, fontSize: '.9375rem', color: '#0f172a', marginBottom: '.25rem', display: 'flex', alignItems: 'center', gap: '.4rem' }}>
            ⚡ Quick Demo Scan
          </h3>
          <p style={{ color: '#94a3b8', fontSize: '.8125rem', marginBottom: '1rem' }}>
            Tap buttons below to simulate students scanning QR
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '.5rem' }}>
            {[1, 2, 3, 4, 5, 6].map(n => {
              const alreadyScanned = n <= scannedCount;
              return (
                <button key={n}
                  onClick={() => { if (!alreadyScanned) handleScanResult(); }}
                  disabled={alreadyScanned || expired}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '.75rem',
                    padding: '.75rem 1rem', borderRadius: 12,
                    border: `1.5px solid ${alreadyScanned ? '#bbf7d0' : '#e2e8f0'}`,
                    background: alreadyScanned ? '#f0fdf4' : '#fff',
                    cursor: alreadyScanned ? 'default' : 'pointer',
                    transition: 'all .2s', fontFamily: 'inherit', width: '100%', textAlign: 'left',
                    opacity: expired && !alreadyScanned ? .5 : 1,
                  }}
                >
                  <div style={{
                    width: 36, height: 36, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    background: alreadyScanned ? '#10b981' : '#f1f5f9',
                    color: alreadyScanned ? '#fff' : '#94a3b8',
                    fontWeight: 700, fontSize: '.8125rem',
                  }}>
                    {alreadyScanned ? <CheckCircle size={18} /> : `#${n}`}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '.8125rem', color: alreadyScanned ? '#065f46' : '#334155' }}>
                      {alreadyScanned ? 'Scanned ✓' : `Simulate Scan #${n}`}
                    </div>
                    <div style={{ fontSize: '.7rem', color: '#94a3b8' }}>
                      {alreadyScanned && presentStudents[presentStudents.length - n] ? presentStudents[presentStudents.length - n].name : 'Tap to mark next student'}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ─── Present Students List ─── */}
      <div className="card" style={{ padding: '1.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyItems: 'space-between', justifyContent: 'space-between', marginBottom: '1.25rem', paddingBottom: '1rem', borderBottom: '1px solid #f1f5f9' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem' }}>
            <Users size={22} color={color} />
            <div>
              <h2 style={{ fontWeight: 800, fontSize: '1.125rem', color: '#0f172a' }}>Present Students</h2>
              <p style={{ fontSize: '.8125rem', color: '#94a3b8' }}>{code} · Live attendance list</p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem' }}>
            <span className="live-dot" />
            <span style={{ fontWeight: 700, fontSize: '1rem', color: '#10b981' }}>{scannedCount}</span>
            <span style={{ color: '#94a3b8', fontSize: '.875rem' }}>/ {totalStudents}</span>
          </div>
        </div>

        {presentStudents.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 1rem', animation: 'fadeIn .4s ease' }}>
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem', animation: 'float 3s ease-in-out infinite' }}>
              <Users size={36} color="#93c5fd" />
            </div>
            <h3 style={{ fontWeight: 700, color: '#64748b', marginBottom: '.4rem' }}>No students scanned yet</h3>
            <p style={{ fontSize: '.875rem', color: '#94a3b8', maxWidth: 300, margin: '0 auto', lineHeight: 1.6 }}>
              Use the scanner, upload a QR image, or tap the demo buttons above to mark students present.
            </p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '.75rem' }}>
            {presentStudents.map((s, i) => {
              const initials = s.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
              return (
                <div key={s.id + '-' + i} className="student-row" style={{ animationDelay: `${Math.min(i * 50, 400)}ms` }}>
                  <span style={{ fontWeight: 700, color: '#cbd5e1', fontSize: '.875rem', minWidth: 28 }}>#{presentStudents.length - i}</span>
                  <div className="student-avatar" style={{ background: s.color, color: '#fff' }}>{initials}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: '.9375rem', color: '#0f172a' }}>{s.name}</div>
                    <div style={{ display: 'flex', gap: '.75rem', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '.75rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '.25rem' }}>
                        <Hash size={11} /> {s.rollNo}
                      </span>
                      <span style={{ fontSize: '.75rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '.25rem' }}>
                        <ClockIcon size={11} /> {s.time}
                      </span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '.25rem' }}>
                    <span className="badge badge-green" style={{ fontSize: '.65rem' }}>✓ Present</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '.25rem', fontSize: '.7rem', fontWeight: 600, color: '#10b981' }}>
                      <span className="live-dot" style={{ width: 5, height: 5 }} /> Verified
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

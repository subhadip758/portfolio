import { useState, useRef, useEffect } from 'react';
import { useScene } from '../../context/SceneContext';

const QUICK_PROMPTS = [
  {
    q: 'Why hire Subhadip?',
    a: 'Subhadip Pal is a 3rd-year B.Tech CSE (AI & ML) student at Brainware University with a 9.59/10 CGPA. He builds production-grade full-stack & AI/ML platforms—including Jaldrishti (geospatial flood digital twin), AgriSathi (AI agriculture assistant), and WBBus Go (Flutter live bus tracking)—and is an ICC Best Innovative Idea Awardee & Reliance Foundation Scholar.'
  },
  {
    q: 'Tell me about Jaldrishti',
    a: 'Jaldrishti (https://jaldrishti-2-0.vercel.app/) is an Urban Flood Digital Twin & Safe Mobility Platform combining React 19, TypeScript, MapLibre GL, FastAPI, PostgreSQL 16/PostGIS 3.4, EPA SWMM 5.2, PyTorch Geometric, and HydroGNN PINN, containerized with Docker & Nginx.'
  },
  {
    q: 'Tech Stack & AI/ML',
    a: 'Languages: Python, TypeScript, JavaScript, Java, C. Frontend: React, Tailwind CSS, Flutter, Vite. Backend: FastAPI, Flask, Node.js, Express.js. Databases: PostgreSQL/PostGIS, MongoDB, SQLite. AI/ML: TensorFlow, Scikit-learn, PyTorch Geometric, OpenCV. DevOps: Docker, Nginx, Git.'
  },
  {
    q: 'Leadership & Awards',
    a: 'Selected for Yuva Sangam Phase VII (West Bengal Delegation to Uttarakhand), IAENG Member, AICTE Innovation Ambassador, ICC Best Innovative Idea Award, Reliance Foundation Scholar (ongoing), 2x Governor\'s Silver Medalist in Essay Writing, and IEO International Rank 444.'
  }
];

const FEATURED_LINKS = [
  { name: 'Jaldrishti (Live)', desc: 'Urban Flood Digital Twin & Safe Mobility', url: 'https://jaldrishti-2-0.vercel.app/', tag: 'React 19 • FastAPI • PostGIS • PyTorch', category: 'AI/ML & Geospatial' },
  { name: 'AgriSathi (Live)', desc: 'AI-Driven Smart Agriculture Platform', url: 'https://agrisathi-frontend.vercel.app/', tag: 'MERN • Flask • TensorFlow • OpenCV', category: 'Full-Stack & AI' },
  { name: 'WBBus Go (Live)', desc: 'West Bengal Smart Bus & Live Tracking', url: 'https://west-bengal-smart-bus.web.app/', tag: 'Flutter • Live Transit', category: 'Mobile' },
  { name: 'SecureID (GitHub)', desc: 'Privacy-Preserving Identity Verification', url: 'https://github.com/subhadip758/SecureID', tag: 'TypeScript', category: 'Security' },
  { name: 'CityGPT (GitHub)', desc: 'AI Urban Intelligence Platform', url: 'https://github.com/subhadip758/CityGPT', tag: 'Python • AI', category: 'AI/ML & Geospatial' },
  { name: 'MindTrace (GitHub)', desc: 'AI & Machine Learning System', url: 'https://github.com/subhadip758/mindtrace', tag: 'Python', category: 'AI/ML & Geospatial' },
];

const SKILL_GROUPS = [
  { title: 'AI/ML & Vision', items: ['TensorFlow', 'PyTorch Geometric', 'Scikit-learn', 'OpenCV', 'HydroGNN PINN'] },
  { title: 'Full-Stack Web', items: ['React 19', 'TypeScript', 'FastAPI', 'Node.js', 'Express.js', 'Tailwind CSS'] },
  { title: 'Geospatial & Data', items: ['PostgreSQL 16', 'PostGIS 3.4', 'MapLibre GL', 'MongoDB', 'Pandas', 'NumPy'] },
  { title: 'Mobile & DevOps', items: ['Flutter', 'Docker', 'Docker Compose', 'Nginx', 'Git & GitHub'] },
];

const ROOMS = [
  { id: 'about', label: 'About', icon: '✈️', desc: 'Education, Leadership & Awards' },
  { id: 'gallery', label: 'Gallery', icon: '🖼️', desc: 'Deployed & GitHub Projects' },
  { id: 'studio', label: 'Studio', icon: '🖥️', desc: 'Interactive Project Monitors' },
  { id: 'contact', label: 'Contact', icon: '📬', desc: 'Gmail, LinkedIn, GitHub, ResearchGate' },
];

export default function RecruiterHUD() {
  const [isOpen, setIsOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState('ai');
  const [activeTab, setActiveTab] = useState('overview');
  const [copied, setCopied] = useState(false);
  const [tourActive, setTourActive] = useState(false);
  const [selectedSkillGroup, setSelectedSkillGroup] = useState(0);
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Hi! I\'m Subhadip\'s AI Portfolio Twin. Ask me anything about his projects, CGPA (9.59/10), tech stack, or achievements!' }
  ]);
  const [input, setInput] = useState('');
  const chatEndRef = useRef(null);
  const { teleportTo, currentRoom, isInRoom } = useScene();

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, activeTab]);

  // Keyboard shortcuts: 1-4 to teleport when in room, Ctrl+K / Cmd+K for Command Palette
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
        return;
      }
      if (e.key === 'Escape') {
        setCmdOpen(false);
        return;
      }
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === '1' && isInRoom) teleportTo('about');
      if (e.key === '2' && isInRoom) teleportTo('gallery');
      if (e.key === '3' && isInRoom) teleportTo('studio');
      if (e.key === '4' && isInRoom) teleportTo('contact');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isInRoom, teleportTo]);

  // Guided Tour auto-flight
  useEffect(() => {
    if (!tourActive || !isInRoom) return;
    const sequence = ['about', 'gallery', 'studio', 'contact'];
    let idx = Math.max(0, sequence.indexOf(currentRoom));
    const timer = setInterval(() => {
      idx = (idx + 1) % sequence.length;
      teleportTo(sequence[idx]);
    }, 6500);
    return () => clearInterval(timer);
  }, [tourActive, isInRoom, currentRoom, teleportTo]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('subhadippalx@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const answerQuestion = (query) => {
    const q = query.toLowerCase();
    if (q.includes('jaldrishti') || q.includes('flood')) return QUICK_PROMPTS[1].a;
    if (q.includes('agrisathi') || q.includes('agri') || q.includes('farm')) {
      return 'AgriSathi (https://agrisathi-frontend.vercel.app/) is an AI-driven smart agriculture assistance platform for small and peri-urban farmers, built with React 18, Node.js, Express, MongoDB, Flask, TensorFlow, Scikit-learn, OpenCV, and OpenAI/Anthropic APIs.';
    }
    if (q.includes('wbbus') || q.includes('bus') || q.includes('flutter')) {
      return 'WBBus Go (https://west-bengal-smart-bus.web.app/) is a Flutter-based public-transport application for smart bus information and live tracking in West Bengal.';
    }
    if (q.includes('cgpa') || q.includes('education') || q.includes('college') || q.includes('university')) {
      return 'Subhadip is a 3rd-year B.Tech CSE (AI & ML) student at Brainware University with a 9.59/10 CGPA (Semester GPAs: 9.67, 9.44, 9.72, 9.53). Previously: RKMV Purulia (91.20%, 2023) and Hetia High School (94.57%, 2021).';
    }
    if (q.includes('stack') || q.includes('skill') || q.includes('python') || q.includes('react') || q.includes('ai')) {
      return QUICK_PROMPTS[2].a;
    }
    if (q.includes('award') || q.includes('leader') || q.includes('yuva') || q.includes('scholar')) {
      return QUICK_PROMPTS[3].a;
    }
    if (q.includes('contact') || q.includes('email') || q.includes('hire') || q.includes('intern')) {
      return QUICK_PROMPTS[0].a + ' Reach him at subhadippalx@gmail.com or +91 8389914302.';
    }
    return 'Subhadip Pal (CGPA 9.59/10, B.Tech CSE AI & ML) builds full-stack & AI/ML systems like Jaldrishti, AgriSathi, and WBBus Go. You can explore his GitHub (github.com/subhadip758) or email him directly at subhadippalx@gmail.com!';
  };

  const handleSend = (textToSend) => {
    const query = (textToSend ?? input).trim();
    if (!query) return;
    const reply = answerQuestion(query);
    setMessages((prev) => [...prev, { role: 'user', text: query }, { role: 'ai', text: reply }]);
    if (!textToSend) setInput('');
  };

  return (
    <>
      {/* Top-Center Interactive Room Dock (visible when inside 3D rooms) */}
      {isInRoom && (
        <div
          style={{
            position: 'fixed',
            top: '16px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 9998,
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '6px 10px',
            borderRadius: '999px',
            background: 'rgba(15, 23, 42, 0.82)',
            backdropFilter: 'blur(14px)',
            border: '1px solid rgba(255,255,255,0.16)',
            boxShadow: '0 8px 28px rgba(0,0,0,0.35)',
            fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
          }}
        >
          {ROOMS.map((r, i) => {
            const active = currentRoom === r.id;
            return (
              <button
                key={r.id}
                onClick={() => teleportTo(r.id)}
                title={`${r.desc} (Press ${i + 1})`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '6px 11px',
                  borderRadius: '999px',
                  border: 'none',
                  background: active ? 'linear-gradient(135deg, #0284c7, #38bdf8)' : 'transparent',
                  color: active ? '#fff' : '#cbd5e1',
                  fontSize: '12px',
                  fontWeight: active ? 700 : 500,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                <span>{r.icon}</span>
                <span>{r.label}</span>
              </button>
            );
          })}
          <div style={{ width: '1px', height: '18px', background: 'rgba(255,255,255,0.15)', margin: '0 2px' }} />
          <button
            onClick={() => setTourActive((v) => !v)}
            style={{
              padding: '6px 11px',
              borderRadius: '999px',
              border: '1px solid rgba(56, 189, 248, 0.4)',
              background: tourActive ? 'rgba(34, 197, 94, 0.25)' : 'rgba(56, 189, 248, 0.12)',
              color: tourActive ? '#4ade80' : '#7dd3fc',
              fontSize: '11.5px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {tourActive ? '⏸ Stop Tour' : '▶ Auto Tour'}
          </button>
          <button
            onClick={() => setCmdOpen(true)}
            title="Open Command Palette (Ctrl+K)"
            style={{
              padding: '6px 10px',
              borderRadius: '999px',
              border: '1px solid rgba(255,255,255,0.2)',
              background: 'rgba(255,255,255,0.08)',
              color: '#e2e8f0',
              fontSize: '11px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            ⌘K
          </button>
        </div>
      )}

      {/* Spotlight Command Palette (Ctrl+K) */}
      {cmdOpen && (
        <div
          onClick={() => setCmdOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10000,
            background: 'rgba(2, 6, 23, 0.72)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            paddingTop: '12vh',
            fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(480px, calc(100vw - 32px))',
              borderRadius: '16px',
              background: 'rgba(15, 23, 42, 0.98)',
              border: '1px solid rgba(56, 189, 248, 0.35)',
              boxShadow: '0 25px 60px rgba(0,0,0,0.65)',
              overflow: 'hidden',
              color: '#f8fafc',
            }}
          >
            <input
              autoFocus
              type="text"
              value={cmdQuery}
              onChange={(e) => setCmdQuery(e.target.value)}
              placeholder="Type a command, room, or project (e.g. Jaldrishti, Contact, Gmail)..."
              style={{
                width: '100%',
                padding: '14px 16px',
                background: 'transparent',
                border: 'none',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                color: '#fff',
                fontSize: '13.5px',
                outline: 'none',
              }}
            />
            <div style={{ maxHeight: '300px', overflowY: 'auto', padding: '8px' }}>
              {[
                ...ROOMS.map((r) => ({ label: `Teleport to ${r.label} Room`, sub: r.desc, action: () => { teleportTo(r.id); setCmdOpen(false); } })),
                ...FEATURED_LINKS.map((p) => ({ label: `Open ${p.name}`, sub: p.desc, action: () => { window.open(p.url, '_blank'); setCmdOpen(false); } })),
                { label: 'Compose Gmail to Subhadip', sub: 'subhadippalx@gmail.com', action: () => { window.open('https://mail.google.com/mail/?view=cm&fs=1&to=subhadippalx@gmail.com', '_blank'); setCmdOpen(false); } },
              ]
                .filter((item) => item.label.toLowerCase().includes(cmdQuery.toLowerCase()) || item.sub.toLowerCase().includes(cmdQuery.toLowerCase()))
                .map((item, idx) => (
                  <button
                    key={idx}
                    onClick={item.action}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '10px 12px',
                      borderRadius: '10px',
                      border: 'none',
                      background: 'transparent',
                      color: '#f8fafc',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '2px',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(56, 189, 248, 0.14)')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                  >
                    <span style={{ fontSize: '13px', fontWeight: 600 }}>{item.label}</span>
                    <span style={{ fontSize: '11px', color: '#94a3b8' }}>{item.sub}</span>
                  </button>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Bottom-Right HR Fast-Track & AI Twin HUD */}
      <div
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          zIndex: 9999,
          fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        }}
      >
        {!isOpen ? (
          <button
            onClick={() => setIsOpen(true)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px 18px',
              borderRadius: '999px',
              border: '1px solid rgba(56, 189, 248, 0.4)',
              background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.92), rgba(30, 41, 59, 0.92))',
              backdropFilter: 'blur(12px)',
              color: '#fff',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
              boxShadow: '0 10px 30px rgba(2, 132, 199, 0.3)',
              transition: 'transform 0.2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            <span
              style={{
                width: '9px',
                height: '9px',
                borderRadius: '50%',
                background: '#22c55e',
                boxShadow: '0 0 10px #22c55e',
              }}
            />
            <span>HR Fast-Track & AI Twin</span>
          </button>
        ) : (
          <div
            style={{
              width: 'min(410px, calc(100vw - 32px))',
              maxHeight: 'min(560px, calc(100vh - 40px))',
              display: 'flex',
              flexDirection: 'column',
              borderRadius: '18px',
              border: '1px solid rgba(255,255,255,0.18)',
              background: 'rgba(15, 23, 42, 0.95)',
              backdropFilter: 'blur(18px)',
              color: '#f8fafc',
              boxShadow: '0 24px 60px rgba(0,0,0,0.6)',
              overflow: 'hidden',
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: '14px 16px',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{ fontSize: '15px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span>Subhadip Pal</span>
                  <span
                    style={{
                      fontSize: '10px',
                      padding: '2px 7px',
                      borderRadius: '999px',
                      background: 'rgba(34, 197, 94, 0.18)',
                      color: '#4ade80',
                      border: '1px solid rgba(74, 222, 128, 0.35)',
                    }}
                  >
                    CGPA 9.59/10
                  </span>
                </div>
                <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '2px' }}>
                  Software Engineer & AI-ML Developer • Brainware Univ
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: 'none',
                  color: '#cbd5e1',
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  cursor: 'pointer',
                  fontSize: '14px',
                }}
                aria-label="Close HR Fast-Track"
              >
                ✕
              </button>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.1)', padding: '0 8px' }}>
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'projects', label: 'Live Projects' },
                { id: 'skills', label: 'Skill Matrix' },
                { id: 'ai', label: 'AI Twin' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    flex: 1,
                    padding: '10px 4px',
                    background: 'transparent',
                    border: 'none',
                    borderBottom: activeTab === tab.id ? '2px solid #38bdf8' : '2px solid transparent',
                    color: activeTab === tab.id ? '#38bdf8' : '#94a3b8',
                    fontSize: '11.5px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Body */}
            <div style={{ padding: '14px 16px', overflowY: 'auto', flex: 1, fontSize: '12.5px', lineHeight: 1.5 }}>
              {activeTab === 'overview' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ background: 'rgba(255,255,255,0.05)', padding: '10px 12px', borderRadius: '10px' }}>
                    <div style={{ fontWeight: 600, color: '#e2e8f0', marginBottom: '6px' }}>Quick Actions</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      <a
                        href="https://mail.google.com/mail/?view=cm&fs=1&to=subhadippalx@gmail.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          padding: '6px 10px',
                          borderRadius: '8px',
                          background: '#0284c7',
                          color: '#fff',
                          textDecoration: 'none',
                          fontSize: '11.5px',
                          fontWeight: 600,
                        }}
                      >
                        Compose Gmail
                      </a>
                      <button
                        onClick={handleCopyEmail}
                        style={{
                          padding: '6px 10px',
                          borderRadius: '8px',
                          background: 'rgba(255,255,255,0.1)',
                          color: '#fff',
                          border: 'none',
                          fontSize: '11.5px',
                          cursor: 'pointer',
                        }}
                      >
                        {copied ? 'Copied!' : 'Copy Email'}
                      </button>
                      <a
                        href="https://www.linkedin.com/in/subhadip-pal-1881b1315"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          padding: '6px 10px',
                          borderRadius: '8px',
                          background: 'rgba(255,255,255,0.1)',
                          color: '#fff',
                          textDecoration: 'none',
                          fontSize: '11.5px',
                        }}
                      >
                        LinkedIn
                      </a>
                      <a
                        href="https://github.com/subhadip758"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          padding: '6px 10px',
                          borderRadius: '8px',
                          background: 'rgba(255,255,255,0.1)',
                          color: '#fff',
                          textDecoration: 'none',
                          fontSize: '11.5px',
                        }}
                      >
                        GitHub
                      </a>
                      <a
                        href="https://www.researchgate.net/profile/Subhadip-Pal-10"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          padding: '6px 10px',
                          borderRadius: '8px',
                          background: 'rgba(255,255,255,0.1)',
                          color: '#fff',
                          textDecoration: 'none',
                          fontSize: '11.5px',
                        }}
                      >
                        ResearchGate
                      </a>
                    </div>
                  </div>

                  <div style={{ background: 'rgba(255,255,255,0.05)', padding: '10px 12px', borderRadius: '10px' }}>
                    <div style={{ fontWeight: 600, color: '#e2e8f0', marginBottom: '4px' }}>Highlights</div>
                    <ul style={{ margin: 0, paddingLeft: '16px', color: '#cbd5e1', fontSize: '12px' }}>
                      <li>B.Tech CSE (AI & ML) — 9.59/10 CGPA</li>
                      <li>Yuva Sangam Phase VII (WB Delegation)</li>
                      <li>IAENG Member & AICTE Innovation Ambassador</li>
                      <li>ICC Best Innovative Idea Award</li>
                      <li>Reliance Foundation Scholar (Ongoing)</li>
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'projects' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {FEATURED_LINKS.map((p) => (
                    <a
                      key={p.name}
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'block',
                        padding: '10px 12px',
                        borderRadius: '10px',
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        textDecoration: 'none',
                        color: '#f8fafc',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontWeight: 600, fontSize: '13px', color: '#38bdf8' }}>{p.name} ↗</span>
                        <span style={{ fontSize: '10px', color: '#94a3b8' }}>{p.category}</span>
                      </div>
                      <div style={{ fontSize: '11.5px', color: '#cbd5e1', marginTop: '2px' }}>{p.desc}</div>
                      <div style={{ fontSize: '10.5px', color: '#94a3b8', marginTop: '4px' }}>{p.tag}</div>
                    </a>
                  ))}
                </div>
              )}

              {activeTab === 'skills' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {SKILL_GROUPS.map((g, idx) => (
                      <button
                        key={g.title}
                        onClick={() => setSelectedSkillGroup(idx)}
                        style={{
                          padding: '6px 10px',
                          borderRadius: '8px',
                          border: 'none',
                          background: selectedSkillGroup === idx ? '#0284c7' : 'rgba(255,255,255,0.08)',
                          color: '#fff',
                          fontSize: '11px',
                          fontWeight: 600,
                          cursor: 'pointer',
                        }}
                      >
                        {g.title}
                      </button>
                    ))}
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '10px' }}>
                    <div style={{ fontWeight: 600, color: '#38bdf8', marginBottom: '8px' }}>
                      {SKILL_GROUPS[selectedSkillGroup].title}
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {SKILL_GROUPS[selectedSkillGroup].items.map((skill) => (
                        <span
                          key={skill}
                          style={{
                            padding: '5px 10px',
                            borderRadius: '999px',
                            background: 'rgba(56, 189, 248, 0.14)',
                            border: '1px solid rgba(56, 189, 248, 0.3)',
                            color: '#e0f2fe',
                            fontSize: '11.5px',
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'ai' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                    {QUICK_PROMPTS.map((item) => (
                      <button
                        key={item.q}
                        onClick={() => handleSend(item.q)}
                        style={{
                          padding: '4px 8px',
                          borderRadius: '999px',
                          background: 'rgba(56, 189, 248, 0.15)',
                          border: '1px solid rgba(56, 189, 248, 0.3)',
                          color: '#7dd3fc',
                          fontSize: '10.5px',
                          cursor: 'pointer',
                        }}
                      >
                        {item.q}
                      </button>
                    ))}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                      maxHeight: '220px',
                      overflowY: 'auto',
                      paddingRight: '4px',
                    }}
                  >
                    {messages.map((m, idx) => (
                      <div
                        key={idx}
                        style={{
                          alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                          background: m.role === 'user' ? '#0284c7' : 'rgba(255,255,255,0.08)',
                          padding: '8px 10px',
                          borderRadius: '10px',
                          maxWidth: '88%',
                          fontSize: '12px',
                          color: '#f8fafc',
                        }}
                      >
                        {m.text}
                      </div>
                    ))}
                    <div ref={chatEndRef} />
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSend();
                    }}
                    style={{ display: 'flex', gap: '6px', marginTop: '4px' }}
                  >
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Ask about projects, skills, CGPA..."
                      style={{
                        flex: 1,
                        padding: '8px 10px',
                        borderRadius: '8px',
                        border: '1px solid rgba(255,255,255,0.18)',
                        background: 'rgba(0,0,0,0.3)',
                        color: '#fff',
                        fontSize: '12px',
                        outline: 'none',
                      }}
                    />
                    <button
                      type="submit"
                      style={{
                        padding: '8px 12px',
                        borderRadius: '8px',
                        border: 'none',
                        background: '#38bdf8',
                        color: '#0f172a',
                        fontWeight: 700,
                        fontSize: '12px',
                        cursor: 'pointer',
                      }}
                    >
                      Ask
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

import React, { useState, useEffect } from 'react';

export default function App() {
  const assetUrl = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [activeTab, setActiveTab] = useState('education');
  const [selectedStack, setSelectedStack] = useState('frontend');
  const [messageCount, setMessageCount] = useState(0);
  const [avatar] = useState(assetUrl('anemac1.png'));
  const [syncTime, setSyncTime] = useState('Never');
  const [latency, setLatency] = useState('0ms');

  const techStackGroups = [
    {
      id: 'frontend',
      title: 'Frontend',
      description: 'Crafting responsive interfaces with React, Vite, and polished UI systems.',
      tools: ['React', 'Vite', 'JavaScript', 'CSS']
    },
    {
      id: 'design',
      title: 'Design & UX',
      description: 'Building intuitive flows with accessibility-first principles and modern visual storytelling.',
      tools: ['UI/UX', 'Accessibility', 'Responsive', 'Figma']
    },
    {
      id: 'data',
      title: 'Data & Cloud',
      description: 'Connecting ideas to reliable storage, state management, and future-ready deployment.',
      tools: ['Local Storage', 'Cloud Sync', 'Git', 'Deployment']
    }
  ];

  const activeStack = techStackGroups.find((group) => group.id === selectedStack) || techStackGroups[0];

  useEffect(() => {
    const savedDraft = localStorage.getItem('profileDraft');
    const savedCount = localStorage.getItem('profileMessageCount');
    if (savedDraft) setFeedback(savedDraft);
    if (savedCount) setMessageCount(Number(savedCount));
    triggerCloudSync();
  }, []);

  useEffect(() => {
    localStorage.setItem('profileDraft', feedback);
  }, [feedback]);

  const triggerCloudSync = () => {
    const simulatedLatency = Math.floor(Math.random() * 180) + 40;
    setLatency(`${simulatedLatency}ms`);
    setTimeout(() => {
      setSyncTime(new Date().toLocaleTimeString());
    }, simulatedLatency);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setName('');
    setEmail('');
    setFeedback('');
    setMessageCount((count) => {
      const nextCount = count + 1;
      localStorage.setItem('profileMessageCount', String(nextCount));
      return nextCount;
    });

    window.clearTimeout(window.__contactNoticeTimer);
    window.__contactNoticeTimer = window.setTimeout(() => {
      setSubmitted(false);
    }, 1800);
  };

  const socialLinks = [
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/elaizapraiseyulas.milana/',
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
          <path d="M13.5 20v-7h2.4l.3-2.8h-2.7V3.8c0-.8.2-1.4 1.4-1.4h1.5V.1c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 4v2.2H8v2.8h2.2v7h3.3z" />
        </svg>
      )
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/elaiiiza.p/',
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
          <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 5.2A4.8 4.8 0 1 0 16.8 13 4.8 4.8 0 0 0 12 8.2zm0 1.6A3.2 3.2 0 1 1 8.8 13 3.2 3.2 0 0 1 12 9.8zm6.1-3.4a1.1 1.1 0 1 0 1.1 1.1 1.1 1.1 0 0 0-1.1-1.1z" />
        </svg>
      )
    },
    {
      label: 'Email',
      href: 'elaizapraisemilana@email.com',
      icon: (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
          <path d="M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm0 2v.2l8 5.3 8-5.3V7H4zm16 12V9.6l-7.2 4.8a1 1 0 0 1-.8 0L4 9.6V19h16z" />
        </svg>
      )
    }
  ];

  return (
    <div className="app-wrapper">
      <header className="main-header">
        <div className="container header-content" style={{ position: 'relative', overflow: 'hidden' }}>
          <div
            style={{
              position: 'absolute',
              inset: '-20% -10% auto',
              height: '140%',
              background: 'radial-gradient(circle, rgba(56, 189, 248, 0.16) 0%, rgba(56, 189, 248, 0) 70%)',
              filter: 'blur(24px)',
              zIndex: 0
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: '10% 0 0',
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
              backgroundSize: '30px 30px',
              opacity: 0.18,
              maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.8), transparent)',
              zIndex: 0
            }}
          />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <style>{`.status-pill:hover { transform: translateY(-1px) scale(1.03); box-shadow: 0 0 16px rgba(56, 189, 248, 0.38); background: rgba(255,255,255,0.16); } .status-pill:hover .status-dot { transform: scale(1.2); }`}</style>
            <h1 style={{ fontSize: '2.6rem', fontWeight: 800, letterSpacing: '0.02em', marginBottom: '8px' }}>Elaiza Praise Milana</h1>
            <div className="status-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 14px', borderRadius: '999px', background: 'rgba(255,255,255,0.10)', border: '1px solid rgba(255,255,255,0.16)', marginBottom: '10px', transition: 'transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease' }}>
              <span className="status-dot" style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#38bdf8', boxShadow: '0 0 0 0 rgba(56, 189, 248, 0.7)', animation: 'pulse 2s infinite', transition: 'transform 0.2s ease' }} />
              <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.95rem', fontWeight: 600 }}>Open to collaborations</span>
            </div>
            <p className="subtitle" style={{ fontWeight: 400, color: 'rgba(255, 255, 255, 0.8)', fontSize: '1.02rem' }}>Transforming complex ideas into clean, functional, and impactful reality.</p>
          </div>
        </div>
      </header>

      <main className="container main-layout">
        {/* Left Column: Profile Card & Diagnostics */}
        <div className="sidebar-column">
          <section className="dashboard-card profile-card">
            <div className="avatar-container">
              <img src={assetUrl('profile.jpeg')} alt="Profile Picture" className="avatar" />
            </div>
            <h2>About Me</h2>
            <p className="justified-text">I am a Computer Science student who enjoys blending technical rigor with creative design. I focus on responsive interfaces, practical user experiences, and building polished digital products that feel both smart and personal.</p>

            <div className="tech-stack-panel">
              <div className="tech-stack-header">
                <span>Live Tech Stack</span>
                <span className="badge badge-success">Interactive</span>
              </div>
              <div className="stack-switcher">
                {techStackGroups.map((group) => (
                  <button
                    key={group.id}
                    type="button"
                    className={`stack-chip ${selectedStack === group.id ? 'active' : ''}`}
                    onClick={() => setSelectedStack(group.id)}
                  >
                    {group.title}
                  </button>
                ))}
              </div>
              <div className="stack-detail-card">
                <strong>{activeStack.title}</strong>
                <p>{activeStack.description}</p>
                <div className="stack-tools">
                  {activeStack.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="dashboard-card db-widget">
            <h3>🌐 App Diagnostics & Storage</h3>
            <div className="db-status-panel">
              <div className="status-row">
                <span>Storage System:</span> 
                <span className="badge badge-success">Active Context</span>
              </div>
              <div className="status-row">
                <span>Engine Scope:</span> 
                <code className="tech-code">React State API</code>
              </div>
              <div className="status-row">
                <span>Last Browser Sync:</span> 
                <span className="status-value">{syncTime}</span>
              </div>
            </div>
            <button className="btn btn-secondary" onClick={triggerCloudSync}>Force Re-Sync Pipeline</button>
          </section>
        </div>

        {/* Right Column */}
        <div className="content-column">
          
          {/* Academic Credentials & History Card Container */}
          <section className="dashboard-card credentials-widget">
            <h2>🎓 Academic Credentials & History</h2>
            
            {/* Main Tabs Navigation Grid */}
            <div className="tab-navigation" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))', gap: '8px' }}>
              <button className={`tab-btn ${activeTab === 'education' ? 'active' : ''}`} onClick={() => setActiveTab('education')}>Education</button>
              <button className={`tab-btn ${activeTab === 'certificates' ? 'active' : ''}`} onClick={() => setActiveTab('certificates')}>Certificates</button>
              <button className={`tab-btn ${activeTab === 'extracurricular' ? 'active' : ''}`} onClick={() => setActiveTab('extracurricular')}>Extracurricular</button>
              <button className={`tab-btn ${activeTab === 'arts' ? 'active' : ''}`} onClick={() => setActiveTab('arts')}>Arts Portfolio</button>
            </div>
            
            <div className="tab-content-panel justified-text" style={{ marginTop: '20px' }}>
              {/* TAB 1: EDUCATION */}
              {activeTab === 'education' && (
                <div style={{ position: 'relative', paddingTop: '20px' }}>
                  <div style={{ position: 'absolute', top: '0', right: '0', display: 'flex', gap: '10px' }}>
                    <img src={assetUrl('dmmmsu.png')} alt="Logo 1" style={{ width: '56px', height: '56px', objectFit: 'cover', borderRadius: '12px', boxShadow: '0 10px 30px rgba(8, 27, 57, 0.25)' }} />
                    <img src={assetUrl('ccs.png')} alt="Logo 2" style={{ width: '56px', height: '56px', objectFit: 'cover', borderRadius: '12px', boxShadow: '0 10px 30px rgba(8, 27, 57, 0.25)' }} />
                  </div>
                  <h4>DMMMSU-South La Union Campus</h4>
                  <p className="accent-text">Bachelor of Science in Computer Science</p>
                  <p style={{ marginTop: '8px', marginBottom: '20px' }}> A Computer Science Senior | Frontend Developer & UI/UX Designer
Merging rigorous computer science logic with creative design thinking. Passionate about software logic optimization and data architecture, with a specialized interest in interactive UI/UX design. I focus on developing modular computational products that prioritize clean visual hierarchies, responsive dark-mode styling, and seamless frontend accessibility, ensuring complex software remains deeply intuitive for the end-user.</p>
                </div>
              )}

              {/* TAB 2: CERTIFICATES */}
              {activeTab === 'certificates' && (
                <div>
                  <h4>Professional E-Learning & Specializations</h4>
                  <p className="accent-text">Verified Continuous Industry Upskilling</p>
                  <ul style={{ marginTop: '8px', paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '20px' }}>
                    <li><strong>Great Learning:</strong> Foundations of Data Science & AI</li>
                    <li><strong>Scrum Framework Architecture:</strong> Agile Team Role Mechanics</li>
                    <li><strong>Data Science Essentials with Python:</strong> Automated Analysis & Scripting</li>
                  </ul>

                  <h5 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '10px' }}>📜 Verified E-Learning Credential Proofs</h5>
                  <div className="proof-grid-three">
                    <div className="gallery-item">
                      <img src={assetUrl('greatlearning.jpeg')} alt="Great Learning Foundations of Data Science & AI Certificate" />
                      <div className="item-caption">
                        <h5>Data Science & AI</h5>
                        <p className="justified-text">Issued by Great Learning. Validates core intelligence tracks including artificial models, structural parsing pipelines, and neural network foundations.</p>
                      </div>
                    </div>

                    <div className="gallery-item">
                      <img src={assetUrl('scrum.png')} alt="Scrum Framework Certificate" />
                      <div className="item-caption">
                        <h5>Scrum Architecture</h5>
                        <p className="justified-text">Comprehensive alignment verification covering corporate Agile delivery methodologies, handling operational sprint intervals, and cross-functional role mechanics.</p>
                      </div>
                    </div>

                    <div className="gallery-item">
                      <img src={assetUrl('datascience.png')} alt="Data Science Essentials with Python Certificate" />
                      <div className="item-caption">
                        <h5>Python Data Essentials</h5>
                        <p className="justified-text">Acquisition of predictive statistical engineering configurations, runtime environment scripting optimization, and mathematical pipelines using Python.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: EXTRACURRICULAR */}
              {activeTab === 'extracurricular' && (
                <div>
                  <h4>University Performing Arts & Culture</h4>
                  <p className="accent-text">Hip-Hop Dance Competition Winner & Regional Representative</p>
                  <p style={{ marginTop: '8px', marginBottom: '20px' }}>Proudly served as the official Region 1 Representative for the university, competing in regional-level competitions, fostering extreme teamwork, high-stakes coordination, and creative execution under pressure.</p>

                  <h5 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '10px' }}>🖼️ Visual Representation Highlights</h5>
                  <div className="proof-grid-two">
                    <div className="gallery-item">
                      <img src={assetUrl('national.jpg')} alt="Region 1 Street Dance Stage Performance" />
                      <div className="item-caption">
                        <h5>Street Dance Competition Stage</h5>
                        <p className="justified-text">Official Region 1 representative lineup performing live on the National stage tier under high-stakes coordination and execution metrics.</p>
                      </div>
                    </div>

                    <div className="gallery-item">
                      <img src={assetUrl('regional.jpeg')} alt="University Hip-Hop Dance Team Delegation" />
                      <div className="item-caption">
                        <h5>Regional Delegation Lineup</h5>
                        <p className="justified-text">Fostering intensive collaborative team synergy and representing institutional athletic pride at the regional championship bracket levels.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: NEW ARTS PORTFOLIO SECTION */}
              {activeTab === 'arts' && (
                <div>
                  <h4>ANEMAC FUSION Digital Platform</h4>
                  <p className="accent-text">Connecting Digital Artists and Buyers Globally</p>
                  <p style={{ marginTop: '8px', marginBottom: '20px' }}>
                    Conceptualized and spearheaded the design system architecture for ANEMAC FUSION—a dedicated landing page framework, responsive user registration grid, and structural hero system focused on creator authentication pipelines.
                  </p>

                  <h5 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '10px' }}>🎨 Creative Vector Mockups & Layout Proofs</h5>
                  <div className="proof-grid-two">
                    <div className="gallery-item">
                      <img src={assetUrl('anemac1.png')} alt="ANEMAC FUSION UI Design System Layout" />
                      <div className="item-caption">
                        <h5>ANEMAC Hero System Interface</h5>
                        <p className="justified-text">Mid-fidelity UI mockup tracking the digital creator interface, layout grids, registration forms, and modern dark mode visual consistency.</p>
                      </div>
                    </div>

                    <div className="gallery-item">
                      <img src={assetUrl('anemac.png')} alt="Digital Art Collection Showroom Concept" />
                      <div className="item-caption">
                        <h5>Creator Bidding Showroom</h5>
                        <p className="justified-text">Visualizing real-time interactions, artist attribution components, and dynamic product showcases for modern web interfaces.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>

          <section className="dashboard-card feature-panel">
            <div className="feature-header">
              <h2>⚡ Project Focus</h2>
              <span className="badge badge-success">Dynamic Highlights</span>
            </div>
            <div className="feature-grid">
              <div className="feature-card">
                <h3>Responsive UI Systems</h3>
                <p>Designing interfaces that adapt smoothly across devices while keeping accessibility and clarity in focus.</p>
              </div>
              <div className="feature-card">
                <h3>Cloud-Ready Thinking</h3>
                <p>Using local persistence and modern frontend architecture to make experiences feel dependable and scalable.</p>
              </div>
              <div className="feature-card">
                <h3>Creative Tech Storytelling</h3>
                <p>Connecting coding, visuals, and storytelling to create memorable digital experiences for users.</p>
              </div>
            </div>
          </section>

          {/* Contact Form */}
          <section className="dashboard-card contact-form-widget">
            <div className="contact-header">
              <h2>📬 Contact Me</h2>
              <p className="instruction">Interested in working together? Feel free to reach out for project inquiries, collaborations, or freelance opportunities. I look forward to connecting with you!</p>
            </div>
            {submitted && (
              <div className="submission-notice" style={{ marginBottom: '16px', padding: '14px', borderRadius: '12px', background: '#e8f2ff', color: '#0b3f72' }}>
                Thank you! Your message has been saved locally and your profile activity has been updated.
              </div>
            )}
            <form className="feedback-form" onSubmit={handleSubmit}>
              <div className="form-group-row">
                <div className="form-field">
                  <label htmlFor="user-name">Your Name</label>
                  <input
                    type="text"
                    id="user-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="user-email">Your Email</label>
                  <input
                    type="email"
                    id="user-email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="johndoe@example.com"
                    required
                  />
                </div>
              </div>
              <div className="form-field" style={{ marginTop: '12px' }}>
                <label htmlFor="user-message">Your Feedback</label>
                <textarea
                  id="user-message"
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  rows="5"
                  placeholder="Share your feedback or ask a question..."
                  required
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                <span>Draft autosaved locally</span>
                <span>Messages sent: {messageCount}</span>
              </div>
              <button type="submit" className="btn btn-primary" style={{ marginTop: '16px', width: '100%' }}>
                Send Message
              </button>
            </form>
          </section>

          <section className="dashboard-card" style={{ padding: '20px', background: 'linear-gradient(135deg, rgba(10, 30, 60, 0.95), rgba(19, 53, 96, 0.95))' }}>
            <h3 style={{ marginBottom: '12px', color: '#f8fbff' }}>Frequently Asked Questions</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                {
                  question: 'What kind of work do you enjoy most?',
                  answer: 'I enjoy building thoughtful digital experiences that blend creativity, technology, and clear storytelling.'
                },
                {
                  question: 'Can I reach out for collaboration?',
                  answer: 'Yes. You can leave your name, email, and feedback in the form above and I will get back to you.'
                },
                {
                  question: 'Do you work with students or professionals?',
                  answer: 'Both. I enjoy connecting with learners, creative individuals, and professional teams who are exploring new ideas.'
                },
                {
                  question: 'What areas are you most passionate about?',
                  answer: 'I am especially interested in computer science, data-driven projects, creative technology, and building meaningful user experiences.'
                },
                {
                  question: 'What makes your portfolio different?',
                  answer: 'The layout combines a polished profile experience with interactive sections, making it feel more personal and engaging.'
                }
              ].map((item, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={index} style={{ border: '1px solid rgba(255,255,255,0.16)', borderRadius: '12px', overflow: 'hidden', background: 'rgba(255,255,255,0.08)' }}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      style={{
                        width: '100%',
                        padding: '14px 16px',
                        border: 'none',
                        background: 'transparent',
                        textAlign: 'left',
                        fontWeight: 600,
                        cursor: 'pointer',
                        color: '#f8fbff'
                      }}
                    >
                      {item.question}
                      <span style={{ float: 'right', color: '#8bc5ff' }}>{isOpen ? '−' : '+'}</span>
                    </button>
                    {isOpen && (
                      <div style={{ padding: '0 16px 14px', color: '#dce9f8', lineHeight: 1.6 }}>
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

        </div>
      </main>

      <footer className="main-footer">
        <p>&copy; 2026 Elaiza Praise Milana. Engineered inside Vite + React.js environment.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginTop: '10px' }}>
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('mailto:') ? undefined : '_blank'}
              rel={link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
              aria-label={link.label}
              style={{ color: '#f8fbff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '38px', height: '38px', borderRadius: '50%', background: 'rgba(255,255,255,0.14)', transition: 'transform 0.2s ease' }}
            >
              {link.icon}
            </a>
          ))}
        </div>
      </footer>
    </div>
  );
}
import React, { useState, useEffect, useRef } from 'react';

// Knowledge base payload data
const KNOWLEDGE_BASE = {
  skills: "🚀 Upgraded Stack: React.js (Hooks Architecture), Vite Build Engine, Git Version control, state mechanics.",
  projects: "💻 Active Repos: Midterm Profile Upgrade V2 incorporating declarative UI components.",
  contact: "📬 Reach out directly via the verified GitHub account link submitted on Google Classroom!",
  techstack: "🛠️ System Tech-Stack: React Application Tier + Virtual DOM + Browser Storage Serialization Pipeline.",
  database: "💾 Data Tier: Managed components synchronizing state objects directly into persistent browser environments.",
  fallback: "🤖 Commands understood: 'skills', 'projects', 'tech stack', 'database', 'contact'."
};

export default function App() {
  // State Engine Properties
  const [messages, setMessages] = useState([
    { text: "Hello! I am your advanced React AI profile assistant. Ask me about my skills, projects, or database integration!", sender: 'bot' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [avatar, setAvatar] = useState('https://via.placeholder.com/150');
  const [syncTime, setSyncTime] = useState('Never');
  const [latency, setLatency] = useState('0ms');

  const fileInputRef = useRef(null);
  const chatBottomRef = useRef(null);

  // Auto-scroll chat window when new entries register
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Read initialization configurations from persistent store
  useEffect(() => {
    const savedAvatar = localStorage.getItem('userReactAvatar');
    if (savedAvatar) setAvatar(savedAvatar);
    triggerCloudSync();
  }, []);

  const triggerCloudSync = () => {
    const simulatedLatency = Math.floor(Math.random() * 180) + 40;
    setLatency(`${simulatedLatency}ms`);
    setTimeout(() => {
      setSyncTime(new Date().toLocaleTimeString());
    }, simulatedLatency);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userText = inputValue.trim();
    // Insert user conversation record
    setMessages(prev => [...prev, { text: userText, sender: 'user' }]);
    setInputValue('');

    // Trigger computational reply parsing mechanism
    setTimeout(() => {
      const cleanInput = userText.toLowerCase();
      let reply = KNOWLEDGE_BASE.fallback;

      if (cleanInput.includes('skill')) reply = KNOWLEDGE_BASE.skills;
      else if (cleanInput.includes('project')) reply = KNOWLEDGE_BASE.projects;
      else if (cleanInput.includes('contact')) reply = KNOWLEDGE_BASE.contact;
      else if (cleanInput.includes('stack') || cleanInput.includes('tech')) reply = KNOWLEDGE_BASE.techstack;
      else if (cleanInput.includes('data') || cleanInput.includes('db')) reply = KNOWLEDGE_BASE.database;

      setMessages(prev => [...prev, { text: reply, sender: 'bot' }]);
    }, 400);
  };

  const handleImageFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result);
        localStorage.setItem('userReactAvatar', reader.result);
        triggerCloudSync();
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
      <header>
        <div className="container">
          <h1>[Your Name]</h1>
          <p class="subtitle">Aspiring Full-Stack Developer & React Specialist</p>
        </div>
      </header>

      <main className="container">
        {/* Profile Card Interface */}
        <section className="profile-card">
          <div className="avatar-container" onClick={() => fileInputRef.current.click()}>
            <img src={avatar} alt="Profile Picture" className="avatar" />
            <div className="upload-overlay">Upload to Cloud</div>
          </div>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleImageFileChange} 
            accept="image/*" 
            style={{ display: 'none' }} 
          />
          <h2>About Me</h2>
          <p>Hello! I am a passionate developer exploring React hooks architectures, virtual DOM mutations, and cloud syncing protocols.</p>
        </section>

        {/* Database Synchronization Console Component */}
        <section className="db-widget">
          <h3>🌐 Cloud Database Connection Status</h3>
          <div className="db-status-panel">
            <p><strong>Database Instance:</strong> <span className="badge">Cloud-Storage-Active</span></p>
            <p><strong>Storage Engine:</strong> <code className="tech-code">React State Framework Context</code></p>
            <p><strong>Last Database Sync:</strong> {syncTime}</p>
            <p><strong>Network Latency Simulator:</strong> {latency}</p>
          </div>
          <button className="btn-secondary" onClick={triggerCloudSync}>Force Re-Sync Cloud Data</button>
        </section>

        {/* AI Agent Chat Interface */}
        <section className="ai-module">
          <h2>Talk to my AI Profile Agent</h2>
          <p className="instruction">Ask "skills", "projects", "tech stack", or "database" to test agent intelligence.</p>
          
          <div className="chat-box">
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.sender === 'bot' ? 'bot-message' : 'user-message'}`}>
                {msg.text}
              </div>
            ))}
            <div ref={chatBottomRef} />
          </div>
          
          <div className="chat-input-area">
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type a message..." 
              autoComplete="off"
            />
            <button onClick={handleSendMessage}>Ask AI</button>
          </div>
        </section>
      </main>

      <footer>
        <p>&copy; 2026 [Your Name]. Engineered inside Vite + React.js environment.</p>
      </footer>
    </>
  );
}
import React, { useState } from 'react';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <nav className="sidebar">
        <div className="logo">
          <div className="logo-icon"></div>
          <h1>Antigravity</h1>
        </div>
        
        <ul className="nav-links">
          <li>
            <button 
              className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
              aria-label="Dashboard"
            >
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Dashboard
            </button>
          </li>
          <li>
            <button 
              className={`nav-btn ${activeTab === 'tasks' ? 'active' : ''}`}
              onClick={() => setActiveTab('tasks')}
              aria-label="Tasks"
            >
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
              Tasks
            </button>
          </li>
          <li>
            <button 
              className={`nav-btn ${activeTab === 'chat' ? 'active' : ''}`}
              onClick={() => setActiveTab('chat')}
              aria-label="Chat"
            >
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              Chat
            </button>
          </li>
        </ul>

        <div className="user-profile">
          <div className="avatar">JD</div>
          <div className="user-info">
            <span className="user-name">Jane Doe</span>
            <span className="user-role">Product Manager</span>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="main-content">
        <header className="top-header">
          <h2>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h2>
          <div className="header-actions">
            <div className="search-bar">
              <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input type="text" placeholder="Search tasks, messages..." aria-label="Search input" />
            </div>
            <button className="btn-primary" aria-label="Create New Task">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{width: '20px', height: '20px', marginRight: '8px'}}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              New Task
            </button>
          </div>
        </header>

        <section className="dashboard-content">
          <div className="stats-grid">
            <div className="stat-card glass-panel">
              <div className="stat-icon-wrapper blue">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <div className="stat-details">
                <h3>Total Tasks</h3>
                <p className="stat-value">124</p>
              </div>
            </div>
            <div className="stat-card glass-panel">
              <div className="stat-icon-wrapper purple">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="stat-details">
                <h3>In Progress</h3>
                <p className="stat-value">38</p>
              </div>
            </div>
            <div className="stat-card glass-panel">
              <div className="stat-icon-wrapper green">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="stat-details">
                <h3>Completed</h3>
                <p className="stat-value">86</p>
              </div>
            </div>
          </div>

          <div className="activity-section">
            <div className="recent-tasks glass-panel">
              <div className="panel-header">
                <h3>Recent Activity</h3>
                <button className="btn-secondary" aria-label="View all activity">View All</button>
              </div>
              <ul className="task-list">
                <li className="task-item">
                  <div className="task-indicator priority-high"></div>
                  <div className="task-content">
                    <h4>Design System Overhaul</h4>
                    <span className="task-meta">Updated 2h ago by Alex</span>
                  </div>
                  <span className="task-status status-in-progress">In Progress</span>
                </li>
                <li className="task-item">
                  <div className="task-indicator priority-medium"></div>
                  <div className="task-content">
                    <h4>API Endpoint Optimization</h4>
                    <span className="task-meta">Completed 4h ago by Sarah</span>
                  </div>
                  <span className="task-status status-done">Done</span>
                </li>
                <li className="task-item">
                  <div className="task-indicator priority-low"></div>
                  <div className="task-content">
                    <h4>Update Onboarding Docs</h4>
                    <span className="task-meta">Created 1d ago by Jane</span>
                  </div>
                  <span className="task-status status-todo">To Do</span>
                </li>
              </ul>
            </div>
            
            <div className="team-chat glass-panel">
               <div className="panel-header">
                <h3>Team Chat</h3>
                <span className="online-indicator">3 Online</span>
              </div>
              <div className="chat-messages">
                <div className="message received">
                  <div className="avatar-small">AL</div>
                  <div className="message-bubble">
                    <p>Hey team! The new design system is looking great.</p>
                    <span className="time">10:42 AM</span>
                  </div>
                </div>
                <div className="message sent">
                  <div className="message-bubble">
                    <p>Thanks! I'm almost done with the components.</p>
                    <span className="time">10:45 AM</span>
                  </div>
                </div>
              </div>
              <div className="chat-input-wrapper">
                <input type="text" placeholder="Type a message..." aria-label="Chat input" />
                <button className="send-btn" aria-label="Send message">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;

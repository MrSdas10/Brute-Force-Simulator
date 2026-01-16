/**
 * Main App Component
 */

import React, { useState } from 'react';
import AuthorizationGate from './components/AuthorizationGate';
import LoginAuditSimulator from './components/LoginAuditSimulator';
import Dashboard from './components/Dashboard';
import ReportGenerator from './components/ReportGenerator';
import './App.css';

function App() {
  const [authorized, setAuthorized] = useState(false);
  const [currentTab, setCurrentTab] = useState('simulator'); // simulator, dashboard
  const [auditData, setAuditData] = useState(null);
  const [sessionId, setSessionId] = useState(null);
  const [sessionConfig, setSessionConfig] = useState(null);

  const handleAuditComplete = (data, id, config) => {
    setAuditData(data);
    setSessionId(id);
    setSessionConfig(config);
    setCurrentTab('dashboard');
  };

  const handleReset = () => {
    setAuditData(null);
    setSessionId(null);
    setSessionConfig(null);
    setCurrentTab('simulator');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-blue-950 to-gray-950 text-white">
      <AuthorizationGate onAuthorize={() => setAuthorized(true)} />

      {authorized && (
        <>
          {/* Header */}
          <header className="border-b border-gray-700 bg-black bg-opacity-50 backdrop-blur-md sticky top-0 z-40">
            <div className="max-w-7xl mx-auto px-4 py-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-cyan-400 flex items-center gap-2">
                    🔐 Password Auditing Lab
                  </h1>
                  <p className="text-gray-400 text-sm mt-1">
                    Educational Cybersecurity Training Platform
                  </p>
                </div>
              </div>

              {/* Navigation */}
              <div className="flex gap-4">
                <button
                  onClick={() => handleReset()}
                  className={`px-4 py-2 rounded font-mono text-sm transition-all duration-200 ${
                    currentTab === 'simulator'
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-800 text-gray-400 hover:text-white'
                  }`}
                >
                  🔓 Audit Simulator
                </button>
                {auditData && (
                  <button
                    onClick={() => setCurrentTab('dashboard')}
                    className={`px-4 py-2 rounded font-mono text-sm transition-all duration-200 ${
                      currentTab === 'dashboard'
                        ? 'bg-cyan-600 text-white'
                        : 'bg-gray-800 text-gray-400 hover:text-white'
                    }`}
                  >
                    📊 Results
                  </button>
                )}
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="max-w-7xl mx-auto px-4 py-8">
            {currentTab === 'simulator' ? (
              <LoginAuditSimulator onAuditComplete={handleAuditComplete} />
            ) : (
              <>
                <Dashboard auditData={auditData} sessionConfig={sessionConfig} />
                <div className="mt-8">
                  <ReportGenerator auditData={auditData} sessionId={sessionId} />
                </div>
              </>
            )}
          </main>

          {/* Footer */}
          <footer className="border-t border-gray-700 bg-black bg-opacity-50 mt-12">
            <div className="max-w-7xl mx-auto px-4 py-8 text-center text-gray-500 text-xs">
              <p className="mb-2">
                ⚠️ This is an EDUCATIONAL application for authorized testing only.
                Unauthorized password testing is ILLEGAL.
              </p>
              <p>
                Use responsibly and ethically. Respect privacy and follow all laws.
              </p>
            </div>
          </footer>
        </>
      )}
    </div>
  );
}

export default App;

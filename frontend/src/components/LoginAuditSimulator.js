/**
 * Login Audit Simulator Component
 * Simulates brute-force password testing with wordlists
 */

import React, { useState } from 'react';
import { auditAPI } from '../utils/api';
import { FiUpload, FiPlay, FiStopCircle } from 'react-icons/fi';
import { useAuditSession } from '../hooks/useAuditSession';

export default function LoginAuditSimulator() {
  const {
    sessionId,
    isRunning,
    progress,
    startSession,
    updateProgress,
    endSession,
    resetSession,
    setSessionError,
  } = useAuditSession();

  const [wordlist, setWordlist] = useState([]);
  const [usernames, setUsernames] = useState(['admin']);
  const [usernamesInput, setUsernamesInput] = useState('admin');
  const [targetHash, setTargetHash] = useState('');
  const [hashType, setHashType] = useState('bcrypt');
  const [useMultipleUsernames, setUseMultipleUsernames] = useState(false);
  const [wordlistText, setWordlistText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const parseWordlist = (text) => {
    return text
      .split('\n')
      .map((word) => word.trim())
      .filter((word) => word.length > 0);
  };

  const parseUsernames = (text) => {
    return text
      .split(',')
      .map((name) => name.trim())
      .filter((name) => name.length > 0);
  };

  const handleWordlistChange = (e) => {
    const text = e.target.value;
    setWordlistText(text);
    setWordlist(parseWordlist(text));
  };

  const handleUsernamesChange = (e) => {
    const text = e.target.value;
    setUsernamesInput(text);
    setUsernames(parseUsernames(text));
  };

  const handleStartAudit = async () => {
    // Validation
    if (!targetHash.trim()) {
      setError('Target hash is required');
      return;
    }
    if (wordlist.length === 0) {
      setError('At least one password in wordlist is required');
      return;
    }
    if (useMultipleUsernames && usernames.length === 0) {
      setError('At least one username is required');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const response = await auditAPI.simulateAudit({
        passwordWordlist: wordlist,
        usernames: useMultipleUsernames ? usernames : ['admin'],
        targetHash,
        hashType,
        simulateMultipleUsers: useMultipleUsernames,
        delayPerAttempt: 50,
      });

      const newSessionId = response.data.sessionId;
      startSession(newSessionId);

      // Poll for status updates
      pollAuditStatus(newSessionId);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to start audit');
      setSessionError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const pollAuditStatus = async (id) => {
    const pollInterval = setInterval(async () => {
      try {
        const response = await auditAPI.getAuditStatus(id);
        const data = response.data;

        updateProgress(data.progress);

        if (!data.isRunning) {
          clearInterval(pollInterval);
          endSession(data.results);
        }
      } catch (err) {
        console.error('Poll error:', err);
        clearInterval(pollInterval);
      }
    }, 500);
  };

  const handleStopAudit = async () => {
    if (!sessionId) return;

    try {
      await auditAPI.stopAudit(sessionId);
      resetSession();
    } catch (err) {
      setError('Failed to stop audit');
    }
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h2 className="text-2xl font-bold text-cyan-400 mb-2">
          🔓 Login Audit Simulator
        </h2>
        <p className="text-gray-400 text-sm">
          Simulate brute-force password attacks on mock credentials
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-950 border border-red-600 rounded p-4 text-red-300">
          {error}
        </div>
      )}

      {/* Configuration Panel */}
      {!isRunning && !progress.totalAttempts && (
        <div className="space-y-4">
          {/* Target Hash */}
          <div>
            <label className="block text-green-400 font-mono text-sm mb-2">
              Target Password Hash
            </label>
            <input
              type="text"
              value={targetHash}
              onChange={(e) => setTargetHash(e.target.value)}
              placeholder="Enter bcrypt hash (e.g., $2b$10$...)"
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white placeholder-gray-600 focus:border-green-500 focus:outline-none font-mono text-sm"
            />
            <p className="text-gray-500 text-xs mt-1">
              Paste the hashed password you want to attack
            </p>
          </div>

          {/* Hash Type */}
          <div>
            <label className="block text-green-400 font-mono text-sm mb-2">
              Hash Type
            </label>
            <select
              value={hashType}
              onChange={(e) => setHashType(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white focus:border-green-500 focus:outline-none"
            >
              <option value="bcrypt">Bcrypt (Recommended)</option>
              <option value="md5">MD5 (Legacy - Not Recommended)</option>
            </select>
          </div>

          {/* Wordlist Input */}
          <div>
            <label className="block text-green-400 font-mono text-sm mb-2">
              Password Wordlist ({wordlist.length} passwords)
            </label>
            <textarea
              value={wordlistText}
              onChange={handleWordlistChange}
              placeholder="Enter passwords, one per line..."
              rows="8"
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white placeholder-gray-600 focus:border-green-500 focus:outline-none font-mono text-sm resize-none"
            />
            <p className="text-gray-500 text-xs mt-1">
              Each line should contain one password to test
            </p>
          </div>

          {/* Username Configuration */}
          <div className="bg-gray-800 border border-gray-700 rounded p-4">
            <label className="flex items-center gap-2 mb-3 cursor-pointer">
              <input
                type="checkbox"
                checked={useMultipleUsernames}
                onChange={(e) => setUseMultipleUsernames(e.target.checked)}
                className="w-4 h-4 text-green-500"
              />
              <span className="text-green-400 font-mono text-sm">
                Test Multiple Usernames
              </span>
            </label>

            {useMultipleUsernames ? (
              <div>
                <label className="block text-green-400 font-mono text-sm mb-2">
                  Usernames (comma-separated)
                </label>
                <input
                  type="text"
                  value={usernamesInput}
                  onChange={handleUsernamesChange}
                  placeholder="admin, user, root, test"
                  className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white placeholder-gray-600 focus:border-green-500 focus:outline-none font-mono text-sm"
                />
                <p className="text-gray-500 text-xs mt-1">
                  Found: {usernames.length} username(s)
                </p>
              </div>
            ) : (
              <p className="text-gray-400 text-sm">Default: admin</p>
            )}
          </div>

          {/* Start Button */}
          <button
            onClick={handleStartAudit}
            disabled={loading || !targetHash || wordlist.length === 0}
            className="w-full bg-green-600 hover:bg-green-500 disabled:bg-gray-600 disabled:opacity-50 text-white font-bold py-3 px-4 rounded transition-all duration-200 flex items-center justify-center gap-2"
          >
            <FiPlay /> Start Audit
          </button>
        </div>
      )}

      {/* Live Progress */}
      {isRunning && (
        <div className="space-y-4">
          <div className="bg-gray-900 border-2 border-green-500 rounded p-6">
            <h3 className="text-green-400 font-bold mb-4">LIVE AUDIT STATUS</h3>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-gray-800 p-3 rounded">
                <p className="text-gray-400 text-xs">Total Attempts</p>
                <p className="text-cyan-400 text-2xl font-bold">
                  {progress.totalAttempts}
                </p>
              </div>
              <div className="bg-gray-800 p-3 rounded">
                <p className="text-gray-400 text-xs">Successful</p>
                <p className="text-green-400 text-2xl font-bold">
                  {progress.successfulGuesses}
                </p>
              </div>
              <div className="bg-gray-800 p-3 rounded">
                <p className="text-gray-400 text-xs">Failed</p>
                <p className="text-red-400 text-2xl font-bold">
                  {progress.failedAttempts}
                </p>
              </div>
              <div className="bg-gray-800 p-3 rounded">
                <p className="text-gray-400 text-xs">Elapsed</p>
                <p className="text-yellow-400 text-2xl font-bold">
                  {progress.elapsedSeconds}s
                </p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex justify-between text-xs text-gray-400 mb-1">
                <span>Progress</span>
                <span>
                  {((progress.totalAttempts / wordlist.length) * 100).toFixed(0)}%
                </span>
              </div>
              <div className="bg-gray-800 h-2 rounded overflow-hidden">
                <div
                  className="bg-green-500 h-full transition-all duration-300"
                  style={{
                    width: `${(progress.totalAttempts / wordlist.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* Stop Button */}
            <button
              onClick={handleStopAudit}
              className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-2 px-4 rounded transition-all duration-200 flex items-center justify-center gap-2"
            >
              <FiStopCircle /> Stop Audit
            </button>
          </div>
        </div>
      )}

      {/* Results */}
      {progress.totalAttempts > 0 && !isRunning && (
        <div className="bg-gray-900 border-2 border-cyan-500 rounded p-6">
          <h3 className="text-cyan-400 font-bold mb-4">📊 AUDIT RESULTS</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-gray-400 text-sm">Total Attempts</p>
              <p className="text-cyan-400 text-2xl font-bold">
                {progress.totalAttempts}
              </p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Success Rate</p>
              <p className="text-green-400 text-2xl font-bold">
                {(
                  (progress.successfulGuesses /
                    Math.max(progress.totalAttempts, 1)) *
                  100
                ).toFixed(2)}
                %
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

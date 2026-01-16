/**
 * Authorization Gate Component
 * Mandatory disclaimer and authorization check
 */

import React, { useState } from 'react';

export default function AuthorizationGate({ onAuthorize }) {
  const [accepted, setAccepted] = useState(false);
  const [disclaimerChecked, setDisclaimerChecked] = useState(false);

  const handleContinue = () => {
    if (disclaimerChecked) {
      setAccepted(true);
      onAuthorize();
    }
  };

  if (accepted) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
      <div className="max-w-2xl w-full mx-4 bg-gray-900 border-2 border-cyan-500 rounded-lg p-8 shadow-lg shadow-cyan-500/50">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-cyan-400 mb-2">🔐</h1>
          <h2 className="text-2xl font-bold text-white mb-1">
            Password Auditing Lab
          </h2>
          <p className="text-gray-400">Educational Security Testing Platform</p>
        </div>

        {/* Critical Disclaimer */}
        <div className="bg-red-950 border-2 border-red-600 rounded p-6 mb-6">
          <h3 className="text-red-400 font-bold text-lg mb-3">
            ⚠️ CRITICAL LEGAL NOTICE
          </h3>
          <ul className="text-red-300 text-sm space-y-2 list-disc list-inside">
            <li>
              This application is strictly for <strong>EDUCATIONAL PURPOSES</strong>
            </li>
            <li>
              Password testing is only permitted on systems you own or have{' '}
              <strong>explicit written authorization</strong> to test
            </li>
            <li>
              <strong>Unauthorized</strong> password testing or system access is
              illegal and violates computer fraud laws (CFAA, GDPR, etc.)
            </li>
            <li>
              Violators may face criminal prosecution, civil liability, and
              imprisonment
            </li>
            <li>
              This tool operates exclusively on mock data and user-provided test
              files
            </li>
            <li>
              Do not use against real systems, accounts, or users without explicit
              permission
            </li>
          </ul>
        </div>

        {/* Authorized Use Information */}
        <div className="bg-green-950 border-2 border-green-600 rounded p-6 mb-6">
          <h3 className="text-green-400 font-bold text-lg mb-3">
            ✓ AUTHORIZED USE CASES
          </h3>
          <ul className="text-green-300 text-sm space-y-2 list-disc list-inside">
            <li>Educational courses and cybersecurity training</li>
            <li>
              Authorized penetration testing with client written consent
            </li>
            <li>Security audits of your own systems and applications</li>
            <li>Learning password security best practices</li>
            <li>Testing and improving your own authentication systems</li>
          </ul>
        </div>

        {/* Responsibilities */}
        <div className="bg-blue-950 border-2 border-blue-600 rounded p-6 mb-6">
          <h3 className="text-blue-400 font-bold text-lg mb-3">
            📋 YOUR RESPONSIBILITIES
          </h3>
          <p className="text-blue-300 text-sm mb-3">
            By using this application, you acknowledge that you:
          </p>
          <ul className="text-blue-300 text-sm space-y-2 list-disc list-inside">
            <li>Will only test systems you own or have written permission for</li>
            <li>Will comply with all applicable laws and regulations</li>
            <li>Accept full legal responsibility for your actions</li>
            <li>Understand the criminal and civil penalties</li>
            <li>Will use this tool ethically and responsibly</li>
          </ul>
        </div>

        {/* Checkbox */}
        <div className="bg-gray-800 border border-gray-700 rounded p-4 mb-6">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={disclaimerChecked}
              onChange={(e) => setDisclaimerChecked(e.target.checked)}
              className="mt-1 w-5 h-5 text-green-500 bg-gray-700 border-green-500 rounded cursor-pointer focus:ring-2 focus:ring-green-500"
            />
            <span className="text-sm text-gray-300">
              I acknowledge and agree to all terms. I understand that unauthorized
              password testing is illegal. I will only use this tool for authorized,
              educational purposes. I accept full responsibility for my actions and
              any legal consequences.
            </span>
          </label>
        </div>

        {/* Action Button */}
        <button
          onClick={handleContinue}
          disabled={!disclaimerChecked}
          className={`w-full py-3 px-4 rounded font-bold text-white transition-all duration-200 ${
            disclaimerChecked
              ? 'bg-cyan-600 hover:bg-cyan-500 hover:shadow-lg hover:shadow-cyan-500/50 cursor-pointer'
              : 'bg-gray-600 cursor-not-allowed opacity-50'
          }`}
        >
          {disclaimerChecked ? 'I ACCEPT - Enter Lab' : 'Accept Terms to Continue'}
        </button>

        {/* Footer */}
        <p className="text-xs text-gray-500 text-center mt-6">
          By clicking "I ACCEPT", you confirm you have read and understood all
          warnings and legal notices. Use responsibly.
        </p>
      </div>
    </div>
  );
}

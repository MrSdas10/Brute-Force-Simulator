/**
 * Report Generator Component
 * Download reports in PDF, HTML, or JSON formats
 */

import React, { useState } from 'react';
import { reportAPI } from '../utils/api';
import { downloadFile } from '../utils/helpers';
import { FiDownload } from 'react-icons/fi';

export default function ReportGenerator({ auditData, sessionId }) {
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState('');

  if (!auditData) {
    return null;
  }

  const handleGenerateReport = async (format) => {
    setGenerating(true);
    setError('');

    try {
      const payload = {
        sessionId,
        auditData,
      };

      let response;

      switch (format) {
        case 'pdf':
          response = await reportAPI.generatePDF(payload);
          downloadFile(
            response.data,
            `password-audit-report-${new Date().getTime()}.pdf`
          );
          break;
        case 'html':
          response = await reportAPI.generateHTML(payload);
          downloadFile(
            response.data,
            `password-audit-report-${new Date().getTime()}.html`
          );
          break;
        case 'json':
          response = await reportAPI.generateJSON(payload);
          downloadFile(
            new Blob([JSON.stringify(response.data, null, 2)], {
              type: 'application/json',
            }),
            `password-audit-report-${new Date().getTime()}.json`
          );
          break;
        default:
          break;
      }
    } catch (err) {
      setError(`Failed to generate ${format.toUpperCase()} report`);
      console.error('Report generation error:', err);
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="bg-gray-900 border-2 border-cyan-500 rounded-lg p-6">
      <h3 className="text-cyan-400 font-bold text-lg mb-4">
        📥 Download Report
      </h3>

      {error && (
        <div className="bg-red-950 border border-red-600 rounded p-3 mb-4 text-red-300 text-sm">
          {error}
        </div>
      )}

      <p className="text-gray-400 text-sm mb-4">
        Export your audit results in your preferred format:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <button
          onClick={() => handleGenerateReport('pdf')}
          disabled={generating}
          className="bg-red-600 hover:bg-red-500 disabled:bg-gray-600 text-white font-bold py-3 px-4 rounded transition-all duration-200 flex items-center justify-center gap-2"
        >
          <FiDownload /> PDF Report
        </button>

        <button
          onClick={() => handleGenerateReport('html')}
          disabled={generating}
          className="bg-blue-600 hover:bg-blue-500 disabled:bg-gray-600 text-white font-bold py-3 px-4 rounded transition-all duration-200 flex items-center justify-center gap-2"
        >
          <FiDownload /> HTML Report
        </button>

        <button
          onClick={() => handleGenerateReport('json')}
          disabled={generating}
          className="bg-green-600 hover:bg-green-500 disabled:bg-gray-600 text-white font-bold py-3 px-4 rounded transition-all duration-200 flex items-center justify-center gap-2"
        >
          <FiDownload /> JSON Report
        </button>
      </div>

      <div className="mt-4 p-3 bg-blue-950 border border-blue-600 rounded text-blue-300 text-xs">
        <p>
          📋 Reports include: Configuration details, metrics, charts, security
          findings, and legal disclaimers.
        </p>
      </div>
    </div>
  );
}

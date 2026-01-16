/**
 * Dashboard Component - Results and Analytics
 */

import React, { useMemo } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { formatDuration } from '../utils/helpers';

export default function Dashboard({ auditData, sessionConfig }) {
  if (!auditData) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400">No audit data to display</p>
      </div>
    );
  }

  const results = auditData.results || {};
  const timeline = results.attemptTimeline || [];
  const usernameStats = results.usernameStats || {};

  // Process timeline data for chart
  const timelineChartData = useMemo(() => {
    return timeline.slice(0, 100).map((item, idx) => ({
      time: idx,
      success: item.success || 0,
    }));
  }, [timeline]);

  // Process username stats
  const usernameChartData = useMemo(() => {
    return Object.entries(usernameStats).map(([username, stats]) => ({
      name: username,
      attempts: stats.totalAttempts,
      successful: stats.successful,
    }));
  }, [usernameStats]);

  // Success vs failure ratio
  const successRatio = [
    {
      name: 'Successful',
      value: results.successfulGuesses || 0,
      color: '#10b981',
    },
    {
      name: 'Failed',
      value: results.failedAttempts || 0,
      color: '#ef4444',
    },
  ].filter((item) => item.value > 0);

  const successRate = (
    ((results.successfulGuesses || 0) / Math.max(results.totalAttempts, 1)) *
    100
  ).toFixed(2);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-cyan-400 mb-2">
          📊 Results Dashboard
        </h2>
        <p className="text-gray-400">
          Complete analysis of password audit session
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gray-900 border-2 border-green-500 rounded-lg p-6 shadow-lg shadow-green-500/20">
          <p className="text-gray-400 text-sm mb-2">Status</p>
          <p className={`text-3xl font-bold ${
            results.cracked ? 'text-red-400' : 'text-green-400'
          }`}>
            {results.cracked ? '❌ CRACKED' : '✓ SECURE'}
          </p>
        </div>

        <div className="bg-gray-900 border-2 border-cyan-500 rounded-lg p-6 shadow-lg shadow-cyan-500/20">
          <p className="text-gray-400 text-sm mb-2">Total Attempts</p>
          <p className="text-3xl font-bold text-cyan-400">
            {results.totalAttempts || 0}
          </p>
        </div>

        <div className="bg-gray-900 border-2 border-yellow-500 rounded-lg p-6 shadow-lg shadow-yellow-500/20">
          <p className="text-gray-400 text-sm mb-2">Success Rate</p>
          <p className="text-3xl font-bold text-yellow-400">{successRate}%</p>
        </div>

        <div className="bg-gray-900 border-2 border-purple-500 rounded-lg p-6 shadow-lg shadow-purple-500/20">
          <p className="text-gray-400 text-sm mb-2">Duration</p>
          <p className="text-3xl font-bold text-purple-400">
            {results.crackTime
              ? formatDuration(results.crackTime)
              : 'Ongoing'}
          </p>
        </div>
      </div>

      {/* Cracked Password Alert */}
      {results.cracked && (
        <div className="bg-red-950 border-2 border-red-600 rounded-lg p-6 shadow-lg shadow-red-600/30">
          <h3 className="text-red-400 font-bold text-lg mb-2">⚠️ PASSWORD CRACKED</h3>
          <p className="text-red-300 mb-3">The audit successfully cracked the password:</p>
          <div className="bg-black bg-opacity-50 rounded p-4 border border-red-600 font-mono text-lg text-red-400 break-all">
            {results.foundPassword}
          </div>
          <p className="text-red-300 text-sm mt-3">
            This password was vulnerable to dictionary/brute-force attacks. 
            Implement stronger password policies immediately.
          </p>
        </div>
      )}

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attempts Over Time */}
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
          <h3 className="text-green-400 font-bold mb-4">Attempts Over Time</h3>
          {timelineChartData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={timelineChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                <XAxis stroke="#999" />
                <YAxis stroke="#999" />
                <Tooltip
                  contentStyle={{ background: '#1a1a2e', border: '1px solid #00ff00' }}
                  labelStyle={{ color: '#00ff00' }}
                />
                <Line
                  type="monotone"
                  dataKey="success"
                  stroke="#10b981"
                  dot={false}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-gray-500 text-center py-20">No data</p>
          )}
        </div>

        {/* Success vs Failure */}
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
          <h3 className="text-green-400 font-bold mb-4">Success vs Failure</h3>
          {successRatio.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={successRatio}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {successRatio.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: '#1a1a2e', border: '1px solid #00ff00' }}
                  labelStyle={{ color: '#00ff00' }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-gray-500 text-center py-20">No data</p>
          )}
        </div>

        {/* Attempts Per Username */}
        {usernameChartData.length > 0 && (
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 lg:col-span-2">
            <h3 className="text-green-400 font-bold mb-4">Attempts Per Username</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={usernameChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                <XAxis stroke="#999" dataKey="name" />
                <YAxis stroke="#999" />
                <Tooltip
                  contentStyle={{ background: '#1a1a2e', border: '1px solid #00ff00' }}
                  labelStyle={{ color: '#00ff00' }}
                />
                <Legend wrapperStyle={{ color: '#00ff00' }} />
                <Bar dataKey="attempts" fill="#06b6d4" />
                <Bar dataKey="successful" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Detailed Statistics */}
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
        <h3 className="text-green-400 font-bold mb-4">📈 Detailed Statistics</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
          <div>
            <p className="text-gray-500">Total Attempts</p>
            <p className="text-cyan-400 text-xl font-bold">
              {results.totalAttempts || 0}
            </p>
          </div>
          <div>
            <p className="text-gray-500">Successful Guesses</p>
            <p className="text-green-400 text-xl font-bold">
              {results.successfulGuesses || 0}
            </p>
          </div>
          <div>
            <p className="text-gray-500">Failed Attempts</p>
            <p className="text-red-400 text-xl font-bold">
              {results.failedAttempts || 0}
            </p>
          </div>
          <div>
            <p className="text-gray-500">Success Rate</p>
            <p className="text-yellow-400 text-xl font-bold">{successRate}%</p>
          </div>
          <div>
            <p className="text-gray-500">Wordlist Size</p>
            <p className="text-purple-400 text-xl font-bold">
              {sessionConfig?.passwordWordlist?.length || 0}
            </p>
          </div>
          <div>
            <p className="text-gray-500">Usernames Tested</p>
            <p className="text-orange-400 text-xl font-bold">
              {sessionConfig?.usernames?.length || 1}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

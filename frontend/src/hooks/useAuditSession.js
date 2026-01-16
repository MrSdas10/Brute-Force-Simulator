import { useState, useCallback } from 'react';

/**
 * Hook for managing audit session state
 */
export const useAuditSession = () => {
  const [sessionId, setSessionId] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState({
    totalAttempts: 0,
    successfulGuesses: 0,
    failedAttempts: 0,
  });
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const startSession = useCallback((id) => {
    setSessionId(id);
    setIsRunning(true);
    setError(null);
  }, []);

  const updateProgress = useCallback((data) => {
    setProgress(data);
  }, []);

  const endSession = useCallback((resultData) => {
    setIsRunning(false);
    setResults(resultData);
  }, []);

  const resetSession = useCallback(() => {
    setSessionId(null);
    setIsRunning(false);
    setProgress({
      totalAttempts: 0,
      successfulGuesses: 0,
      failedAttempts: 0,
    });
    setResults(null);
    setError(null);
  }, []);

  const setSessionError = useCallback((err) => {
    setError(err);
    setIsRunning(false);
  }, []);

  return {
    sessionId,
    isRunning,
    progress,
    results,
    error,
    startSession,
    updateProgress,
    endSession,
    resetSession,
    setSessionError,
  };
};

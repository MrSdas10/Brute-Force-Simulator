/**
 * Helper utilities for frontend
 */

export const downloadFile = (blob, filename) => {
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  window.URL.revokeObjectURL(url);
  document.body.removeChild(a);
};

export const formatBytes = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
};

export const formatDuration = (seconds) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  
  if (hours > 0) return `${hours}h ${minutes}m ${secs}s`;
  if (minutes > 0) return `${minutes}m ${secs}s`;
  return `${secs}s`;
};

export const getPasswordStrengthColor = (strength) => {
  switch (strength) {
    case 'Weak':
      return 'text-red-500';
    case 'Fair':
      return 'text-yellow-500';
    case 'Good':
      return 'text-blue-500';
    case 'Excellent':
      return 'text-green-500';
    default:
      return 'text-gray-400';
  }
};

export const generateMockWordlist = (count = 100) => {
  const adjectives = ['happy', 'blue', 'red', 'big', 'small', 'fast', 'slow'];
  const nouns = ['dog', 'cat', 'tree', 'house', 'car', 'bike', 'ball'];
  
  const wordlist = [];
  for (let i = 0; i < count; i++) {
    const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
    const noun = nouns[Math.floor(Math.random() * nouns.length)];
    const num = Math.floor(Math.random() * 1000);
    wordlist.push(`${adj}${noun}${num}`);
  }
  return wordlist;
};

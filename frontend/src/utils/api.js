import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 300000,
});

// Audit APIs
export const auditAPI = {
  simulateAudit: (data) => apiClient.post('/audit/simulate', data),
  getAuditStatus: (sessionId) => apiClient.get(`/audit/status/${sessionId}`),
  stopAudit: (sessionId) => apiClient.post(`/audit/stop/${sessionId}`),
  getAuditResults: (sessionId) => apiClient.get(`/audit/results/${sessionId}`),
};

// File APIs
export const fileAPI = {
  uploadAndAudit: (formData) =>
    apiClient.post('/file/upload-and-audit', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  verifyPassword: (data) => apiClient.post('/file/verify-password', data),
  getFileAuditStatus: (auditId) => apiClient.get(`/file/audit-status/${auditId}`),
};

// Report APIs
export const reportAPI = {
  generatePDF: (data) =>
    apiClient.post('/report/generate-pdf', data, {
      responseType: 'blob',
    }),
  generateHTML: (data) =>
    apiClient.post('/report/generate-html', data, {
      responseType: 'blob',
    }),
  generateJSON: (data) => apiClient.post('/report/generate-json', data),
};

export default apiClient;

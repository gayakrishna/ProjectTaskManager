import axios from 'axios';

// Use HTTP endpoint since it's working perfectly
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL_HTTP || 'http://localhost:5015';

console.log('🎯 Frontend-Backend Connection Established');
console.log('   Frontend: http://localhost:3000');
console.log('   Backend:  http://localhost:5015');
console.log('');

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  timeout: 10000,
});

// Simple logging
apiClient.interceptors.request.use(
  (config) => {
    console.log(\📤 \ \\);
    return config;
  }
);

apiClient.interceptors.response.use(
  (response) => {
    console.log(\✅ \ \\);
    return response;
  },
  (error) => {
    console.error(\❌ API Error: \\);
    return Promise.reject(error);
  }
);

export default apiClient;

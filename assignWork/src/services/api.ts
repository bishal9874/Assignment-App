import axios from 'axios';

// 1. Create Axios Instance
const API = axios.create({
  baseURL: 'http://localhost:5001/api/assignments',
});

// 2. Request Interceptor (Injects Credentials)
API.interceptors.request.use((req) => {
  const user = JSON.parse(localStorage.getItem('faculty') || '{}');

  // Only attach credentials if they exist
  if (user.username && user.password) {
    // If it's a FormData request (File Upload), we don't touch the body
    // If it's a standard JSON request (Faculty actions), we inject auth
    if (!(req.data instanceof FormData)) {
      req.data = { ...req.data, username: user.username, password: user.password };
    }
  }
  return req;
});

// 3. Export API Functions
export const uploadAssignment = (formData: FormData) => API.post('/upload', formData);
export const facultyLogin = (creds: any) => API.post('/faculty/login', creds);
export const browseAssignments = (params: any) => API.get('/browse', { params });

// Permission Management
export const togglePermission = (data: any) => API.post('/permission', data);
export const getAllPermissions = () => API.post('/permissions', {});
export const deletePermission = (id: string) => API.delete(`/permission/${id}`);

export default API;
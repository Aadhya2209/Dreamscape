const BASE_URL = 'http://localhost:5000/api';

const getToken = () => localStorage.getItem('ds_token');

const headers = () => ({
  'Content-Type': 'application/json',
  ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {})
});

// Auth
export const loginUser = async (email: string, password: string) => {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
};

export const registerUser = async (name: string, email: string, password: string) => {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({ name, email, password })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
};

// User Profile
export const fetchUserProfile = async () => {
  const res = await fetch(`${BASE_URL}/user/profile`, { headers: headers() });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
};

export const updateUserProfile = async (name: string, email: string, avatar?: string) => {
  const res = await fetch(`${BASE_URL}/user/profile`, {
    method: 'PUT',
    headers: headers(),
    body: JSON.stringify({ name, email, avatar })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
};

// Dreams
export const fetchDreams = async () => {
  const res = await fetch(`${BASE_URL}/dreams`, { headers: headers() });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data.dreams;
};

export const createDream = async (dream: any) => {
  const res = await fetch(`${BASE_URL}/dreams`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify(dream)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data.dream;
};

export const deleteDream = async (id: number) => {
  const res = await fetch(`${BASE_URL}/dreams/${id}`, {
    method: 'DELETE',
    headers: headers()
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
};

// Sleep Logs
export const fetchSleepLogs = async () => {
  const res = await fetch(`${BASE_URL}/sleep`, { headers: headers() });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data.logs;
};

export const createSleepLog = async (log: any) => {
  const res = await fetch(`${BASE_URL}/sleep`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify(log)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data.log;
};

export const deleteSleepLog = async (id: number) => {
  const res = await fetch(`${BASE_URL}/sleep/${id}`, {
    method: 'DELETE',
    headers: headers()
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
};
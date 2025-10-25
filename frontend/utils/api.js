export const API_BASE = "http://localhost:5000/api";

// ---------------- Helper ----------------
const getAuthHeader = (token) => ({
  "Authorization": `Bearer ${token}`,
  "Content-Type": "application/json"
});

// ---------------- Auth ----------------
export const loginUser = async (email, password) => {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });
  return res.json();
};

export const registerUser = async (name, email, password, role = "student") => {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password, role })
  });
  return res.json();
};

// ---------------- Assignments ----------------
export const getAssignments = async (token) => {
  const res = await fetch(`${API_BASE}/assignments`, {
    headers: getAuthHeader(token)
  });
  return res.json();
};

export const createAssignment = async (assignmentData, token) => {
  const res = await fetch(`${API_BASE}/assignments`, {
    method: "POST",
    headers: getAuthHeader(token),
    body: JSON.stringify(assignmentData)
  });
  return res.json();
};

// ---------------- Groups ----------------
export const getGroupByUser = async (user_id, token) => {
  const res = await fetch(`${API_BASE}/groups/${user_id}`, {
    headers: getAuthHeader(token)
  });
  return res.json();
};

export const createGroup = async (name, token) => {
  const res = await fetch(`${API_BASE}/groups`, {
    method: "POST",
    headers: getAuthHeader(token),
    body: JSON.stringify({ name })
  });
  return res.json();
};

// ---------------- Submissions ----------------
export const getSubmissions = async (token) => {
  const res = await fetch(`${API_BASE}/submissions`, {
    headers: getAuthHeader(token)
  });
  return res.json();
};

export const confirmSubmission = async (assignment_id, group_id, confirmed, token) => {
  const res = await fetch(`${API_BASE}/submissions/confirm`, {
    method: "POST",
    headers: getAuthHeader(token),
    body: JSON.stringify({ assignment_id, group_id, confirmed })
  });
  return res.json();
};

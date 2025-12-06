import axios from "axios";

const API_BASE_URL = "http://localhost:5000"; // your backend URL

function getAuthHeaders(token) {
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
}

// LOGIN
export async function loginUser(email, password) {
  const res = await axios.post(`${API_BASE_URL}/api/auth/login`, {
    email,
    password,
  });
  return res.data; // { token }
}

// 🔹 REGISTER (NEW)
export async function registerUser(name, email, password) {
  const res = await axios.post(`${API_BASE_URL}/api/auth/register`, {
    name,
    email,
    password,
  });
  return res.data; // e.g. { message: "User created" } or { token }
}

// REMOTE ACCESS ON/OFF
export async function setRemoteAccess(token, enabled) {
  return axios.post(
    `${API_BASE_URL}/api/car/remote-access`,
    { enabled },
    getAuthHeaders(token)
  );
}

// GET LAST 10 TELEMETRY RECORDS
export async function fetchLastTelemetry(token) {
  const res = await axios.get(
    `${API_BASE_URL}/api/car/telemetry?limit=10`,
    getAuthHeaders(token)
  );
  return res.data;
}

// SEND MOVE COMMAND
export async function sendMoveCommand(token, direction) {
  return axios.post(
    `${API_BASE_URL}/api/car/move`,
    { direction },
    getAuthHeaders(token)
  );
}

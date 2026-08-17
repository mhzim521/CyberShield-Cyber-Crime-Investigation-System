export function getUser() {
  try {
    const raw = localStorage.getItem("cybershield_user");
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.error("Failed to read user:", error);
    return null;
  }
}

// Accepts the API response: { success, token, user }
export function saveAuth(data) {
  if (!data?.token || !data?.user) {
    throw new Error("Invalid authentication response");
  }
  localStorage.setItem("cybershield_token", data.token);
  localStorage.setItem("cybershield_user", JSON.stringify(data.user));
}

export function setAuth(token, user) {
  localStorage.setItem("cybershield_token", token);
  localStorage.setItem("cybershield_user", JSON.stringify(user));
}

export function logout() {
  localStorage.removeItem("cybershield_token");
  localStorage.removeItem("cybershield_user");
  window.location.href = "/login";
}

export function clearAuth() {
  localStorage.removeItem("cybershield_token");
  localStorage.removeItem("cybershield_user");
}

export function isAuthenticated() {
  return Boolean(localStorage.getItem("cybershield_token") && getUser());
}

const SESSION_KEY = "meet_session_user";

export function getSessionUser() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setSessionUser(user) {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

export function clearSessionUser() {
  sessionStorage.removeItem(SESSION_KEY);
}

const isAuthPage =
  window.location.pathname.endsWith("/") ||
  window.location.pathname.endsWith("/index.html");

if (!isAuthPage && !getSessionUser()) {
  window.location.replace("index.html");
}s

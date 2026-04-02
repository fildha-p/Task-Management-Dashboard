export const authStorageKey = "task-management-auth";

export function getStoredAuthState() {
  if (typeof window === "undefined") {
    return false;
  }

  return window.localStorage.getItem(authStorageKey) === "true";
}

export function persistAuthState(isLoggedIn: boolean) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(authStorageKey, String(isLoggedIn));
}

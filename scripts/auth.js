/**
 * Checks if a user is currently logged in by looking for an auth token.
 * @returns {boolean} - True if the user is logged in, false otherwise.
 */
export function isLoggedIn() {
  return !!localStorage.getItem('authToken');
}

/**
 * Handles user logout by removing the auth token and redirecting to the login page.
 */
export function logout() {
  localStorage.removeItem('authToken');
  window.location.href = 'login.html';
}

/**
 * Gets the email of the logged-in user from the JWT.
 * Note: This is a simple decoding for demonstration. In a real app,
 * you would handle token expiration and validation more robustly.
 * @returns {string|null} - The user's email or null if not logged in.
 */
export function getUserEmail() {
  const token = localStorage.getItem('authToken');
  if (!token) {
    return null;
  }
  try {
    // The user information is in the second part of the JWT (the payload).
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.email;
  } catch (error) {
    console.error('Failed to decode token:', error);
    return null;
  }
}

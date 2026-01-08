document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('login-form');
  const errorMessageDiv = document.getElementById('error-message');

  loginForm.addEventListener('submit', async (event) => {
    // Prevent the default form submission behavior.
    event.preventDefault();

    // Clear any previous error messages.
    errorMessageDiv.textContent = '';

    // Get the email and password from the form inputs.
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
      // Send a POST request to the backend login endpoint.
      const response = await fetch('http://localhost:3000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const result = await response.json();

      if (response.ok) {
        // If login is successful, save the token to localStorage.
        localStorage.setItem('authToken', result.token);
        alert("login successfully");
        // Redirect to the main amazon page.
        window.location.href = 'amazon.html';
      } else {
        // If there's an error (e.g., invalid credentials), display the message.
        errorMessageDiv.textContent = result.message || 'An error occurred.';
      }
    } catch (error) {
      // Handle network errors or other issues with the fetch request.
      console.error('Login failed:', error);
      errorMessageDiv.textContent = 'Could not connect to the server. Please try again later.';
    }
  });
});

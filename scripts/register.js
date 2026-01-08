document.addEventListener('DOMContentLoaded', () => {
  const registerForm = document.getElementById('register-form');
  const errorMessageDiv = document.getElementById('error-message');

  registerForm.addEventListener('submit', async (event) => {
    // Prevent the default form submission behavior.
    event.preventDefault();

    // Clear any previous error messages.
    errorMessageDiv.textContent = '';

    // Get the email and password from the form inputs.
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
      // Send a POST request to the backend registration endpoint.
      const response = await fetch('http://localhost:3000/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const result = await response.json();

      if (response.ok) {
        // If registration is successful, redirect to the login page.
        window.location.href = 'login.html';
        alert("sign up successfully");
      } else {
        // If there's an error, display the message from the server.
        errorMessageDiv.textContent = result.message || 'An error occurred.';
      }
    } catch (error) {
      // Handle network errors or other issues with the fetch request.
      console.error('Registration failed:', error);
      errorMessageDiv.textContent = 'Could not connect to the server. Please try again later.';
    }
  });
});

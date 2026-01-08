// Import necessary libraries
import express from 'express';
import mysql from 'mysql2';
import cors from 'cors';
import bcrypt from 'bcryptjs'; // For hashing passwords
import jwt from 'jsonwebtoken'; // For creating session tokens

// Initialize the Express application
const app = express();
const port = 3000;

// Middleware setup
app.use(cors());
app.use(express.json());

// --- Database Connection ---
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root', // IMPORTANT: Replace with your MySQL username
  password: 'aryaman@123', // IMPORTANT: Replace with your MySQL password
  database: 'amazon_clone'
});

db.connect((err) => {
  if (err) {
    console.error('Error connecting to the database:', err);
    return;
  }
  console.log('Successfully connected to the MySQL database.');
});

// Start the server
app.listen(port, () => {
  console.log(`Server is listening on http://localhost:${port}`);
});


// --- API Endpoints ---

// 1. REGISTRATION ENDPOINT
app.post('/api/register', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if email and password are provided
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    // Hash the password before storing it. 10 is the "salt round" - a measure of complexity.
    const hashedPassword = await bcrypt.hash(password, 10);

    // SQL query to insert the new user into the database
    const sql = 'INSERT INTO users (email, password) VALUES (?, ?)';
    db.query(sql, [email, hashedPassword], (err, result) => {
      if (err) {
        // Handle potential errors, like a duplicate email
        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(409).json({ message: 'Email already exists.' });
        }
        console.error('Database error:', err);
        return res.status(500).json({ message: 'Internal server error.' });
      }
      res.status(201).json({ message: 'User registered successfully!' });
    });
  } catch (error) {
    console.error('Server error during registration:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

// 2. LOGIN ENDPOINT
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  // SQL query to find the user by email
  const sql = 'SELECT * FROM users WHERE email = ?';
  db.query(sql, [email], async (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Internal server error.' });
    }

    // Check if a user with that email was found
    if (results.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const user = results[0];

    // Compare the provided password with the hashed password from the database
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    // If passwords match, create a JSON Web Token (JWT)
    // This token will be sent to the front-end to manage the user's session.
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      'mynameissakshampathakamazon', // IMPORTANT: Replace with a long, random secret string
      { expiresIn: '1h' } // The token will expire in 1 hour
    );

    res.status(200).json({ message: 'Login successful!', token });
  });
});



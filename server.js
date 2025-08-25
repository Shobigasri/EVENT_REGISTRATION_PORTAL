const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory data store
const registrations = [];

// Routes
app.post('/register', (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: 'Name and email are required.' });
  }

  registrations.push({ name, email });
  console.log('Current registrations:', registrations);

  res.json({ message: 'Registration successful!' });
});

// Optional: Get all registrations
app.get('/registrations', (req, res) => {
  res.json(registrations);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
// Add this GET route for '/'
app.get('/', (req, res) => {
  res.send('Event Registration Backend is running.');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});


const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware configuration
app.use(cors());
app.use(express.json()); // Allows our server to read incoming JSON requests

// Basic Health Check Route
app.get('/api/health', (req, res) => {
    res.json({ status: 'healthy', message: 'Jira Clone API is fully operational' });
});

// Start listening for requests
app.listen(PORT, () => {
    console.log(`🚀 Jira backend server running smoothly on port ${PORT}`);
});

require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Nexora API is running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});



// server/index.js — add this near the top with your other requires
const userRoutes = require('./routes/users');

// add this after app.use(express.json())
app.use('/api/users', userRoutes);
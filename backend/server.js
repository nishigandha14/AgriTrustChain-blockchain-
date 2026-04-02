const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Backend running 🚀');
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);
const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/agritrust')
.then(() => console.log('MongoDB Connected'))
.catch(err => console.log(err));
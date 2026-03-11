require('dotenv').config();

const express = require('express');
const db = require('./config/db');
const cors = require('cors');
const app = express();
app.use(cors({
  origin: 'http://localhost:3000',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');



app.use(express.json());

db(); // database connection


// Routes
app.use('/auth', authRoutes);
app.use('/users', userRoutes);


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server started at port number...", PORT);
});
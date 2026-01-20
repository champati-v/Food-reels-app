//File to create a server
const express = require('express');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/auth.routes');
const foodRoutes = require('./routes/food.routes');

const app = express();

//Middleware to parse JSON requests (helps to read req.body)
app.use(express.json());
//Middleware to parse cookies
app.use(cookieParser());

app.get('/', (req, res) => {
    res.send('Hello World!');  
});

//user routes
app.use('/api/auth', authRoutes);

//food routes
app.use('/api/food', foodRoutes);

module.exports = app;
//File to start server
const app = require('./src/app');
const connectDB = require('./src/db/db');
require('dotenv').config();

//Connect to MongoDB Database
connectDB();

//Start the server
app.listen(5000, () => {
    console.log("server is running on port 5000")
});
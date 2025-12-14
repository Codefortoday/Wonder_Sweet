const express = require('express');
const app = express();
const mongoDB = require("./config/db");
const dotenv = require('dotenv');

const cors = require('cors');   // Import CORS package
const port = process.env.PORT || 5000;

dotenv.config();
mongoDB(); // Connect to MongoDB
app.use(cors()); // Enable CORS for all routes
app.get('/', (req, res) => {
  res.send('Server is running');
});
app.use(express.json())
app.use(cors());
app.use('/api',require("./routes/authRoutes"))
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});



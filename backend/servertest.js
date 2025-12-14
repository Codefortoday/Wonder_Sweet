const express = require('express');
const app = express();
const dotenv = require('dotenv');
const cors = require('cors');
dotenv.config();

app.use(express.json());
app.use(cors()); 

app.get('/', (req, res) => {
  res.send('Server is running');
});
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'Active', 
        time: new Date().toISOString() 
    });
});
module.exports = app;
if (require.main === module) {
    const port = process.env.PORT || 5000;
    // mongoDB(); // Connect DB here
    app.listen(port, () => {
        console.log(`Server running on port ${port}`);
    });
}
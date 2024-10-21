import express from 'express';

const app = express();

// Middleware to parse JSON requests
app.use(express.json());

// Basic route to confirm the server is running
app.get('/', (req, res) => {
    res.send('Express server is running!');
});

// Start the server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

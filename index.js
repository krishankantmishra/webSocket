import express from "express";

const app = express();
const PORT = 3000;

// Use express json middleware
app.use(express.json());

// Check route
app.get('/check', (req, res) => {
  res.json({ message: 'Server is running!' });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const express = require('express');
const app = express();
app.use(express.json());

const PORT = 5001;

// Sample GET
app.get('/api/users', (req, res) => {
  res.json([{ id: 1, name: 'Mahek' }]);
});

// Sample POST
app.post('/api/users', (req, res) => {
  const user = req.body;
  res.status(201).json({ message: 'User created', user });
});

app.listen(PORT, () => {
  console.log(`User service running on port ${PORT}`);
});

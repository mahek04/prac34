const express = require('express');
const app = express();
const PORT = process.env.PORT || 8080;

// Optional middleware
app.use(express.json());

app.get('/', (req, res) => {
  res.send('API Gateway is running');
});

// Your other proxy or route setup here...

app.listen(PORT, () => {
  console.log(`Gateway is listening on port ${PORT}`);
});

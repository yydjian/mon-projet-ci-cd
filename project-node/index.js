const express = require('express');
const app = express();
app.use(express.json()); // pour parser le JSON

// Route GET simple
app.get('/ping', (req, res) => res.json({ message: 'pong' }));

// ✅ Route POST
app.post('/echo', (req, res) => {
  const data = req.body;
  res.json({ received: data });
});

app.listen(3000, '0.0.0.0', () => console.log('API Node.js running on port 3000'));


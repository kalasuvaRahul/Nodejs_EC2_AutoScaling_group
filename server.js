const express = require('express');
const app = express();
const port = 3000;

// Simple API
app.get('/', (req, res) => {
  res.send('Hello from EC2 Instance!');
});

// Heavy CPU endpoint to trigger Auto Scaling
app.get('/load', (req, res) => {
  const start = Date.now();
  // CPU-intensive task (e.g., prime number calculation)
  while (Date.now() - start < 20000) { // 20 seconds load
    let num = 0;
    for (let i = 0; i < 1e7; i++) {
      num += Math.sqrt(i);
    }
  }
  res.send('High CPU load generated!');
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

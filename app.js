const express = require('express');
const app = express();
app.get('/run', (req, res) => {
  res.send('Safe execution');
});

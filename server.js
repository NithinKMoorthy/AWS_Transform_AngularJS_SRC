var express = require('express');
var path = require('path');
var app = express();

app.use(express.static(path.join(__dirname)));

app.get('*', function(req, res) {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(3000, function() {
  console.log('Frontend server running at http://localhost:3000');
});

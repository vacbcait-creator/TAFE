require('dotenv').config();

const express = require('express');
const app = express();
app.set('view engine', 'ejs');
app.use(express.static('public/css/'));
const blogRoute = require('./routes/blogroutes');
const db = require('./model');

app.use('', blogRoute);

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});

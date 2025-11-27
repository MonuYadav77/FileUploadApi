const express = require('express');
const app = express();
const uploadRouter = require('./uploadRoute')

app.use('/api',uploadRouter);

module.exports = app;
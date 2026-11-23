// // console.log("JavaScript Connected!");
// // server.mjs
// import { createServer } from 'node:http';

const express = require('express');
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World2!')
})


app.get('/about', (req, res) => {
  res.send('Hello About us!')
})

app.get('/contact', (req, res) => {
  res.send('Hello Contact me!')
})

app.get('/blog', (req, res) => {
  res.send('Hello Blog!')
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
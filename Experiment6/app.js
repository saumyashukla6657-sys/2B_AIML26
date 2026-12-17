
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

app.get('/', (req, res) => {
    fs.readFile(path.join(__dirname, 'views/home.html'), 'utf8',
    (err, data) => {
        if (err) return res.status(500).send('Error');
        res.send(data);
    });
});

app.get('/about', (req, res) => {
    fs.readFile(path.join(__dirname, 'views/about.html'), 'utf8',
    (err, data) => {
        if (err) return res.status(500).send('Error');
        res.send(data);
    });
});

app.get('/contact', (req, res) => {
    fs.readFile(path.join(__dirname, 'views/contact.html'), 'utf8',
    (err, data) => {
        if (err) return res.status(500).send('Error');
        res.send(data);
    });
});

app.listen(3001, () => {
    console.log('Server running at http://localhost:3001');
});

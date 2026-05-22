const express = require('express');
const app = express();

// FIXED MENU (STRING)
const menu = `
    <a href="/">Home</a> |
    <a href="/about">About</a> |
    <a href="/contact">Contact</a>
    <hr>
`;

// HOME
app.get("/", (req, res) => {
    res.send(`
        ${menu}
        <h1>Home Page</h1>
    `);
});

// ABOUT
app.get("/about", (req, res) => {
    res.send(`
        ${menu}
        <h1>About Page</h1>
    `);
});

// CONTACT
app.get("/contact", (req, res) => {
    res.send(`
        ${menu}
        <h1>Contact Page</h1>
    `);
});

// 404 PAGE (FIXED)
app.get("/", (req, res) => {
    res.send(`
        ${menu}
        <h1>404 Page Not Found</h1>
    `);
});

const HOST = '127.0.0.1';
const PORT = 3000;

app.listen(PORT, HOST, () => {
    console.log(`Server running at http://${HOST}:${PORT}`);
});
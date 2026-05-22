const http = require('http');
const url = require('url');



const server = http.createServer((req, res) => {

    const parsedUrl = url.parse(req.url, true);

    res.writeHead(200, { 'Content-Type': 'text/html' });
      res.write(`
        <h2>My Website</h2>

        <a href="/">Home</a> |
        <a href="/about">About</a> |
        <a href="/contact">Contact</a>

        <hr>
    `);

        if (req.url === '/') {
        res.write("Home Page");
    }

    else if (req.url === '/about') {
        res.write("About Page");
    }

    else if (req.url === '/contact') {
        res.write("Contact Page");
    }

    else {
        res.write("404 Page Not Found");
    }

    res.end();

});
const HOST = '127.0.0.1';
const PORT = 3000;

server.listen(PORT, HOST, () => {
    console.log(`Server running at http://${HOST}:${PORT}`);
});
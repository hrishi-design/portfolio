const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8000;

const server = http.createServer((req, res) => {
    // Default to index.html
    let filePath = req.url === '/' ? '/index.html' : req.url;
    filePath = path.join(__dirname, filePath);

    // Prevent directory traversal
    const realPath = fs.realpathSync(path.dirname(filePath));
    if (!realPath.startsWith(__dirname)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
    }

    // Get file extension
    const ext = path.extname(filePath);

    // Set appropriate content types
    const contentTypes = {
        '.html': 'text/html; charset=UTF-8',
        '.css': 'text/css',
        '.js': 'text/javascript',
        '.json': 'application/json',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.gif': 'image/gif',
        '.svg': 'image/svg+xml',
        '.ico': 'image/x-icon'
    };

    const contentType = contentTypes[ext] || 'text/plain';

    // Read and serve file
    fs.readFile(filePath, (err, content) => {
        if (err) {
            // Serve index.html for SPA routing
            if (fs.existsSync(path.join(__dirname, 'index.html'))) {
                fs.readFile(path.join(__dirname, 'index.html'), (err, content) => {
                    res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8' });
                    res.end(content, 'utf-8');
                });
            } else {
                res.writeHead(404);
                res.end('File Not Found!');
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
});

server.listen(PORT, () => {
    console.log(`🚀 Portfolio website running at http://localhost:${PORT}/`);
    console.log(`Press CTRL+C to stop server`);
});

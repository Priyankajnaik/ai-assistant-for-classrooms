const http = require('http');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const PORT = 3000;

const server = http.createServer((req, res) => {
    if (req.url === '/' || req.url === '/index.html') {
        let html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf-8');
        
        // Inject the API key from environment variable
        const apiKey = process.env.GOOGLE_API_KEY || '';
        console.log(`Injecting API Key: ${apiKey ? 'Key present (' + apiKey.substring(0, 10) + '...)' : 'NO KEY FOUND'}`);
        
        const injection = `<script>
            window.__api_key = "${apiKey}";
            console.log('API Key loaded from server:', window.__api_key ? 'Present' : 'Missing');
        </script>`;
        
        // Insert before the closing </head> tag
        html = html.replace('</head>', injection + '</head>');
        
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(html);
    } else {
        res.writeHead(404);
        res.end('Not Found');
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`API Key configured: ${process.env.GOOGLE_API_KEY ? 'Yes' : 'No (using default)'}`);
});

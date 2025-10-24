
const express = require('express');
const app = express();
const PORT = 3000;

// Обробка кореневого шляху - повертаємо HTML
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Hello World</title>
            <style>
                body { 
                    font-family: Arial, sans-serif; 
                    text-align: center; 
                    margin-top: 100px;
                    background-color: #f0f0f0;
                }
                h1 { 
                    color: #333; 
                    font-size: 48px;
                }
            </style>
        </head>
        <body>
            <h1>Hello World!</h1>
            <p>Node.js server is working! 🎉</p>
            <p>Current time: ${new Date().toLocaleString()}</p>
        </body>
        </html>
    `);
});

// API endpoint що повертає JSON
app.get('/api', (req, res) => {
    res.json({ 
        message: 'API is working!',
        timestamp: new Date().toISOString()
    });
});

// Запускаємо сервер
app.listen(PORT, '0.0.0.0', () => {
    console.log('Server running on port ' + PORT);
});

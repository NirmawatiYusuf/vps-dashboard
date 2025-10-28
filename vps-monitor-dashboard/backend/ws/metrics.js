const WebSocket = require('ws');
const system = require('../services/system');
const jwt = require('jsonwebtoken');

const wss = new WebSocket.Server({ noServer: true });

wss.on('connection', (ws, req) => {
    const token = req.url.split('?token=')[1];
    
    if (!token) {
        ws.close();
        return;
    }

    jwt.verify(token, process.env.JWT_SECRET, (err) => {
        if (err) {
            ws.close();
            return;
        }

        const sendMetrics = setInterval(async () => {
            const metrics = await system.getMetrics();
            ws.send(JSON.stringify(metrics));
        }, 1000);

        ws.on('close', () => {
            clearInterval(sendMetrics);
        });
    });
});

module.exports = {
    wss
};
const WebSocket = require('ws');
const { exec } = require('child_process');
const jwt = require('jsonwebtoken');
const { spawn } = require('node-pty');

const wss = new WebSocket.Server({ noServer: true });

wss.on('connection', (ws, req) => {
    const token = req.url.split('token=')[1];
    if (!token) {
        ws.close();
        return;
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            ws.close();
            return;
        }

        const ssh = spawn('ssh', ['user@hostname']); // Replace with actual SSH user and hostname
        ws.on('message', (message) => {
            ssh.write(message);
        });

        ssh.on('data', (data) => {
            ws.send(data.toString());
        });

        ssh.on('exit', () => {
            ws.close();
        });

        ws.on('close', () => {
            ssh.kill();
        });
    });
});

module.exports = wss;
const express = require('express');
const path = require('path');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const jwt = require('jsonwebtoken');
const fs = require('fs');
const http = require('http');
const url = require('url');

require('dotenv').config();

const authRouter = require('./routes/auth');
const metricsRouter = require('./routes/metrics');
const authMiddleware = require('./middleware/auth');
const si = require('systeminformation');
const WebSocket = require('ws');
const { Client: SSHClient } = require('ssh2');
const pty = require('node-pty');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('combined'));

// rate limit for login route (configured in auth route too, but safe here)
const loginLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false
});

app.use('/api/auth', loginLimiter, authRouter);
app.use('/api/metrics', authMiddleware, metricsRouter);

// Serve frontend build
const frontendBuildPath = path.join(__dirname, '..', 'frontend', 'build');
if (fs.existsSync(frontendBuildPath)) {
  app.use(express.static(frontendBuildPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(frontendBuildPath, 'index.html'));
  });
}

const server = http.createServer(app);

// WebSocket server
const wss = new WebSocket.Server({ noServer: true });

function verifyToken(token) {
  try {
    const secret = process.env.JWT_SECRET || 'secret';
    return jwt.verify(token, secret);
  } catch (err) {
    return null;
  }
}

async function gatherMetrics() {
  const cpu = await si.currentLoad();
  const mem = await si.mem();
  const fsSize = await si.fsSize();
  const time = await si.time();                // <-- gunakan hasil await
  const osInfo = await si.osInfo();
  const uptime = time.uptime || process.uptime(); // <-- perbaikan

  // aggregate disk used/size
  const disks = fsSize.map(d => ({
    fs: d.fs,
    used: d.used,
    size: d.size,
    use: d.use
  }));

  return {
    cpu: Math.round(cpu.currentload * 100) / 100,
    ram: {
      total: mem.total,
      used: mem.total - mem.available,
      free: mem.available
    },
    disks,
    uptime,
    hostname: osInfo.hostname || require('os').hostname(),
    timestamp: Date.now()
  };
}

server.on('upgrade', function upgrade(request, socket, head) {
  const { pathname, query } = url.parse(request.url, true);

  // Expect token in query param
  const token = query && query.token;
  const payload = verifyToken(token);

  if (!payload) {
    socket.write('HTTP/1.1 401 Unauthorized\r\n\r\n');
    socket.destroy();
    return;
  }

  if (pathname === '/ws/metrics' || pathname === '/ws/ssh') {
    wss.handleUpgrade(request, socket, head, function done(ws) {
      ws.authPayload = payload;
      wss.emit('connection', ws, request);
    });
  } else {
    socket.write('HTTP/1.1 404 Not Found\r\n\r\n');
    socket.destroy();
  }
});

wss.on('connection', async function connection(ws, req) {
  const { pathname } = url.parse(req.url);
  if (pathname === '/ws/metrics') {
    // send metrics every 1 second
    let sendInterval = setInterval(async () => {
      try {
        const metrics = await gatherMetrics();
        ws.send(JSON.stringify({ type: 'metrics', data: metrics }));
      } catch (err) {
        // ignore
      }
    }, 1000);

    ws.on('close', () => {
      clearInterval(sendInterval);
    });

  } else if (pathname === '/ws/ssh') {
    // Start SSH connection server-side and proxy I/O
    const useSsh = (process.env.SSH_USE_SSH || 'false') === 'true';
    if (useSsh && process.env.SSH_HOST) {
      // ...existing code...
    } else {
      // Fallback: spawn local pty
      const shell = process.env.SHELL || '/bin/bash';
      const ptyProcess = pty.spawn(shell, [], {
        name: 'xterm-color',
        cols: 80,
        rows: 24,
        cwd: process.env.HOME,
        env: process.env
      });

      // use node-pty event API correctly
      ptyProcess.on('data', (data) => {
        try { ws.send(data); } catch (e) {}
      });

      ws.on('message', (msg) => {
        // ensure string is written
        try { ptyProcess.write(typeof msg === 'string' ? msg : Buffer.from(msg).toString()); } catch (e) {}
      });

      ws.on('close', () => {
        try { ptyProcess.kill(); } catch (e) {}
      });
    }
  } else {
    ws.close();
  }
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`API: http://0.0.0.0:${PORT}/api`);
});
const express = require('express');
const si = require('systeminformation');
const router = express.Router();

async function gatherMetrics() {
  const cpu = await si.currentLoad();
  const mem = await si.mem();
  const fsSize = await si.fsSize();
  const osInfo = await si.osInfo();
  const time = await si.time(); // <-- await and use

  return {
    cpu: Math.round(cpu.currentload * 100) / 100,
    ram: {
      total: mem.total,
      used: mem.total - mem.available
    },
    disks: fsSize.map(d => ({ fs: d.fs, used: d.used, size: d.size, use: d.use })),
    uptime: time.uptime, // <-- perbaikan
    hostname: osInfo.hostname || require('os').hostname(),
    timestamp: Date.now()
  };
}

router.get('/', async (req, res) => {
  try {
    const metrics = await gatherMetrics();
    res.json(metrics);
  } catch (err) {
    res.status(500).json({ message: 'Failed to gather metrics', error: err.message });
  }
});

module.exports = router;
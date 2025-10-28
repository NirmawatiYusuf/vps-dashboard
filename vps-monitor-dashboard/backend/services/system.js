const system = require('systeminformation');

const getSystemMetrics = async () => {
    try {
        const cpu = await system.cpu();
        const memory = await system.mem();
        const disk = await system.fsSize();
        const uptime = await system.time();
        const hostname = await system.hostname();

        return {
            cpu: {
                usage: cpu.load,
                cores: cpu.cores,
                model: cpu.manufacturer + ' ' + cpu.brand,
            },
            memory: {
                total: memory.total,
                used: memory.used,
                free: memory.free,
            },
            disk: disk.map(d => ({
                filesystem: d.fs,
                size: d.size,
                used: d.used,
                available: d.available,
            })),
            uptime: uptime.uptime,
            hostname: hostname,
        };
    } catch (error) {
        console.error('Error retrieving system metrics:', error);
        throw error;
    }
};

module.exports = {
    getSystemMetrics,
};
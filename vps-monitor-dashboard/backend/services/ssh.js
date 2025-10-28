const { Client } = require('ssh2');

class SSHService {
    constructor() {
        this.conn = new Client();
    }

    connect(config) {
        return new Promise((resolve, reject) => {
            this.conn.on('ready', () => {
                resolve(this.conn);
            }).connect(config);
        });
    }

    execCommand(command) {
        return new Promise((resolve, reject) => {
            this.conn.exec(command, (err, stream) => {
                if (err) return reject(err);
                let output = '';
                stream.on('close', (code, signal) => {
                    resolve(output);
                }).on('data', (data) => {
                    output += data;
                }).stderr.on('data', (data) => {
                    reject(data);
                });
            });
        });
    }

    end() {
        this.conn.end();
    }
}

module.exports = new SSHService();
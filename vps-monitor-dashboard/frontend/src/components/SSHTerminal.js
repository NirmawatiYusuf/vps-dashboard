import React, { useEffect, useRef } from 'react';
import { io } from 'socket.io-client';

const SSHTerminal = ({ token }) => {
    const terminalRef = useRef(null);
    const socketRef = useRef(null);

    useEffect(() => {
        // Initialize the terminal
        const terminal = new Terminal();
        terminal.open(terminalRef.current);
        terminal.write('Connecting to SSH...\r\n');

        // Connect to the WebSocket for SSH
        socketRef.current = io('ws://localhost:3000/ws/ssh', {
            query: { token },
        });

        socketRef.current.on('connect', () => {
            terminal.write('Connected to SSH.\r\n');
        });

        socketRef.current.on('output', (data) => {
            terminal.write(data);
        });

        terminal.onData((data) => {
            socketRef.current.emit('input', data);
        });

        return () => {
            socketRef.current.disconnect();
        };
    }, [token]);

    return <div ref={terminalRef} className="h-full"></div>;
};

export default SSHTerminal;
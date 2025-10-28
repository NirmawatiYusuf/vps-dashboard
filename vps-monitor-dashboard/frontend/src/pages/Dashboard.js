import React, { useEffect, useState } from 'react';
import MetricCard from '../components/MetricCard';
import PreviewWebsite from '../components/PreviewWebsite';
import SSHTerminal from '../components/SSHTerminal';
import { useNavigate } from 'react-router-dom';
import { getMetrics } from '../api/api';
import { connectWebSocket } from '../services/websocket';

const Dashboard = () => {
    const [metrics, setMetrics] = useState({ cpu: 0, ram: { used: 0, total: 0 }, disk: { used: 0, total: 0 } });
    const [isAuthenticated, setIsAuthenticated] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const token = sessionStorage.getItem('token');
        if (!token) {
            setIsAuthenticated(false);
            navigate('/login');
            return;
        }

        const ws = connectWebSocket(token, setMetrics);

        return () => {
            ws.close();
        };
    }, [navigate]);

    if (!isAuthenticated) {
        return null;
    }

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <MetricCard title="CPU Usage" value={`${metrics.cpu}%`} />
                <MetricCard title="RAM Usage" value={`${metrics.ram.used} GB / ${metrics.ram.total} GB`} />
                <MetricCard title="Disk Usage" value={`${metrics.disk.used} GB / ${metrics.disk.total} GB`} />
            </div>
            <div className="mb-4">
                <h2 className="text-xl font-semibold">Preview Website</h2>
                <PreviewWebsite />
            </div>
            <div>
                <h2 className="text-xl font-semibold">SSH Terminal</h2>
                <SSHTerminal />
            </div>
        </div>
    );
};

export default Dashboard;
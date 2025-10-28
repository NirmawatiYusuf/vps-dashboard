import React from 'react';
import { Link, useHistory } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
    const history = useHistory();

    const handleLogout = () => {
        onLogout();
        history.push('/login');
    };

    return (
        <nav className="bg-gray-800 p-4 flex justify-between items-center">
            <div className="text-white text-lg">VPS Monitoring Dashboard</div>
            <div className="flex items-center">
                <span className="text-white mr-4">{user.email}</span>
                <span className="text-white mr-4">{new Date().toLocaleString()}</span>
                <button 
                    onClick={handleLogout} 
                    className="bg-red-500 text-white px-4 py-2 rounded"
                >
                    Logout
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
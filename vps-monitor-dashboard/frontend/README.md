# Frontend VPS Monitoring Dashboard

This project is a fullstack application for monitoring a Virtual Private Server (VPS) in real-time. It consists of a React frontend and a Node.js backend, allowing users to view system metrics and interact with the server via an SSH terminal.

## Project Structure

```
vps-monitor-dashboard
├── backend
│   ├── server.js
│   ├── package.json
│   ├── .env
│   ├── routes
│   │   ├── auth.js
│   │   └── metrics.js
│   ├── middleware
│   │   └── auth.js
│   ├── ws
│   │   ├── metrics.js
│   │   └── ssh.js
│   ├── services
│   │   ├── system.js
│   │   └── ssh.js
│   └── README.md
├── frontend
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── public
│   │   └── index.html
│   ├── src
│   │   ├── index.js
│   │   ├── App.js
│   │   ├── index.css
│   │   ├── api
│   │   │   └── api.js
│   │   ├── services
│   │   │   └── websocket.js
│   │   ├── pages
│   │   │   ├── Login.js
│   │   │   └── Dashboard.js
│   │   ├── components
│   │   │   ├── Navbar.js
│   │   │   ├── MetricCard.js
│   │   │   ├── PreviewWebsite.js
│   │   │   └── SSHTerminal.js
│   │   └── routes.js
│   └── README.md
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm (Node Package Manager)
- A VPS with SSH access

### Installation

1. Clone the repository:

   ```
   git clone <repository-url>
   cd vps-monitor-dashboard
   ```

2. Navigate to the backend directory and install dependencies:

   ```
   cd backend
   npm install
   ```

3. Set up environment variables in the `.env` file. You can use the provided `.env.example` as a reference.

4. Navigate to the frontend directory and install dependencies:

   ```
   cd ../frontend
   npm install
   ```

### Running the Application

1. Start the backend server:

   ```
   cd backend
   node server.js
   ```

2. Start the frontend application:

   ```
   cd ../frontend
   npm start
   ```

3. Open your browser and navigate to `http://localhost:3000` to access the dashboard.

### Features

- **Real-time Metrics**: View CPU, RAM, and Disk usage in real-time.
- **SSH Terminal**: Access an interactive SSH terminal directly from the dashboard.
- **User Authentication**: Secure login using JWT tokens.

### Technologies Used

- **Frontend**: React, Tailwind CSS
- **Backend**: Node.js, Express, WebSocket, systeminformation library
- **Database**: None (data is fetched directly from the VPS)

### Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

### License

This project is licensed under the MIT License. See the LICENSE file for details.
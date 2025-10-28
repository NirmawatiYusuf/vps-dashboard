# VPS Monitoring Dashboard

This project is a fullstack application for monitoring a Virtual Private Server (VPS) in real-time. It consists of a backend built with Node.js and Express, and a frontend developed using React. The application retrieves system metrics directly from the VPS and displays them on a dashboard.

## Project Structure

```
vps-monitor-dashboard
├── backend
│   ├── server.js          # Entry point for the backend application
│   ├── package.json       # Backend dependencies and scripts
│   ├── .env               # Environment variables
│   ├── routes             # Contains route handlers
│   │   ├── auth.js        # Authentication routes
│   │   └── metrics.js     # Metrics routes
│   ├── middleware         # Middleware for authentication
│   │   └── auth.js        # JWT validation middleware
│   ├── ws                 # WebSocket handlers
│   │   ├── metrics.js     # WebSocket for real-time metrics
│   │   └── ssh.js         # WebSocket for SSH terminal
│   ├── services           # Service functions
│   │   ├── system.js      # System information retrieval
│   │   └── ssh.js         # SSH connection management
│   └── README.md          # Documentation for the backend
├── frontend
│   ├── package.json       # Frontend dependencies and scripts
│   ├── tailwind.config.js  # Tailwind CSS configuration
│   ├── postcss.config.js   # PostCSS configuration
│   ├── public
│   │   └── index.html     # Main HTML file for the React app
│   ├── src
│   │   ├── index.js       # Entry point for the React application
│   │   ├── App.js         # Main application component
│   │   ├── index.css      # Global styles
│   │   ├── api
│   │   │   └── api.js     # API calls to the backend
│   │   ├── services
│   │   │   └── websocket.js # WebSocket management
│   │   ├── pages
│   │   │   ├── Login.js   # Login component
│   │   │   └── Dashboard.js # Dashboard component
│   │   ├── components
│   │   │   ├── Navbar.js   # Navbar component
│   │   │   ├── MetricCard.js # Metric card component
│   │   │   ├── PreviewWebsite.js # Preview website component
│   │   │   └── SSHTerminal.js # SSH terminal component
│   │   └── routes.js      # Routing configuration
│   └── README.md          # Documentation for the frontend
├── .gitignore             # Git ignore file
└── README.md              # General project documentation
```

## Features

- **Real-time Metrics**: Monitor CPU, RAM, and Disk usage in real-time.
- **User Authentication**: Secure login using JWT tokens.
- **SSH Terminal**: Interactive terminal for SSH access.
- **Responsive Design**: Built with Tailwind CSS for a clean and modern UI.

## Getting Started

### Prerequisites

- Node.js
- npm
- Access to a VPS

### Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd vps-monitor-dashboard
   ```

2. Set up the backend:
   - Navigate to the backend directory:
     ```
     cd backend
     ```
   - Install dependencies:
     ```
     npm install
     ```
   - Create a `.env` file and configure your environment variables.

3. Set up the frontend:
   - Navigate to the frontend directory:
     ```
     cd ../frontend
     ```
   - Install dependencies:
     ```
     npm install
     ```

### Running the Application

1. Start the backend server:
   ```
   cd backend
   node server.js
   ```

2. Build and serve the frontend:
   ```
   cd ../frontend
   npm run build
   ```

3. Access the application at `http://<your-vps-ip>:3000`.

## License

This project is licensed under the MIT License.
# Backend VPS Monitoring Dashboard

This is the backend for the VPS Monitoring Dashboard project, which provides real-time monitoring of system metrics such as CPU, RAM, and Disk usage. The backend is built using Node.js and Express, and it communicates with the frontend built in React.

## Features

- User authentication with JWT
- Real-time metrics using WebSocket
- Secure SSH terminal access
- RESTful API for metrics retrieval

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (Node package manager)

### Installation

1. Clone the repository:

   ```
   git clone <repository-url>
   cd vps-monitor-dashboard/backend
   ```

2. Install the dependencies:

   ```
   npm install
   ```

3. Create a `.env` file in the backend directory and add the following environment variables:

   ```
   JWT_SECRET=your_jwt_secret
   ```

### Running the Application

To start the backend server, run:

```
node server.js
```

The server will run on `http://localhost:3000`.

### API Endpoints

- **POST** `/api/auth/login`: Authenticate user and return JWT token.
- **GET** `/api/metrics`: Retrieve real-time system metrics (CPU, RAM, Disk, uptime, hostname).

### WebSocket Endpoints

- **/ws/metrics**: Stream real-time metrics data every second.
- **/ws/ssh**: Interactive SSH terminal access.

### Middleware

- JWT authentication middleware is used to secure API and WebSocket endpoints.

### Security

- Helmet is used for securing HTTP headers.
- CORS is enabled for cross-origin requests.
- Rate limiting is implemented for login attempts.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.
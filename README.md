# SyncWave — Scalable Real-Time Chat Platform

SyncWave is a production-ready, full-stack real-time communication platform built with a focus on scalability, security, and premium user experience. It features a distributed architecture using Redis Pub/Sub for WebSocket synchronization, a robust Node.js backend, and a stunning Next.js frontend.

## 🚀 Features

- **Global Theme Support**: Seamless switching between stunning Dark and Light modes with customizable accent colors.
- **Message Status tracking**: Real-time feedback (Sending/Sent) for every message sent.
- **Real-Time Messaging**: Instant communication powered by Socket.IO and Redis.

## 🛠️ Tech Stack

- **Frontend**: Next.js 16 (App Router), Tailwind CSS v4, Framer Motion, Zustand, Lucide React.
- **Backend**: Node.js, Express, Socket.IO, Redis, MongoDB, Mongoose.

## 📦 Getting Started

### Prerequisites

- Node.js (v20+)
- Docker & Docker Compose
- MongoDB Atlas (or local MongoDB)
- Redis

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/shriyam052003/syncwave-realtime-chat.git
   cd syncwave-realtime-chat
   ```

2. **Backend Setup**:
   ```bash
   cd server
   npm install
   # Create .env file based on .env.example
   npm run dev
   ```

3. **Frontend Setup**:
   ```bash
   cd client
   npm install
   # Create .env.local
   npm run dev
   ```

4. **Run with Docker**:
   ```bash
   docker-compose up --build
   ```

## 🏗️ Architecture

SyncWave uses a **stateless backend** architecture. When a user sends a message, it is published to a Redis channel. All active backend instances subscribed to that channel receive the message and push it to the relevant connected clients via WebSockets. This ensures that the platform can scale to millions of users across multiple servers.

## 🛡️ Security

- **JWT Authentication**: Secure stateless session management.
- **Password Hashing**: Bcrypt with salt rounds for high security.
- **Rate Limiting**: Protection against brute-force and DDoS attacks.
- **Environment Variables**: Sensitive data is never hardcoded.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

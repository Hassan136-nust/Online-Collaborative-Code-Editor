# Collaborative Code Editor

A real-time collaborative code editor built with React, Monaco Editor, and Yjs for seamless multi-user editing experiences.

## Features

- **Real-time Collaboration**: Multiple users can edit code simultaneously with live cursor tracking
- **Monaco Editor**: Powered by the same editor that powers VS Code
- **User Awareness**: See who's online and their cursor positions with color-coded indicators
- **WebSocket Communication**: Fast and reliable real-time synchronization using Socket.IO
- **CRDT Technology**: Conflict-free replicated data types (Yjs) ensure consistent state across all clients
- **Responsive UI**: Clean, modern interface with user management sidebar
- **Docker Support**: Easy deployment with containerization

## Tech Stack

### Frontend
- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **Monaco Editor** - Code editor component
- **Yjs** - CRDT library for real-time collaboration
- **y-monaco** - Monaco Editor binding for Yjs
- **y-socket.io** - Socket.IO connector for Yjs
- **Tailwind CSS** - Styling

### Backend
- **Node.js** - Runtime environment
- **Express** - Web server framework
- **Socket.IO** - WebSocket library for real-time communication
- **Yjs** - CRDT synchronization

## Project Structure

```
.
├── Backend/
│   ├── server.js           # Express + Socket.IO server
│   ├── package.json
│   └── public/             # Built frontend assets (generated)
├── Frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── App.jsx     # Main application component
│   │   │   └── App.css
│   │   └── main.jsx
│   ├── public/
│   ├── package.json
│   └── vite.config.js
├── dockerfile              # Multi-stage Docker build
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 20 or higher
- npm or yarn

### Local Development

#### 1. Install Backend Dependencies

```bash
cd Backend
npm install
```

#### 2. Install Frontend Dependencies

```bash
cd Frontend
npm install
```

#### 3. Start Backend Server

```bash
cd Backend
npm run dev
```

The server will start on `http://localhost:3000`

#### 4. Start Frontend Development Server

```bash
cd Frontend
npm run dev
```

The frontend will start on `http://localhost:5173` (or another port if 5173 is busy)

#### 5. Open in Browser

Navigate to the frontend URL and enter a username to join the collaborative session.

### Production Build

#### Build Frontend

```bash
cd Frontend
npm run build
```

The built files will be in `Frontend/dist/`

#### Copy Frontend Build to Backend

```bash
cp -r Frontend/dist/* Backend/public/
```

#### Start Production Server

```bash
cd Backend
npm start
```

Access the application at `http://localhost:3000`

## Docker Deployment

### Build Docker Image

```bash
docker build -t collaborative-editor .
```

### Run Container

```bash
docker run -p 3000:3000 collaborative-editor
```

Access the application at `http://localhost:3000`

## How It Works

1. **User Authentication**: Users enter a username to join the session
2. **WebSocket Connection**: Client establishes Socket.IO connection to the server
3. **Yjs Document**: A shared Yjs document is created and synchronized across all clients
4. **Monaco Binding**: The Monaco editor is bound to the Yjs document for real-time updates
5. **Awareness Protocol**: User presence and cursor positions are shared via Yjs awareness
6. **CRDT Synchronization**: All edits are merged conflict-free using Yjs CRDT algorithms

## API Endpoints

- `GET /health` - Health check endpoint
- `GET /` - Serves the frontend application

## Configuration

### Backend Port

The backend server runs on port 3000 by default. To change this, modify `server.js`:

```javascript
httpServer.listen(YOUR_PORT, () => {
    console.log(`Server running on ${YOUR_PORT}`);
});
```

### Frontend API URL

The frontend connects to `http://localhost:3000` by default. To change this, modify the SocketIOProvider URL in `Frontend/src/app/App.jsx`:

```javascript
const provider = new SocketIOProvider(
    "YOUR_BACKEND_URL",
    "my-roomname",
    ydoc,
    { autoConnect: true }
);
```

## Scripts

### Backend

- `npm run dev` - Start development server with nodemon (auto-restart)
- `npm start` - Start production server

### Frontend

- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

ISC

## Acknowledgments

- [Yjs](https://github.com/yjs/yjs) - CRDT framework
- [Monaco Editor](https://microsoft.github.io/monaco-editor/) - Code editor
- [Socket.IO](https://socket.io/) - Real-time communication

# Text Sharing - Real-time Collaborative Editor

A simple real-time text sharing application where multiple users can see and type together in the same text area.

## Features

- **Real-time synchronization**: Changes are instantly visible to all connected users
- **Multiple users**: Support for unlimited concurrent users
- **Simple interface**: Clean and intuitive design
- **Connection status**: Visual indicator showing connection state
- **Cursor preservation**: Your cursor position is maintained during updates

## Technology Stack

- **Backend**: Node.js with Express and Socket.IO
- **Frontend**: HTML + JavaScript
- **Real-time Communication**: WebSocket (via Socket.IO)

## Installation

1. Install dependencies:
```bash
npm install
```

## Usage

1. Start the server:
```bash
npm start
```

2. Open your browser and navigate to:
```
http://localhost:3000
```

3. To test collaborative editing:
   - Open the same URL in multiple browser tabs, OR
   - Share the URL with others on the same network

4. Start typing - all connected users will see your changes in real-time!

## How It Works

- The server maintains a single shared text state
- When a user connects, they receive the current text
- When any user types, the change is sent to the server
- The server broadcasts the change to all other connected users
- The frontend preserves cursor position to avoid disrupting the typing experience

## Configuration

The server runs on port 3000 by default. You can change this by setting the `PORT` environment variable:

```bash
PORT=8080 npm start
```


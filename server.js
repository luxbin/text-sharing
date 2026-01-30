const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, 'public')));

// Store the current shared text
let sharedText = '';

// Handle WebSocket connections
io.on('connection', (socket) => {
  console.log('New user connected:', socket.id);

  // Send current text to the newly connected user
  socket.emit('text-update', sharedText);

  // Listen for text changes from clients
  socket.on('text-change', (newText) => {
    sharedText = newText;
    // Broadcast the change to all other connected clients
    socket.broadcast.emit('text-update', newText);
  });

  // Handle disconnection
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

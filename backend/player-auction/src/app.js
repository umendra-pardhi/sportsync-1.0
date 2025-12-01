const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const apiRoutes = require('./routes/api');
const auctionSocket = require('./sockets/auctionSocket');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Routes
app.use('/api', apiRoutes);

// Socket.IO integration
auctionSocket(io);

// Export the server for use in server.js
module.exports = { app, server };
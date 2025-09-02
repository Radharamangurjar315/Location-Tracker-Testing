import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { Server } from 'socket.io';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Set view engine
app.set('view engine', 'ejs');

// Serve static files from "public"
app.use(express.static(path.join(__dirname, 'public')));

//Handle io request
io.on('connection', (socket) => {
  socket.on('send-location', (data) => {
    io.emit('receive-location', { id: socket.id, ...data });
  });
  socket.on('disconnect', () => {
    io.emit('user-disconnected', socket.id);
  });
});

// Routes
app.get('/', (req, res) => {
  res.render('index');
});
const PORT = process.env.PORT;
// Start server
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

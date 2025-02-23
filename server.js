import express from 'express';
import { Server } from 'socket.io';
import { createServer } from 'http';
import twilio from 'twilio';

const app = express();
const httpServer = createServer(app);

// Initialize Twilio client
const twilioClient = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

app.use(express.json());

// Twilio token generation endpoint
app.post('/api/twilio-token', async (req, res) => {
  try {
    const { identity, roomName } = req.body;
    const token = new twilio.jwt.AccessToken(
      process.env.TWILIO_ACCOUNT_SID,
      process.env.TWILIO_API_KEY,
      process.env.TWILIO_API_SECRET
    );

    token.identity = identity;
    const videoGrant = new twilio.jwt.AccessToken.VideoGrant({
      room: roomName,
    });
    token.addGrant(videoGrant);

    res.json({ token: token.toJwt() });
  } catch (error) {
    console.error('Error generating Twilio token:', error);
    res.status(500).json({ error: 'Failed to generate token' });
  }
});

// Agora token generation endpoint
app.post('/api/agora-token', async (req, res) => {
  try {
    const { channelName, uid } = req.body;
    // Here you would implement Agora token generation
    // This is a placeholder - you'll need to implement the actual token generation
    res.json({ token: 'agora-token-placeholder' });
  } catch (error) {
    console.error('Error generating Agora token:', error);
    res.status(500).json({ error: 'Failed to generate token' });
  }
});

const io = new Server(httpServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  socket.on('authenticate', (userId) => {
    socket.userId = userId;
    socket.join(`user:${userId}`);
    console.log(`User ${userId} authenticated`);
  });

  socket.on('private-message', ({ to, message }) => {
    io.to(`user:${to}`).emit('private-message', {
      from: socket.userId,
      message
    });
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3001;
httpServer.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
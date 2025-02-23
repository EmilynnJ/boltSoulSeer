import { io } from 'socket.io-client';

if (!import.meta.env.VITE_SOCKET_URL) {
  throw new Error('Missing environment variable: VITE_SOCKET_URL');
}

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL;

export const socket = io(SOCKET_URL, {
  autoConnect: false,
  reconnection: true,
  reconnectionAttempts: 5,
  reconnectionDelay: 1000,
  transports: ['websocket', 'polling'],
  timeout: 10000
});

socket.on('connect_error', (error) => {
  console.error('Socket connection error:', error);
});

socket.on('error', (error) => {
  console.error('Socket error:', error);
});

export const connectSocket = (userId: string) => {
  try {
    socket.auth = { userId };
    socket.connect();
  } catch (error) {
    console.error('Error connecting socket:', error);
  }
};

export const disconnectSocket = () => {
  try {
    socket.disconnect();
  } catch (error) {
    console.error('Error disconnecting socket:', error);
  }
};
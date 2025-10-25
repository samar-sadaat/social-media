import { io } from "socket.io-client";

const SOCKET_URL = "https://social-media-backend-yq8s.onrender.com";

const socket = io(SOCKET_URL, {
  transports: ["websocket"],
  reconnection: true,
  reconnectionAttempts: 5,
  reconnectionDelay: 1000,
});


export default socket;
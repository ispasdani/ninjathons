Build a messaging app: users sign up, join rooms, chat in real time, and send direct messages, with unread counts so they know where the new messages are.

## Real time

HTTP is request and response: the server can't push a message to a browser that didn't ask. **WebSockets** keep a connection open in both directions. **Socket.IO** builds on them with reconnection, rooms and fallbacks:

```js
import { Server } from "socket.io";
const io = new Server(httpServer, { cors: { origin: config.CLIENT_ORIGIN, credentials: true } });

io.use(authenticateSocket); // check the session or token on connect

io.on("connection", (socket) => {
  socket.on("join", (room) => socket.join(room));
  socket.on("message", async ({ room, text }) => {
    const msg = await saveMessage(socket.data.userId, room, text); // validate and store first
    io.to(room).emit("message", msg);                              // then broadcast
  });
});
```

Always store a message in the database before broadcasting it, so a user who was offline still sees it later. Use the REST API for history (`GET /rooms/:id/messages?before=…`) and sockets only for new events.

## Part 1: the state (checked)

The exercise checks the core state: joining and leaving rooms, posting, direct messages that both people share, opening a conversation (which marks it read), and the inbox of unread counts. Track, for each user and conversation, how far they've read; unread is the difference.

## Part 2: the app

1. Prisma schema: users, rooms, memberships (with `lastReadMessageId`), messages, and DM conversations (a room with exactly two members works well).
2. REST endpoints for sign-up, login, rooms, members and message history.
3. Socket.IO for live messages, typing indicators and online status.
4. A React front end: a sidebar of conversations with unread badges, a message list that loads older messages on scroll, and a composer.

## Things to get right

- **Authorisation on every event**: a socket can emit anything; check the user belongs to the room before saving or broadcasting.
- **Escaping**: render messages as text, never HTML.
- **Rate limits**: stop one user flooding a room.

## Stretch goals

- Read receipts, reactions, and message editing with an "edited" mark.
- Image messages, reusing your file-uploader work.

## Hint

Store, for each (user, conversation) pair, how many messages they've read. Unread is the conversation's length minus that.

## Hint

In the real app, Socket.IO (or WebSockets) pushes each new message to the members who are online; this state is what it reads from and writes to.

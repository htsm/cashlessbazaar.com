
import { Server } from 'socket.io';

import { env } from '../config/env.js';
import { verifyUserAccessToken } from '../services/jwt.js';
import { executeQuery } from '../services/mysql-services.js';

let io = null;

const userRoom = (userId) => `user:${userId}`;

const allowedOrigins = [
  ...env.clientUrls,
  ...env.adminClientUrls,
];

export const getIO = () => io;

const getConversationParticipants = async (conversationId) => {
  const rows = await executeQuery(
    'SELECT buyer_id, seller_id FROM conversations WHERE id = ? LIMIT 1',
    [conversationId],
  );

  if (!rows.length) return null;

  return [...new Set([rows[0].buyer_id, rows[0].seller_id])];
};

const getConversationForUser = async (conversationId, userId) => {
  const rows = await executeQuery(
    `SELECT id, listing_id, buyer_id, seller_id
     FROM conversations
     WHERE id = ? AND (buyer_id = ? OR seller_id = ?)
     LIMIT 1`,
    [conversationId, userId, userId],
  );

  return rows[0] || null;
};

export const emitToConversation = async (
  conversationId,
  event,
  payload,
  options = {},
) => {
  if (!io) return;

  const participants = await getConversationParticipants(conversationId);

  if (!participants || !participants.length) return;

  let emitter = io.to(participants.map(userRoom));

  if (options.except) {
    emitter = emitter.except(options.except);
  }

  emitter.emit(event, payload);
};

export const emitToUser = (userId, event, payload) => {
  if (!io) return;

  io.to(userRoom(userId)).emit(event, payload);
};

const fetchMessageById = async (messageId) => {
  const rows = await executeQuery(
    `SELECT m.*, u.name AS sender_name
     FROM messages m
     JOIN users u ON u.id = m.sender_id
     WHERE m.id = ?
     LIMIT 1`,
    [messageId],
  );

  return rows[0] || null;
};

const authenticateSocket = async (socket, next) => {
  try {
    const header = socket.handshake.headers?.authorization || '';

    const bearerToken = header.startsWith('Bearer ')
      ? header.slice(7).trim()
      : null;

    const token = socket.handshake.auth?.token || bearerToken;

    if (!token) {
      return next(new Error('Authentication required.'));
    }

    let payload;

    try {
      payload = verifyUserAccessToken(token);
    } catch {
      return next(new Error('Invalid or expired access token.'));
    }

    const users = await executeQuery(
      `SELECT id, name, mobile, status
       FROM users
       WHERE id = ? AND deleted_at IS NULL
       LIMIT 1`,
      [payload.sub],
    );

    if (!users.length) {
      return next(new Error('User account not found.'));
    }

    if (users[0].status !== 'active') {
      return next(new Error('Your account is not active.'));
    }

    socket.user = {
      id: users[0].id,
      name: users[0].name,
      mobile: users[0].mobile,
    };

    return next();
  } catch (error) {
    return next(
      new Error(error.message || 'Socket authentication failed.'),
    );
  }
};

const registerChatHandlers = (socket) => {
  const userId = socket.user.id;

  socket.on('conversation:join', async (conversationId, ack) => {
    try {
      const convId = Number(conversationId);

      const conversation = await getConversationForUser(
        convId,
        userId,
      );

      if (!conversation) {
        if (typeof ack === 'function') {
          ack({
            ok: false,
            message: 'Conversation not found.',
          });
        }

        return;
      }

      if (typeof ack === 'function') {
        ack({
          ok: true,
          data: conversation,
        });
      }
    } catch (error) {
      if (typeof ack === 'function') {
        ack({
          ok: false,
          message: error.message || 'Could not join conversation.',
        });
      }
    }
  });

  socket.on('message:send', async (payload, ack) => {
    try {
      const convId = Number(payload?.conversationId);
      const body = String(payload?.body || '').trim();

      if (!convId || !body) {
        if (typeof ack === 'function') {
          ack({
            ok: false,
            message: 'Conversation and message body are required.',
          });
        }

        return;
      }

      const conversation = await getConversationForUser(
        convId,
        userId,
      );

      if (!conversation) {
        if (typeof ack === 'function') {
          ack({
            ok: false,
            message: 'Conversation not found.',
          });
        }

        return;
      }

      const result = await executeQuery(
        `INSERT INTO messages
         (conversation_id, sender_id, type, body)
         VALUES (?, ?, 'text', ?)`,
        [convId, userId, body],
      );

      await executeQuery(
        'UPDATE conversations SET last_message_at = NOW() WHERE id = ?',
        [convId],
      );

      const message = await fetchMessageById(result.insertId);

      await emitToConversation(
        convId,
        'message:new',
        message,
      );

      await emitToConversation(
        convId,
        'conversation:updated',
        { conversation_id: convId },
      );

      if (typeof ack === 'function') {
        ack({
          ok: true,
          data: message,
        });
      }
    } catch (error) {
      console.error('Socket message:send error:', error.message);

      if (typeof ack === 'function') {
        ack({
          ok: false,
          message: error.message || 'Could not send message.',
        });
      }
    }
  });

  socket.on('typing:start', async (payload) => {
    try {
      const convId = Number(payload?.conversationId);

      if (!convId) return;

      const conversation = await getConversationForUser(
        convId,
        userId,
      );

      if (!conversation) return;

      await emitToConversation(
        convId,
        'typing:update',
        {
          conversation_id: convId,
          user_id: userId,
          name: socket.user.name,
          is_typing: true,
        },
        { except: socket.id },
      );
    } catch (error) {
      console.error('Socket typing:start error:', error.message);
    }
  });

  socket.on('typing:stop', async (payload) => {
    try {
      const convId = Number(payload?.conversationId);

      if (!convId) return;

      const conversation = await getConversationForUser(
        convId,
        userId,
      );

      if (!conversation) return;

      await emitToConversation(
        convId,
        'typing:update',
        {
          conversation_id: convId,
          user_id: userId,
          name: socket.user.name,
          is_typing: false,
        },
        { except: socket.id },
      );
    } catch (error) {
      console.error('Socket typing:stop error:', error.message);
    }
  });
};

export const initSocket = (httpServer) => {
  io = new Server(httpServer, {
    cors: {
      origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
          return callback(null, true);
        }

        return callback(new Error('Not allowed by Socket.IO CORS'));
      },
      credentials: true,
    },
  });

  io.use(authenticateSocket);

  io.on('connection', (socket) => {
    console.log(`Socket connected: User ${socket.user.id}`);

    socket.join(userRoom(socket.user.id));

    registerChatHandlers(socket);

    socket.on('disconnect', (reason) => {
      console.log(
        `Socket disconnected: User ${socket.user.id}`,
        reason,
      );
    });
  });

  return io;
};

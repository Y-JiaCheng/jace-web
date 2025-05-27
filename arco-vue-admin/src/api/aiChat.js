import mockChatSessions from '../../mock/aiChat';

/**
 * @description Get all chat sessions (admin/overview)
 * @returns {Promise<Array>}
 */
export const getAllChatSessions = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockChatSessions);
    }, 450); // Simulate network delay
  });
};

/**
 * @description Get chat sessions for a specific user
 * @param {number} userId
 * @returns {Promise<Array>}
 */
export const getUserChatSessions = (userId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const sessions = mockChatSessions.filter(session => session.userId === userId);
      resolve(sessions);
    }, 300);
  });
};

/**
 * @description Get a specific chat session by its ID
 * @param {string} sessionId
 * @returns {Promise<Object|null>}
 */
export const getChatSessionById = (sessionId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const session = mockChatSessions.find(s => s.id === sessionId);
      resolve(session || null);
    }, 200);
  });
};

/**
 * @description Post a new message to a chat session
 * @param {string} sessionId
 * @param {Object} messageData - e.g., { type: 'user', text: 'Hello' }
 * @returns {Promise<Object|null>} - Returns the updated session
 */
export const postMessageToSession = (sessionId, messageData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const sessionIndex = mockChatSessions.findIndex(s => s.id === sessionId);
      if (sessionIndex !== -1) {
        const newMessage = {
          ...messageData,
          timestamp: new Date().toISOString(),
        };
        mockChatSessions[sessionIndex].messages.push(newMessage);
        // Simulate an AI response for user messages
        if (messageData.type === 'user') {
          mockChatSessions[sessionIndex].messages.push({
            type: 'ai',
            text: `AI response to: "${messageData.text}"`,
            timestamp: new Date().toISOString(),
          });
        }
        mockChatSessions[sessionIndex].status = 'ongoing';
        resolve(mockChatSessions[sessionIndex]);
      } else {
        resolve(null);
      }
    }, 600);
  });
};

/**
 * @description Create a new chat session
 * @param {{ userId: number, initialMessage: string }} sessionData
 * @returns {Promise<Object>}
 */
export const createChatSession = (sessionData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newSession = {
        id: `chat${mockChatSessions.length + 1}`,
        sessionId: `session${Math.random().toString(36).substr(2, 9)}`,
        userId: sessionData.userId,
        timestamp: new Date().toISOString(),
        messages: [
          { type: 'user', text: sessionData.initialMessage, timestamp: new Date().toISOString() },
          { type: 'ai', text: `AI response to: "${sessionData.initialMessage}"`, timestamp: new Date().toISOString() },
        ],
        status: 'ongoing',
      };
      mockChatSessions.push(newSession);
      resolve(newSession);
    }, 500);
  });
};

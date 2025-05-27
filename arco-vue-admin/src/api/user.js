import mockUsers from '../../mock/user';

/**
 * @description Get all users
 * @returns {Promise<Array>}
 */
export const getUsers = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockUsers);
    }, 500); // Simulate network delay
  });
};

/**
 * @description Get a user by ID
 * @param {number} id
 * @returns {Promise<Object|null>}
 */
export const getUserById = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const user = mockUsers.find(u => u.id === id);
      resolve(user || null);
    }, 300);
  });
};

/**
 * @description Create a new user
 * @param {Object} userData
 * @returns {Promise<Object>}
 */
export const createUser = (userData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newUser = {
        id: mockUsers.length > 0 ? Math.max(...mockUsers.map(u => u.id)) + 1 : 1,
        ...userData,
        createdAt: new Date().toISOString(),
      };
      mockUsers.push(newUser); // Note: This modifies the mock data array directly
      resolve(newUser);
    }, 500);
  });
};

/**
 * @description Update an existing user
 * @param {number} id
 * @param {Object} updatedData
 * @returns {Promise<Object|null>}
 */
export const updateUser = (id, updatedData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const userIndex = mockUsers.findIndex(u => u.id === id);
      if (userIndex !== -1) {
        mockUsers[userIndex] = { ...mockUsers[userIndex], ...updatedData };
        resolve(mockUsers[userIndex]);
      } else {
        resolve(null); // Or reject with an error
      }
    }, 500);
  });
};

/**
 * @description Delete a user by ID
 * @param {number} id
 * @returns {Promise<boolean>}
 */
export const deleteUser = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const userIndex = mockUsers.findIndex(u => u.id === id);
      if (userIndex !== -1) {
        mockUsers.splice(userIndex, 1);
        resolve(true);
      } else {
        resolve(false);
      }
    }, 500);
  });
};

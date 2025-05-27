import mockRoles from '../../mock/role';

/**
 * @description Get all roles
 * @returns {Promise<Array>}
 */
export const getRoles = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockRoles);
    }, 350); // Simulate network delay
  });
};

/**
 * @description Get a role by ID
 * @param {string} id
 * @returns {Promise<Object|null>}
 */
export const getRoleById = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const role = mockRoles.find(r => r.id === id);
      resolve(role || null);
    }, 250);
  });
};

/**
 * @description Create a new role
 * @param {Object} roleData
 * @returns {Promise<Object>}
 */
export const createRole = (roleData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newRole = {
        id: `role${mockRoles.length + 1}`, // Simple ID generation
        ...roleData,
        createdAt: new Date().toISOString(),
      };
      mockRoles.push(newRole);
      resolve(newRole);
    }, 500);
  });
};

/**
 * @description Update an existing role
 * @param {string} id
 * @param {Object} updatedData
 * @returns {Promise<Object|null>}
 */
export const updateRole = (id, updatedData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const roleIndex = mockRoles.findIndex(r => r.id === id);
      if (roleIndex !== -1) {
        mockRoles[roleIndex] = { ...mockRoles[roleIndex], ...updatedData };
        resolve(mockRoles[roleIndex]);
      } else {
        resolve(null);
      }
    }, 500);
  });
};

/**
 * @description Delete a role by ID
 * @param {string} id
 * @returns {Promise<boolean>}
 */
export const deleteRole = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const roleIndex = mockRoles.findIndex(r => r.id === id);
      if (roleIndex !== -1) {
        mockRoles.splice(roleIndex, 1);
        resolve(true);
      } else {
        resolve(false);
      }
    }, 500);
  });
};

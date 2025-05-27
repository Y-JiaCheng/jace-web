import mockDepartments from '../../mock/department';

/**
 * @description Get all departments
 * @returns {Promise<Array>}
 */
export const getDepartments = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockDepartments);
    }, 400); // Simulate network delay
  });
};

/**
 * @description Get a department by ID
 * @param {string} id
 * @returns {Promise<Object|null>}
 */
export const getDepartmentById = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const department = mockDepartments.find(d => d.id === id);
      resolve(department || null);
    }, 200);
  });
};

/**
 * @description Create a new department
 * @param {Object} departmentData
 * @returns {Promise<Object>}
 */
export const createDepartment = (departmentData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newDepartment = {
        id: `dept${mockDepartments.length + 1}`, // Simple ID generation
        ...departmentData,
        createdAt: new Date().toISOString(),
      };
      mockDepartments.push(newDepartment);
      resolve(newDepartment);
    }, 500);
  });
};

/**
 * @description Update an existing department
 * @param {string} id
 * @param {Object} updatedData
 * @returns {Promise<Object|null>}
 */
export const updateDepartment = (id, updatedData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const deptIndex = mockDepartments.findIndex(d => d.id === id);
      if (deptIndex !== -1) {
        mockDepartments[deptIndex] = { ...mockDepartments[deptIndex], ...updatedData };
        resolve(mockDepartments[deptIndex]);
      } else {
        resolve(null);
      }
    }, 500);
  });
};

/**
 * @description Delete a department by ID
 * @param {string} id
 * @returns {Promise<boolean>}
 */
export const deleteDepartment = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const deptIndex = mockDepartments.findIndex(d => d.id === id);
      if (deptIndex !== -1) {
        mockDepartments.splice(deptIndex, 1);
        resolve(true);
      } else {
        resolve(false);
      }
    }, 500);
  });
};

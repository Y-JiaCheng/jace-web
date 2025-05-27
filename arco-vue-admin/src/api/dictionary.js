import mockDictionaryData, { statusTypes, contentCategories, priorityLevels } from '../../mock/dictionary';

/**
 * @description Get all dictionary data
 * @returns {Promise<Object>}
 */
export const getDictionaryData = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockDictionaryData);
    }, 100); // Simulate network delay
  });
};

/**
 * @description Get status types
 * @returns {Promise<Array>}
 */
export const getStatusTypes = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(statusTypes);
    }, 100);
  });
};

/**
 * @description Get content categories
 * @returns {Promise<Array>}
 */
export const getContentCategories = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(contentCategories);
    }, 100);
  });
};

/**
 * @description Get priority levels
 * @returns {Promise<Array>}
 */
export const getPriorityLevels = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(priorityLevels);
    }, 100);
  });
};

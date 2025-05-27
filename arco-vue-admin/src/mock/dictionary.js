export const statusTypes = [
  { id: 'status001', value: 'active', label: 'Active', color: 'green' },
  { id: 'status002', value: 'inactive', label: 'Inactive', color: 'red' },
  { id: 'status003', value: 'pending', label: 'Pending Review', color: 'orange' },
  { id: 'status004', value: 'archived', label: 'Archived', color: 'gray' },
];

export const contentCategories = [
  { id: 'cat001', value: 'news', label: 'News Articles' },
  { id: 'cat002', value: 'blog', label: 'Blog Posts' },
  { id: 'cat003', value: 'product', label: 'Product Updates' },
  { id: 'cat004', value: 'guide', label: 'User Guides' },
];

export const priorityLevels = [
  { id: 'prio001', value: 'low', label: 'Low', order: 1 },
  { id: 'prio002', value: 'medium', label: 'Medium', order: 2 },
  { id: 'prio003', value: 'high', label: 'High', order: 3 },
  { id: 'prio004', value: 'critical', label: 'Critical', order: 4 },
];

export default {
  statusTypes,
  contentCategories,
  priorityLevels,
};

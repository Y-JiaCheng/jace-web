export default [
  {
    id: 'role001',
    name: 'Administrator',
    description: 'Full access to all system features and settings.',
    permissions: ['create_user', 'edit_user', 'delete_user', 'view_reports', 'manage_settings'],
    status: 'active',
    createdAt: '2023-01-01T00:00:00Z',
  },
  {
    id: 'role002',
    name: 'Editor',
    description: 'Can create and modify content, but cannot manage users or system settings.',
    permissions: ['create_content', 'edit_content', 'delete_content', 'view_content'],
    status: 'active',
    createdAt: '2023-01-05T00:00:00Z',
  },
  {
    id: 'role003',
    name: 'Viewer',
    description: 'Can only view content and reports, cannot make any changes.',
    permissions: ['view_content', 'view_reports'],
    status: 'active',
    createdAt: '2023-01-10T00:00:00Z',
  },
  {
    id: 'role004',
    name: 'Contributor',
    description: 'Can submit content for review, but cannot publish directly.',
    permissions: ['submit_content', 'view_own_content'],
    status: 'inactive',
    createdAt: '2023-02-01T00:00:00Z',
  },
];

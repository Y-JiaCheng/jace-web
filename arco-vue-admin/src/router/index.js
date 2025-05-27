import { createRouter, createWebHistory } from 'vue-router';
import Login from '../views/Login.vue';
import Layout from '../components/Layout.vue'; // Import the Layout component
import UserManagement from '../views/UserManagement.vue';
import DepartmentManagement from '../views/DepartmentManagement.vue';
import RoleManagement from '../views/RoleManagement.vue';
import DictionaryManagement from '../views/DictionaryManagement.vue';
import PersonalCenter from '../views/PersonalCenter.vue';
import AiChatPage from '../views/AiChatPage.vue';

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: Login,
  },
  {
    path: '/', // This will be the main layout route
    component: Layout,
    redirect: '/admin/users', // Default redirect for the layout
    children: [
      {
        path: 'admin/users', // Path relative to parent
        name: 'UserManagement',
        component: UserManagement,
        // meta: { requiresAuth: true, title: 'User Management' }
      },
      {
        path: 'admin/departments',
        name: 'DepartmentManagement',
        component: DepartmentManagement,
        // meta: { requiresAuth: true, title: 'Department Management' }
      },
      {
        path: 'admin/roles',
        name: 'RoleManagement',
        component: RoleManagement,
        // meta: { requiresAuth: true, title: 'Role Management' }
      },
      {
        path: 'admin/dictionaries',
        name: 'DictionaryManagement',
        component: DictionaryManagement,
        // meta: { requiresAuth: true, title: 'Dictionary Management' }
      },
      {
        path: 'profile',
        name: 'PersonalCenter',
        component: PersonalCenter,
        // meta: { requiresAuth: true, title: 'Personal Center' }
      },
      {
        path: 'ai-chat',
        name: 'AiChatPage',
        component: AiChatPage,
        // meta: { requiresAuth: true, title: 'AI Chat' }
      },
    ]
  },
  // Catch-all for 404s, can be improved later
  // { path: '/:pathMatch(.*)*', name: 'NotFound', component: () => import('../views/NotFound.vue') }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;

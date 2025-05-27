<template>
  <a-layout style="min-height: 100vh;">
    <a-layout-sider collapsible breakpoint="lg">
      <div class="logo">Arco Vue Admin</div>
      <a-menu :default-selected-keys="['/admin/users']" :style="{ width: '100%' }" @menu-item-click="onMenuItemClick">
        <a-menu-item key="/admin/users">
          <template #icon><icon-user /></template>
          User Management
        </a-menu-item>
        <a-menu-item key="/admin/departments">
          <template #icon><icon-apps /></template>
          Department Management
        </a-menu-item>
        <a-menu-item key="/admin/roles">
          <template #icon><icon-safe /></template>
          Role Management
        </a-menu-item>
        <a-menu-item key="/admin/dictionaries">
          <template #icon><icon-book /></template>
          Dictionary Management
        </a-menu-item>
        <a-menu-item key="/ai-chat">
          <template #icon><icon-robot /></template>
          AI Chat
        </a-menu-item>
        <a-menu-item key="/profile">
          <template #icon><icon-user /></template> <!-- Using IconUser again, can be changed -->
          Personal Center
        </a-menu-item>
      </a-menu>
    </a-layout-sider>
    <a-layout>
      <a-layout-header style="padding-left: 20px; background-color: var(--color-bg-2);">
        <a-page-header title="Page Title" subtitle="Page subtitle" :show-back="false" />
        <!-- User profile/logout can go here -->
      </a-layout-header>
      <a-layout-content style="padding: 20px;">
        <router-view></router-view>
      </a-layout-content>
      <a-layout-footer style="text-align: center; background-color: var(--color-bg-2);">
        Arco Vue Admin ©2024 Created by SWE Agent
      </a-layout-footer>
    </a-layout>
  </a-layout>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { 
  IconUser, 
  IconApps, 
  IconSafe, 
  IconBook, 
  IconRobot 
} from '@arco-design/web-vue/es/icon'; // Import icons

const router = useRouter();

const onMenuItemClick = (key) => {
  router.push(key);
};

// TODO: Implement dynamic page title based on route
</script>

<style scoped>
.logo {
  height: 32px;
  margin: 12px 8px;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  border-radius: 4px;
}
.arco-layout-sider .logo{
  color: var(--color-text-1); /* Ensure logo text is visible in light theme */
  background: var(--color-fill-2);
}
.arco-layout-header {
  height: 64px;
  line-height: 64px;
  background: var(--color-bg-3);
}
.arco-layout-footer {
  height: 48px;
  color: var(--color-text-2);
  font-weight: 400;
  font-size: 14px;
  line-height: 48px;
}
.arco-layout-content {
  background: var(--color-bg-1);
}
</style>

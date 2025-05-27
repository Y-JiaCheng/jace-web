<template>
  <div class="login-container">
    <a-card class="login-card" :style="{ width: '380px' }" title="Admin Login">
      <a-form ref="loginFormRef" :model="formState" @submit="handleSubmit">
        <a-form-item
          field="username"
          label="Username"
          :rules="[{ required: true, message: 'Username is required' }]"
          :validate-trigger="['change', 'blur']"
        >
          <a-input v.model="formState.username" placeholder="Enter username..." />
        </a-form-item>
        <a-form-item
          field="password"
          label="Password"
          :rules="[{ required: true, message: 'Password is required' }]"
          :validate-trigger="['change', 'blur']"
        >
          <a-input-password v.model="formState.password" placeholder="Enter password..." />
        </a-form-item>
        <a-form-item field="rememberMe">
          <a-checkbox v-model="formState.rememberMe">
            Remember me
          </a-checkbox>
        </a-form-item>
        <a-form-item>
          <a-button type="primary" html-type="submit" long :loading="loading">
            Login
          </a-button>
        </a-form-item>
      </a-form>
    </a-card>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { Message } from '@arco-design/web-vue';
import { getUsers } from '../api/user'; // Assuming getUsers fetches all users including passwords

const router = useRouter();
const loginFormRef = ref(null);
const loading = ref(false);

const formState = reactive({
  username: '',
  password: '',
  rememberMe: false,
});

const handleSubmit = async ({ values, errors }) => {
  if (errors) {
    Message.error('Please fill in all required fields.');
    return;
  }

  loading.value = true;
  try {
    const users = await getUsers(); // In a real app, this would be a specific login API call
    const foundUser = users.find(
      (user) => user.username === values.username && user.password === values.password
    );

    if (foundUser) {
      Message.success('Login successful!');
      // Store user info or token here (e.g., in localStorage or Pinia store)
      // For now, just basic session storage for 'remember me'
      if (values.rememberMe) {
        localStorage.setItem('rememberedUser', values.username);
      } else {
        localStorage.removeItem('rememberedUser');
      }
      // Redirect to the main application page
      router.push('/admin/users'); // Or the default layout path '/'
    } else {
      Message.error('Invalid username or password.');
    }
  } catch (error) {
    console.error('Login error:', error);
    Message.error('An error occurred during login. Please try again.');
  } finally {
    loading.value = false;
  }
};

// Check for remembered user on component mount
if (localStorage.getItem('rememberedUser')) {
  formState.username = localStorage.getItem('rememberedUser');
  formState.rememberMe = true;
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: var(--color-bg-1); /* Use Arco's background color */
}

.login-card {
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}
</style>

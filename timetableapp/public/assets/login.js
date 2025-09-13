import { api } from './api.js';

export function initializeLogin() {
  const form = document.querySelector('[data-id="login-form"]');
  const togglePassword = document.querySelector('[data-id="toggle-password"]');
  const passwordInput = document.querySelector('#password');

  // Attach toggle only if elements exist
  if (togglePassword && passwordInput) {
    togglePassword.addEventListener('click', () => {
      const type = passwordInput.type === 'password' ? 'text' : 'password';
      passwordInput.type = type;

      const icon = togglePassword.querySelector('i');
      if (icon && window.lucide) {
        icon.setAttribute('data-lucide', type === 'password' ? 'eye-off' : 'eye');
        window.lucide.createIcons();
      }
    });
  }

  if (!form) {
    // Optionally log; prevents silent no-op
    console.warn('Login form not found. Ensure data-id="login-form" exists and script runs after DOMContentLoaded.');
    return;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const fd = new FormData(form);
    const email = fd.get('email');
    const password = fd.get('password');

    if (!email || !password) {
      return showNotification('Please enter email and password.', 'error');
    }

    const btn = form.querySelector('[data-id="login-button"]');
    const orig = btn?.innerHTML;
    if (btn) { btn.innerHTML = 'Signing In...'; btn.disabled = true; }

    try {
      const { user } = await api.post('/auth/login', { email, password });
      showNotification(`Welcome ${user?.name || user?.email}! Redirecting...`, 'success');
      setTimeout(() => { window.location.href = 'dashboard.html'; }, 900);
    } catch (err) {
      showNotification(err?.message || 'Login failed', 'error');
    } finally {
      if (btn) { btn.innerHTML = orig; btn.disabled = false; }
    }
  });

  function showNotification(msg, type = 'info') {
    const n = document.createElement('div');
    n.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg ${
      type === 'success' ? 'bg-green-500 text-white'
      : type === 'error' ? 'bg-red-500 text-white'
      : 'bg-blue-500 text-white'
    }`;
    n.textContent = msg;
    document.body.appendChild(n);
    setTimeout(() => n.remove(), 3000);
  }
}

// Ensure initializeLogin runs after DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  try { initializeLogin(); } catch (e) { console.error(e); }
});

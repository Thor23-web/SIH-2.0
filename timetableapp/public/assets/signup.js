import { api } from './api.js';

export function initializeSignup() {
  const form = document.querySelector('[data-id="signup-form"]');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const email = fd.get('email'), password = fd.get('password'), name = fd.get('name'), role = fd.get('role');
    const errorDiv = document.getElementById('signup-error');
    errorDiv?.classList.add('hidden');
    if (!email || !password || !name || !role) {
      errorDiv.textContent = 'Please fill all fields.'; errorDiv.classList.remove('hidden'); return;
    }
    const btn = form.querySelector('[data-id="signup-button"]');
    const orig = btn?.innerHTML; if (btn) { btn.innerHTML = 'Signing Up...'; btn.disabled = true; }
    try {
      await api.post('/auth/signup', { email, password, name, role });
      alert('Sign up successful! Please log in.');
      window.location.href = 'login.html';
    } catch (err) {
      errorDiv.textContent = err.message || 'Signup failed';
      errorDiv.classList.remove('hidden');
    } finally {
      if (btn) { btn.innerHTML = orig; btn.disabled = false; }
    }
  });
}

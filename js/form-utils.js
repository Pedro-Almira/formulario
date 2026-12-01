export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function setStatus(element, message, type = '') {
  if (!element) return;
  element.textContent = message;
  element.classList.remove('success', 'error');
  if (type) element.classList.add(type);
}

export function setFieldError(input, message) {
  if (!input) return;
  input.setAttribute('aria-invalid', message ? 'true' : 'false');
  const error = document.getElementById(`${input.id}-error`);
  if (error) error.textContent = message;
}

export function clearErrors(form) {
  form.querySelectorAll('input').forEach((input) => setFieldError(input, ''));
}

export function validateEmail(input) {
  const value = input.value.trim();
  const valid = EMAIL_PATTERN.test(value);
  setFieldError(input, valid ? '' : 'Introduce un correo electrónico válido.');
  return valid;
}

export function enablePasswordToggles() {
  document.querySelectorAll('[data-toggle-password]').forEach((button) => {
    button.addEventListener('click', () => {
      const input = document.getElementById(button.dataset.togglePassword);
      if (!input) return;
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      button.setAttribute('aria-pressed', String(show));
      button.setAttribute('aria-label', show ? 'Ocultar contraseña' : 'Mostrar contraseña');
      button.textContent = show ? '◌' : '◉';
    });
  });
}

export function friendlyAuthError(error) {
  const code = error?.code || '';
  const messages = {
    'auth/email-already-in-use': 'Ya existe una cuenta con ese correo electrónico.',
    'auth/invalid-email': 'El correo electrónico no tiene un formato válido.',
    'auth/weak-password': 'La contraseña es demasiado débil. Utiliza al menos 8 caracteres.',
    'auth/invalid-credential': 'No se ha podido iniciar sesión. Revisa el correo y la contraseña.',
    'auth/user-disabled': 'Esta cuenta está deshabilitada. Contacta con el administrador.',
    'auth/too-many-requests': 'Se han realizado demasiados intentos. Espera un momento y vuelve a probar.',
    'auth/network-request-failed': 'No hay conexión. Comprueba tu conexión a Internet.',
    'auth/operation-not-allowed': 'El acceso por correo y contraseña no está activado en Firebase.',
    'auth/api-key-not-valid.-please-pass-a-valid-api-key.': 'La configuración de Firebase no es válida. Revisa js/firebase-config.js.'
  };
  return messages[code] || 'No se pudo completar la operación. Revisa la configuración y vuelve a intentarlo.';
}

export function setButtonLoading(button, loading, text) {
  button.disabled = loading;
  const label = button.querySelector('.button-label');
  if (label) label.textContent = loading ? 'Procesando…' : text;
}

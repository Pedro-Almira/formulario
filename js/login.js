import { sendPasswordResetEmail, signInWithEmailAndPassword } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import { addDoc, collection, serverTimestamp } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';
import { auth, db, firebaseConfigured } from './firebase-config.js';
import { clearErrors, enablePasswordToggles, friendlyAuthError, setButtonLoading, setFieldError, setStatus, validateEmail } from './form-utils.js';

enablePasswordToggles();
const form = document.getElementById('login-form');
const status = document.getElementById('login-status');
const submit = form.querySelector('button[type="submit"]');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

form.addEventListener('submit', async (event) => {
  event.preventDefault(); clearErrors(form); setStatus(status, '');
  let valid = validateEmail(emailInput);
  if (!passwordInput.value) { setFieldError(passwordInput, 'Introduce tu contraseña.'); valid = false; }
  if (!valid) { setStatus(status, 'Revisa los datos del formulario.', 'error'); return; }
  if (!firebaseConfigured || !auth || !db) { setStatus(status, 'Firebase todavía no está configurado. Completa js/firebase-config.js y activa Authentication y Firestore.', 'error'); return; }

  setButtonLoading(submit, true, 'Iniciar sesión');
  try {
    const credential = await signInWithEmailAndPassword(auth, emailInput.value.trim().toLowerCase(), passwordInput.value);
    try {
      await addDoc(collection(db, 'users', credential.user.uid, 'accessLogs'), {
        type: 'login', timestamp: serverTimestamp()
      });
    } catch (logError) {
      console.error('No se pudo registrar el acceso en Firestore:', logError);
      setStatus(status, 'Sesión iniciada, pero no se pudo guardar el historial. Revisa las reglas de Firestore.', 'error');
      window.location.href = 'cuenta.html';
      return;
    }
    setStatus(status, 'Acceso correcto. Cargando tu cuenta…', 'success');
    window.location.href = 'cuenta.html';
  } catch (error) {
    console.error('Error de inicio de sesión:', error);
    setStatus(status, friendlyAuthError(error), 'error');
  } finally {
    setButtonLoading(submit, false, 'Iniciar sesión');
  }
});

document.getElementById('forgot-password').addEventListener('click', async () => {
  clearErrors(form); setStatus(status, '');
  if (!validateEmail(emailInput)) { setStatus(status, 'Escribe primero tu correo para enviarte el enlace de recuperación.', 'error'); return; }
  if (!firebaseConfigured || !auth) { setStatus(status, 'Configura Firebase para utilizar la recuperación de contraseña.', 'error'); return; }
  try {
    await sendPasswordResetEmail(auth, emailInput.value.trim().toLowerCase());
    setStatus(status, 'Si la dirección corresponde a una cuenta, recibirás un correo con los pasos para restablecer la contraseña.', 'success');
  } catch (error) {
    console.error('Error al solicitar recuperación:', error);
    setStatus(status, friendlyAuthError(error), 'error');
  }
});

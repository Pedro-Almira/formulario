import { createUserWithEmailAndPassword, updateProfile } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import { doc, serverTimestamp, setDoc } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';
import { auth, db, firebaseConfigured } from './firebase-config.js';
import { clearErrors, enablePasswordToggles, friendlyAuthError, setButtonLoading, setFieldError, setStatus, validateEmail } from './form-utils.js';

enablePasswordToggles();
const form = document.getElementById('register-form');
const status = document.getElementById('register-status');
const submit = form.querySelector('button[type="submit"]');
const fields = Object.fromEntries(['firstName', 'lastName', 'email', 'password', 'confirmPassword', 'birthDate', 'address', 'privacyConsent'].map((id) => [id, document.getElementById(id)]));
const today = new Date();
today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
fields.birthDate.max = today.toISOString().slice(0, 10);

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  clearErrors(form);
  setStatus(status, '');
  let valid = true;
  const requiredText = ['firstName', 'lastName', 'address'];
  for (const id of requiredText) {
    if (fields[id].value.trim().length < 2) { setFieldError(fields[id], 'Este campo es obligatorio.'); valid = false; }
  }
  if (!validateEmail(fields.email)) valid = false;
  if (fields.password.value.length < 8 || !/[A-Za-z]/.test(fields.password.value) || !/\d/.test(fields.password.value)) {
    setFieldError(fields.password, 'Usa al menos 8 caracteres e incluye letras y números.'); valid = false;
  }
  if (fields.confirmPassword.value !== fields.password.value || !fields.confirmPassword.value) {
    setFieldError(fields.confirmPassword, 'Las contraseñas deben coincidir.'); valid = false;
  }
  const birth = new Date(`${fields.birthDate.value}T00:00:00`);
  if (!fields.birthDate.value || Number.isNaN(birth.getTime()) || birth > new Date()) {
    setFieldError(fields.birthDate, 'Introduce una fecha de nacimiento válida.'); valid = false;
  }
  if (!fields.privacyConsent.checked) { setFieldError(fields.privacyConsent, 'Debes aceptar la información de privacidad para crear la cuenta.'); valid = false; }
  if (!valid) { setStatus(status, 'Revisa los campos marcados antes de continuar.', 'error'); return; }
  if (!firebaseConfigured || !auth || !db) {
    setStatus(status, 'Firebase todavía no está configurado. Completa js/firebase-config.js y activa Authentication y Firestore.', 'error'); return;
  }

  setButtonLoading(submit, true, 'Crear cuenta');
  try {
    const email = fields.email.value.trim().toLowerCase();
    const credential = await createUserWithEmailAndPassword(auth, email, fields.password.value);
    const fullName = `${fields.firstName.value.trim()} ${fields.lastName.value.trim()}`;
    await updateProfile(credential.user, { displayName: fullName });
    await setDoc(doc(db, 'users', credential.user.uid), {
      firstName: fields.firstName.value.trim(),
      lastName: fields.lastName.value.trim(),
      email,
      birthDate: fields.birthDate.value,
      address: fields.address.value.trim(),
      createdAt: serverTimestamp(),
      privacyAcceptedAt: serverTimestamp()
    });
    setStatus(status, '¡Cuenta creada! Te llevamos a tu espacio personal…', 'success');
    window.location.href = 'cuenta.html';
  } catch (error) {
    console.error('Error durante el registro:', error);
    const message = error?.code === 'permission-denied'
      ? 'La cuenta se creó, pero Firestore rechazó el perfil. Publica las reglas incluidas en firestore.rules.'
      : friendlyAuthError(error);
    setStatus(status, message, 'error');
  } finally {
    setButtonLoading(submit, false, 'Crear cuenta');
  }
});

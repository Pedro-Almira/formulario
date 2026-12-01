import { onAuthStateChanged, signOut } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import { collection, doc, getDoc, getDocs, limit, orderBy, query } from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';
import { auth, db, firebaseConfigured } from './firebase-config.js';

const status = document.getElementById('account-status');
const profile = document.getElementById('profile-details');
const accessSection = document.getElementById('access-section');
const accessList = document.getElementById('access-list');
const logout = document.getElementById('logout-button');
const showStatus = (message, error = false) => { status.textContent = message; status.className = `form-status${error ? ' error' : ''}`; };
const addProfileItem = (label, value) => {
  const item = document.createElement('div'); item.className = 'profile-item';
  const title = document.createElement('span'); title.textContent = label;
  const content = document.createElement('strong'); content.textContent = value || 'No disponible';
  item.append(title, content); profile.append(item);
};

if (!firebaseConfigured || !auth || !db) showStatus('Firebase no está configurado. Completa js/firebase-config.js para acceder a tu cuenta.', true);
else onAuthStateChanged(auth, async (user) => {
  if (!user) { window.location.replace('login.html'); return; }
  showStatus('Sesión activa.');
  logout.hidden = false;
  try {
    const profileSnapshot = await getDoc(doc(db, 'users', user.uid));
    if (profileSnapshot.exists()) {
      const data = profileSnapshot.data();
      addProfileItem('Nombre', `${data.firstName || ''} ${data.lastName || ''}`.trim());
      addProfileItem('Correo', data.email || user.email);
      addProfileItem('Fecha de nacimiento', data.birthDate);
      addProfileItem('Dirección', data.address);
      addProfileItem('Cuenta creada', data.createdAt?.toDate ? data.createdAt.toDate().toLocaleDateString('es-ES') : 'Pendiente');
      profile.hidden = false;
    } else showStatus('La sesión está iniciada, pero no se encontró el perfil de Firestore.', true);

    const historyQuery = query(collection(db, 'users', user.uid, 'accessLogs'), orderBy('timestamp', 'desc'), limit(10));
    const historySnapshot = await getDocs(historyQuery);
    accessList.replaceChildren();
    historySnapshot.forEach((entry) => {
      const item = document.createElement('li');
      const date = entry.data().timestamp?.toDate ? entry.data().timestamp.toDate().toLocaleString('es-ES') : 'Fecha pendiente';
      item.textContent = `Inicio de sesión · ${date}`;
      accessList.append(item);
    });
    if (historySnapshot.empty) { const item = document.createElement('li'); item.textContent = 'Todavía no hay accesos registrados.'; accessList.append(item); }
    accessSection.hidden = false;
  } catch (error) {
    console.error('No se pudo cargar el perfil:', error);
    showStatus('No se pudo cargar el perfil. Comprueba las reglas de seguridad y la configuración de Firestore.', true);
  }
});

logout.addEventListener('click', async () => {
  if (!auth) return;
  logout.disabled = true;
  try { await signOut(auth); window.location.replace('index.html'); }
  catch (error) { console.error(error); showStatus('No se pudo cerrar la sesión. Inténtalo de nuevo.', true); logout.disabled = false; }
});

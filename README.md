# MurciaGram — Web2: Registro y autenticación

Proyecto educativo que extiende la galería responsive MurciaGram con registro, login y perfil de usuario. Mantiene el sistema visual de la primera práctica e incorpora Firebase Authentication y Cloud Firestore.

## Características

- HTML semántico y responsive; CSS separado para formularios y página principal.
- `design.md` con tokens, tipografía, espaciado, componentes, estados y criterios responsive.
- Registro: nombre, apellidos, email, contraseña y repetición, nacimiento, dirección y aceptación de privacidad.
- Validación HTML + JavaScript, mensajes accesibles, mostrar/ocultar password y confirmación de contraseñas.
- Login con Email/Password, errores comprensibles y recuperación de contraseña.
- Firebase Authentication gestiona credenciales; Firestore guarda perfil e historial de accesos (timestamp de servidor).
- Reglas Firestore limitadas por UID; no se guardan contraseñas.
- Página de cuenta con resumen de perfil, historial de últimos accesos y cierre de sesión.
- Aviso de privacidad de ejemplo que debe personalizarse antes de publicar para usuarios reales.

## Estructura

```text
MurciaGram/
├── index.html
├── registro.html
├── login.html
├── cuenta.html
├── privacidad.html
├── design.md
├── firebase.json
├── firestore.rules
├── css/
│   ├── styles.css
│   └── auth.css
├── js/
│   ├── firebase-config.js
│   ├── form-utils.js
│   ├── register.js
│   ├── login.js
│   └── account.js
├── docs/
│   ├── memoria-desarrollo.md
│   └── pruebas-manuales.md
├── .clinerules/
│   └── murciagram.md
└── .vscode/
    └── tasks.json
```

## 1. Abrir en Visual Studio Code

Abre la carpeta del proyecto y ejecútala con Live Server o cualquier servidor HTTP local. No abras los archivos mediante `file://`: los módulos JavaScript y Firebase necesitan un origen servido por HTTP/HTTPS.

## 2. Configurar Firebase (necesario para registro/login reales)

1. Entra en [Firebase Console](https://console.firebase.google.com/) y crea un proyecto.
2. Registra una aplicación de tipo Web y copia su objeto de configuración.
3. En **Authentication → Sign-in method**, activa **Email/Password**.
4. En **Firestore Database**, crea una base de datos. Para la práctica, elige una ubicación adecuada y empieza en modo producción.
5. Sustituye los valores `REEMPLAZAR_...` de `js/firebase-config.js` por los de tu app web (`apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`).
6. Publica las reglas contenidas en `firestore.rules`. Con Firebase CLI: instala/usa `firebase-tools`, ejecuta `firebase login`, `firebase use --add` para asociar tu proyecto y `firebase deploy --only firestore:rules` desde esta carpeta. También puedes copiar las reglas en la pestaña **Rules** de Firestore y pulsar **Publish**.
7. En Authentication, revisa **Authorized domains** e incluye el dominio donde publicarás, por ejemplo `localhost` para desarrollo y el dominio real de GitHub Pages.
8. Ejecuta en un servidor local, crea una cuenta de prueba y revisa Authentication y Firestore.

La configuración web de Firebase se utiliza en el cliente y no equivale a una contraseña de administrador. No añadas claves privadas de cuentas de servicio al repositorio. La protección de Firestore depende de reglas restrictivas y, para mayor protección del servicio, App Check y restricciones apropiadas de API. Consulta la documentación oficial enlazada más abajo.

## 3. Probar el proyecto

Sigue `docs/pruebas-manuales.md`. Comprueba como mínimo: registro correcto, email duplicado, contraseñas distintas, login correcto e incorrecto, recuperación, historial de accesos, cierre de sesión y redirección al acceder a cuenta sin sesión. Prueba tamaños 375px, 768px y 1440px.

## 4. Despliegue

La aplicación cliente puede desplegarse como sitio estático en GitHub Pages. Sube el proyecto a un repositorio público y selecciona `Settings → Pages → Deploy from a branch → main → /(root)`. Añade el dominio final a los dominios autorizados de Firebase Authentication. Las reglas Firestore se despliegan separadamente con Firebase CLI o desde la consola.

## 5. IA y memoria

- `design.md`: contexto visual para el agente.
- `.clinerules/murciagram.md`: instrucciones de proyecto para Cline.
- `docs/memoria-desarrollo.md`: proceso, prompts y modelo IA. Está redactada con transparencia: completa qué agente/proveedor/modelo configuraste realmente en VS Code.
- `docs/pruebas-manuales.md`: evidencias que debes comprobar y marcar.

Asistencia IA usada al preparar esta versión: ChatGPT, GPT-6 (OpenAI). Cline/Continue no queda instalado ni configurado automáticamente. Si la evaluación exige interacción con un agente dentro de VS Code, instala uno, carga estas reglas y realiza las revisiones indicadas en la memoria. No afirmes pruebas que no hayas ejecutado.

## 6. Seguridad y privacidad

- No se almacenan contraseñas en Firestore.
- El ID del documento de perfil es el UID generado por Authentication.
- Los usuarios solo pueden leer su propio perfil y subcolección `accessLogs`.
- Cada acceso exitoso crea un registro con `serverTimestamp()`.
- Las reglas deniegan el resto de rutas, actualizaciones y borrados desde este prototipo.
- `privacidad.html` es una plantilla académica, no un texto legal listo para producción. Personaliza responsable, contacto, finalidades, base jurídica, conservación y proveedores con asesoramiento apropiado.

## Documentación oficial

- [Añadir Firebase a una aplicación web](https://firebase.google.com/docs/web/setup)
- [Firebase Authentication para Web](https://firebase.google.com/docs/auth/web/start)
- [Añadir datos a Cloud Firestore](https://firebase.google.com/docs/firestore/manage-data/add-data)
- [Condiciones de reglas de seguridad Firestore](https://firebase.google.com/docs/firestore/security/rules-conditions)
- [Buenas prácticas de seguridad Firebase](https://firebase.google.com/support/guides/security-checklist)

# Memoria breve de desarrollo — MurciaGram Web2

> Documento de trabajo para la entrega. Personaliza las fechas, capturas, dificultades y datos del agente/ modelo según las pruebas que hayas realizado realmente.

## 1. Objetivo

Ampliar MurciaGram con un sistema de alta e identificación de usuarios que mantenga la identidad visual de la galería de municipios. El sistema utiliza Firebase Authentication para las credenciales y Cloud Firestore para el perfil adicional y el historial de accesos.

## 2. Herramientas y modelos de IA

- Entorno de trabajo previsto: Visual Studio Code.
- Asistencia IA utilizada para el análisis, diseño y preparación de código: ChatGPT, modelo GPT-6 de OpenAI.
- Agente integrado en VS Code: Cline o Continue se puede utilizar con las instrucciones de `.clinerules/murciagram.md`; registra aquí cuál configuraste realmente, el proveedor y el modelo que seleccionaste.
- Proveedor Firebase: Google Firebase (SDK web modular servido desde el CDN oficial).
- Coste: el proyecto se ha preparado sin requerir un modelo de IA de pago ni una API key de IA. Firebase puede tener cuotas y condiciones propias según el plan seleccionado.

**Transparencia:** la preparación de este paquete no configura tu cuenta de Firebase ni instala una extensión Cline/Continue en tu VS Code. No declares que configuraste un agente o probaste un backend real hasta haberlo hecho.

## 3. Diseño

Se creó `design.md` como referencia única para la paleta, tipografía, escala de espaciado, tarjetas, estados de formulario, botones, responsive y accesibilidad. Los formularios reutilizan los colores y recursos de MurciaGram.

## 4. Estructura funcional

- `registro.html`: formulario de alta con nombre, apellidos, email, contraseña, repetición, fecha de nacimiento, dirección y aceptación de privacidad.
- `login.html`: autenticación por email y contraseña, alternancia de visibilidad y recuperación por email.
- `cuenta.html`: muestra el perfil y los últimos accesos de la sesión autenticada.
- `js/firebase-config.js`: configuración del proyecto Firebase que debe completar el alumno.
- `js/register.js` y `js/login.js`: validación y operaciones de autenticación.
- `js/account.js`: carga del perfil, consulta del historial y cierre de sesión.
- `firestore.rules`: limita cada documento al UID propietario y deniega el resto.

Las contraseñas no se escriben en Firestore. Se delegan en Firebase Authentication.

## 5. Prompts de trabajo (muestras para reproducir/revisar con un agente)

1. **Análisis:** «Lee el enunciado de Web2 y el proyecto MurciaGram existente. Resume requisitos obligatorios, dependencias, riesgos de seguridad y propone una estructura de archivos. No modifiques código todavía».
2. **Design system:** «Lee los estilos actuales y genera `design.md` con tokens de color, tipografía, escala de espaciado, radios, sombras, componentes de formulario, estados y breakpoints. Conserva la estética verde mediterránea de MurciaGram».
3. **Registro:** «Implementa un formulario accesible de registro con validación en cliente y Firebase Authentication modular. Guarda solo datos de perfil en `users/{uid}` de Firestore. Nunca guardes la contraseña».
4. **Login:** «Implementa login por email y contraseña, mostrar/ocultar password, recuperación de contraseña y un historial de acceso con `serverTimestamp()`. Usa mensajes genéricos que no revelen si un email existe».
5. **Seguridad:** «Audita `firestore.rules`. Asegura que cada usuario solo pueda leer su propio perfil e historial y que solo pueda crear su propio registro de acceso. Deniega por defecto el resto».
6. **Revisión:** «Revisa enlaces, importaciones, errores de consola, accesibilidad, responsive, campos de validación y casos de Firebase no configurado. No afirmes que la integración funciona si no puedes probarla».

## 6. Decisiones y validación

- Firebase SDK modular por CDN oficial para permitir despliegue estático en GitHub Pages sin proceso de build.
- Email como identificador de Authentication.
- UID de Authentication como ID del documento Firestore.
- Marcas de tiempo de servidor para alta y accesos.
- Reglas Firestore restrictivas para propiedad de datos.
- Mensajes de validación junto a cada campo y atributos `aria-invalid`.
- Comprobación manual pendiente tras configurar Firebase: alta, duplicado, logout, login, contraseña incorrecta, recuperación, lectura del perfil e historial.

## 7. Dificultades y mejoras pendientes

- Es obligatorio crear el proyecto Firebase, activar Email/Password, crear Firestore y copiar la configuración web.
- Revisar la lista de dominios autorizados de Firebase Authentication al publicar en GitHub Pages.
- Sustituir los datos de ejemplo del aviso de privacidad por la identidad y contacto reales del responsable antes de una puesta en producción.
- Para un uso real, revisar la política de conservación, ejercicio de derechos, App Check, monitorización y procesos de eliminación de cuentas/datos.

## 8. Capturas que debe añadir el alumno

Guarda imágenes en `docs/capturas/` (no se han inventado capturas de una conexión Firebase que aún no está configurada):

1. `registro-desktop.png` y `registro-mobile.png`.
2. `login-desktop.png` y `login-mobile.png`.
3. `cuenta-perfil.png` mostrando un perfil de prueba.
4. Captura de Firebase Authentication con el usuario de prueba (oculta datos personales).
5. Captura de Firestore mostrando `users/{uid}` y `accessLogs` (oculta información personal).
6. Captura de reglas Firestore publicadas.

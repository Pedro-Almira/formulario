# Prompts para trabajar con Cline / Continue en VS Code

Copia los prompts de uno en uno en el agente después de abrir la carpeta del proyecto. El archivo `.clinerules/murciagram.md` ya contiene el contexto permanente.

## 1. Comprensión y plan

Lee `design.md`, `README.md`, el enunciado Web2 y toda la estructura actual. Devuélveme una lista de requisitos cumplidos, pendientes y riesgos. No cambies archivos hasta que te lo pida. No inventes resultados de pruebas.

## 2. Auditoría del diseño

Compara `css/auth.css` e `index.html` con `design.md`. Comprueba que la escala de color, tipografía, radios, sombras y estados se mantengan coherentes. Revisa móvil 375px, tableta 768px y escritorio 1440px. Propón las correcciones mínimas y espera mi aprobación antes de editar.

## 3. Auditoría de Firebase

Revisa `js/firebase-config.js`, `js/register.js`, `js/login.js`, `js/account.js` y `firestore.rules`. Confirma que las contraseñas nunca se escriben en Firestore, que el usuario solo puede leer su UID, que el historial usa `serverTimestamp()` y que las reglas deniegan el resto. Señala fallos sin relajar permisos.

## 4. Plan de pruebas

Usa `docs/pruebas-manuales.md` como checklist. Identifica qué casos se pueden validar sin credenciales y cuáles requieren un proyecto Firebase real. No marques un caso como aprobado hasta que yo confirme el resultado.

## 5. Revisión final

Revisa accesibilidad, etiquetas, autocomplete, aria, estados focus/error/disabled, redirecciones, errores de consola y enlaces. Resume los archivos cambiados, explica cada cambio y enumera limitaciones pendientes.

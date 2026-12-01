# Reglas del agente para MurciaGram

- Antes de editar, lee `design.md`, `README.md` y los requisitos de `docs/memoria-desarrollo.md`.
- Mantén la identidad visual de MurciaGram: verde `#315D4C`, papel `#F6F5F1`, lima `#D7E5A4`, tipografía sans de sistema y titulares Georgia.
- Mantén HTML semántico, etiquetas accesibles, diseño responsive y mensajes claros en español.
- No guardes contraseñas en Firestore, localStorage ni sessionStorage. Firebase Authentication es el único responsable de las credenciales.
- No debilites `firestore.rules`: cada usuario solo puede leer su propio perfil e historial.
- No inventes una configuración Firebase. Los valores reales se introducen por el propietario del proyecto.
- Antes de finalizar, revisa enlaces, importaciones CDN, validaciones y estados de error; describe qué has cambiado y qué pruebas no has podido ejecutar.

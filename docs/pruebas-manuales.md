# Plan de pruebas manuales

Marca cada caso después de ejecutarlo con un proyecto Firebase propio.

| Caso | Acción | Resultado esperado | Hecho |
|---|---|---|---|
| R01 | Enviar registro vacío | Se muestran avisos en campos obligatorios | [ ] |
| R02 | Email mal formado | Se rechaza antes de contactar con Firebase | [ ] |
| R03 | Contraseña de menos de 8 caracteres o sin número | Mensaje de requisito de contraseña | [ ] |
| R04 | Repetición distinta | Se indica que las contraseñas no coinciden | [ ] |
| R05 | Fecha futura | Se rechaza el dato | [ ] |
| R06 | No aceptar privacidad | No se realiza el alta | [ ] |
| R07 | Mostrar/ocultar ambos campos de contraseña | Cambia el tipo del input y `aria-pressed` | [ ] |
| R08 | Alta correcta | Usuario en Authentication y perfil en `users/{uid}` | [ ] |
| R09 | Volver a registrar el mismo email | Mensaje de cuenta existente | [ ] |
| L01 | Login con credenciales correctas | Se abre `cuenta.html` | [ ] |
| L02 | Login con contraseña incorrecta | Mensaje genérico sin filtrar si el email existe | [ ] |
| L03 | Recuperación de contraseña | Firebase envía correo de restablecimiento | [ ] |
| L04 | Login válido | Se crea un documento en `accessLogs` con timestamp servidor | [ ] |
| A01 | Abrir `cuenta.html` sin sesión | Redirige a `login.html` | [ ] |
| A02 | Abrir cuenta con sesión | Se muestra perfil e historial propio | [ ] |
| A03 | Cerrar sesión | Se cierra Auth y vuelve a inicio | [ ] |
| S01 | Intentar leer otro UID | Firestore deniega la operación | [ ] |
| S02 | Intentar escribir campo no permitido | Firestore deniega la operación | [ ] |
| S03 | Buscar contraseñas en Firestore | No existe ningún campo de contraseña | [ ] |

Prueba visual en 375px, 768px y 1440px. Comprueba también teclado, foco visible y zoom del navegador.

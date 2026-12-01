# MurciaGram — Design System

Versión: 1.0 · Aplicación educativa de descubrimiento turístico de la Región de Murcia.

Este documento es la referencia visual obligatoria para la portada, registro, inicio de sesión y cuenta. Los formularios no deben parecer una aplicación independiente: reutilizan la paleta, logotipo, tipografía, radios, sombras y tono editorial de la galería.

## Identidad visual

- **Personalidad:** mediterránea, cálida, natural, editorial y contemporánea.
- **Idea visual:** una guía de inspiración local con fotografías protagonistas y superficies limpias.
- **Tono de voz:** cercano, optimista y claro; frases cortas y sin tecnicismos innecesarios.
- **Marca:** palabra `MurciaGram`; la M se representa con una baldosa verde de esquinas asimétricas.

## Paleta de color

| Token CSS | Valor | Uso |
|---|---|---|
| `--ink` | `#202B27` | Texto principal y fondos oscuros |
| `--paper` | `#F6F5F1` | Fondo general cálido |
| `--white` | `#FFFFFF` | Tarjetas y formularios |
| `--green` | `#315D4C` | Color primario, botones, enlaces y marca |
| `--lime` | `#D7E5A4` | Acento de marca y estados destacados |
| `--muted` | `#78817B` | Texto secundario |
| `--line` | `#E6E5DF` | Bordes y separadores |
| Error | `#B3423E` | Validación y errores |
| Éxito | `#276344` | Confirmaciones |

Contraste: utilizar texto blanco sobre verde primario y texto oscuro sobre superficies claras. El verde claro se reserva para acentos; no debe emplearse como texto pequeño sobre blanco.

## Tipografía y jerarquía

- Tipografía de interfaz: `Inter, ui-sans-serif, system-ui, sans-serif` (fallback de sistema, sin dependencia obligatoria de descarga externa).
- Titulares editoriales: `Georgia, "Times New Roman", serif`.
- H1: `clamp(2.5rem, 6vw, 4rem)`, peso 500, tracking negativo.
- H2 de formularios: `clamp(2.2rem, 3.8vw, 3.25rem)`, serif.
- Texto normal: 0.82–0.96rem; line-height de lectura 1.5–1.75.
- Etiquetas: 0.73rem, peso 700–800.
- Eyebrow: 0.6–0.66rem, mayúsculas, tracking `0.14em`.

## Espaciado y composición

Escala base de 4px: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64.

- Contenido centrado con ancho máximo de 1120px en formularios compuestos.
- Espaciado de campos: 14–20px.
- Padding de panel: 28–54px según viewport.
- Cabecera: altura aproximada de 76px (65px en móvil pequeño).
- En móvil: una columna, márgenes laterales de 13–18px y sin desbordamiento horizontal.

## Bordes, radios y sombras

- Campos: radio 9px, borde `1px solid #DEDFD8`.
- Botones: radio 9px.
- Panel/card: radio 20–22px.
- Marca: 11px con una esquina más cerrada.
- Sombra de panel: `0 22px 65px rgb(34 49 42 / 9%)`.
- Sombra hover: `0 7px 18px rgb(49 93 76 / 18%)`.
- Evitar sombras negras duras y bordes excesivamente contrastados.

## Formularios y botones

- Campos con etiqueta visible persistente; no utilizar placeholder como única etiqueta.
- Altura estándar de input: 46px; padding horizontal 13px.
- Campo normal: superficie `#FCFCFA`, borde `#DEDFD8`.
- Foco: borde `#78977F` y halo `0 0 0 3px rgb(120 151 127 / 16%)`.
- Error: borde `#B94D48`, halo rojizo suave y explicación textual junto al campo.
- Deshabilitado/procesando: opacidad 0.65 y cursor `wait`.
- Primario: fondo `--green`, texto blanco, mínimo 49px de alto.
- Interacciones: transición 200ms; nunca comunicar el estado solo mediante color.
- Botones de mostrar contraseña con `aria-label` y `aria-pressed` actualizados.

## Estados y feedback

- **Normal:** borde gris verdoso y fondo casi blanco.
- **Hover:** botón verde más oscuro; sombra ligera.
- **Foco teclado:** contorno verde claro claramente visible.
- **Activo:** estado presionado breve; favoritos de galería usan el estado CSS `:checked`.
- **Error:** texto en rojo, `aria-invalid="true"` y mensaje específico.
- **Éxito:** texto verde y confirmación de acción.
- **Deshabilitado:** opacidad y ausencia de interacción durante operaciones asíncronas.

## Iconos e imágenes

- Iconos sencillos, monocromáticos y discretos, integrados en campos cuando ayudan a reconocer su propósito.
- No utilizar iconos como sustituto de etiquetas o instrucciones.
- Fotografía principal con tratamiento editorial y overlay verde/negro suave.
- Evitar imágenes de fondo detrás de inputs para no perjudicar legibilidad.

## Responsive

- **Móvil:** formulario de una columna; tarjeta visual superior y campos apilados en anchuras inferiores o iguales a 480px.
- **Tableta:** panel partido cuando hay espacio; la media query de auth apila las columnas en anchuras de hasta 760px.
- **Escritorio:** composición en dos columnas (story + formulario) centrada, con ancho máximo 1120px.
- Los controles deben conservar un área cómoda de interacción y no provocar scroll horizontal.

## Accesibilidad

- HTML semántico, `label` asociado mediante `for`, mensajes con `role="status"` y `aria-live="polite"`.
- Estados de error mediante `aria-invalid`; foco visible en teclado.
- Botones nativos para acciones; enlaces para navegación.
- `autocomplete` correcto en campos de identidad y contraseña.
- El contenido debe seguir siendo utilizable con zoom y sin depender de hover.

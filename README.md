# Una invitación especial 🐈💗

Página de una sola vista, en HTML, CSS y JavaScript sin dependencias ni build. Se abre directo en el navegador y se publica tal cual.

## Qué editar

Todo está en **`js/config.js`**: nombre, firma, fecha, hora, plan, mensaje, posdata, número de WhatsApp y (opcional) fecha para el calendario.

- Si `whatsapp` queda vacío, los botones de WhatsApp se ocultan y aparece "escríbeme cuando quieras ♡".
- Si `calendarioInicio` queda vacío, se oculta "Guardar en mi calendario".

## Recorrido

1. **El sobre**: gatito asomado + sello. Al tocar el sello se abre y sale la carta.
2. **La carta**: la pregunta, el mensaje, el ticket con fecha/hora/plan y los dos botones.
3. **¡Sí!**: gatitos abrazados, confeti y botón para avisar por WhatsApp.
4. **Ese día no puedo**: gatito en la taza, sin presión. Ella elige qué día sí puede (o lo escribe) y te llega por WhatsApp.

Sorpresas: todos los gatitos con globito se pueden tocar (el que duerme, el asomado, el del corazón, el que espía detrás del arbusto, los abrazados y el de la taza).

## Qué gatito va dónde (`assets/cats/`)

| Archivo | Original | Dónde aparece |
|---|---|---|
| `asomado.png` | 14 | Se asoma por encima del sobre |
| `dormido.png` | 01 | Durmiendo en la esquina del sobre |
| `lentes.png` | 11 | Estampilla del sobre |
| `corazon.png` | 10 | Protagonista de la pregunta |
| `caja.png` | 02 | Estampilla del ticket ("admite 2") |
| `escondido.png` | 09 | Se asoma por el borde en la carta |
| `abrazo.png` | 16 | Protagonista de la celebración |
| `rodando.png`, `corriendo.png`, `feliz.png`, `banderita.png` | 13, 24, 18, 23 | Fiestita alrededor del "¡sí!" |
| `taza.png` | 20 | Pantalla de "ese día no puedo" |

Para cambiar un gatito, reemplaza el archivo con otro PNG del mismo nombre (fondo transparente).
La carpeta `img/` original ya no se usa y se puede borrar.

## Probar en tu compu

Abre `index.html` con doble clic, o en la terminal:

```bash
python3 -m http.server 8000
```

y entra a `http://localhost:8000` (también desde el celular con la IP de tu compu en la misma red).

## Publicar en Netlify

**Opción rápida:** entra a <https://app.netlify.com/drop> y arrastra la carpeta del proyecto.

**Desde GitHub:** en Netlify, *Add new site → Import an existing project → GitHub*, elige este repo. Build command vacío, publish directory `.`. Cada push se publica solo.

Después, en *Site configuration → Change site name*, ponle un nombre que no delate nada (ej. `una-cartita-para-ti`).

Por último, en `index.html` cambia `og:image` por la URL completa (`https://tu-sitio.netlify.app/assets/og.png`) para que la vista previa en WhatsApp muestre la imagen del sobre.

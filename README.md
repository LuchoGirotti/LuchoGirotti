# LuchoGirotti

Portfolio personal de Luciano «Lucho» Girotti. Hecho en Next.js (App Router) + TypeScript.

La web es un disco: **Lado A** (lo que hago: Sirena AI y webs) y **Lado B** (Lucho: música, lo que escucho, lo demás).

https://luchogirotti.vercel.app.

## Publicarlo (Vercel)

1. Entrá a https://vercel.com con tu cuenta de GitHub → **Add New → Project** → elegí el repo.
2. Dejá todo como viene y tocá **Deploy**.
3. Para que "Lo que escucho" muestre tu último tema en vivo: pedí una API key gratis en https://www.last.fm/api/account/create y agregala en Vercel → Settings → Environment Variables como `LASTFM_API_KEY`. Para probarlo local, copiá `.env.example` a `.env.local` y pegala ahí.

Sin la key la sección funciona igual: muestra un link a tu perfil de Last.fm.

## Cómo editar el contenido

**Todo el texto, los links y las imágenes están en `content.ts`.** No hace falta tocar los componentes.

- **Videos (B1):** en `tocando.videos`, poné el ID de YouTube de cada uno (lo que va después de `v=`). Mientras sea `null` se ve el lugar vacío con "Video · próximamente".
- **Audio del piano (B1):** poné el archivo en `public/audio/` y su ruta en `tocando.piano.audio` (ej. `"/audio/piano.mp3"`). Aparece un botón de play sobre la forma de onda.
- **Buscando a Charly (B2):** completá `arqueologia.charly.hallazgos` con `{ titulo, anio, nota, href }`.
- **Imágenes:** van en `public/img/`. Si cambiás una, actualizá la ruta en `content.ts`.

## Estructura

```
app/
  layout.tsx            fuentes y metadatos
  page.tsx              todas las secciones, en el orden del Figma
  globals.css           tokens (colores, espaciado, radios) y estilos
  api/now-playing/      consulta Last.fm del lado del servidor
components/
  Barra.tsx             barra fija; el indicador pasa a "lado B" al dar vuelta el disco
  Transicion.tsx        animación ligada al scroll (vinilo, nombre, fondo)
  Vinilo.tsx            el vinilo en SVG
  Piano.tsx             forma de onda + reproductor (si hay audio)
  EscuchandoAhora.tsx   tarjeta de Last.fm
  CopiarMail.tsx        botón "Copiar"
  ui.tsx                Boton, EncabezadoTema, Media
content.ts              todo el contenido
public/img/             imágenes
```

## Criterios de diseño

- El Lado A es más oscuro (#231f20) que el Lado B (#2c2728) y un solo acento: el rojo del sello (#ec1c24). El rojo marca la identidad: LG, el vinilo, los números de tema (A1, B2…), los números romanos, los años, el indicador de lado y el único botón principal ("Escribime").
- Títulos en Libre Baskerville a peso 400; texto en IBM Plex Sans; detalles en IBM Plex Mono.
- Espaciado en la escala 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96. Radios: 4 tapas de discos, 8 imágenes, 10 botones, 12 tarjetas.
- Nada se mueve solo. El vinilo gira únicamente con el scroll, y los hovers usan una sola curva: `cubic-bezier(0.22, 1, 0.36, 1)`. Con "reducir movimiento" activado, el vinilo no gira.

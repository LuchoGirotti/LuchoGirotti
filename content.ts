// Todo el texto y los links de la web viven acá.
// Para cambiar algo de contenido, editá este archivo; los componentes no tienen texto hardcodeado.

export type Link = { label: string; href: string };

export const persona = {
  iniciales: "LG",
  nombre: "Luciano Girotti",
  apodo: "Lucho",
  nombreCompleto: "Luciano «Lucho» Girotti",
  bajada:
    "Tengo 18 años. Construyo cosas con tecnología, investigo para entender cómo funcionan, y la música está en el medio de todo.",
  cita: "Idear sin ejecutar es intangible, pero ejecutar sin idear es mecánico.",
  email: "lucianogirotti8@gmail.com",
};

export const ladoA = {
  etiqueta: "Lado A",
  titulo: "Lo que hago",
  tracks: [
    { id: "a1", codigo: "A1", titulo: "Sirena AI", nota: "suite en cuatro movimientos" },
    { id: "a2", codigo: "A2", titulo: "Webs para proyectos concretos", nota: "bandas, personas, proyectos..." },
  ],
};

export const sirena = {
  meta: "A1 · Suite en cuatro movimientos",
  titulo: "Sirena AI",
  bajada:
    "Sistema de predicción de inundaciones con un modelo de machine learning propio, hecho en equipo con cuatro compañeros.",
  links: [
    { label: "sirena-ai.com.ar", href: "https://sirena-ai.com.ar" },
    { label: "@sirena.ai_arg", href: "https://www.instagram.com/sirena.ai_arg/" },
  ] as Link[],
  proyecto: {
    numero: "i.",
    titulo: "El proyecto",
    texto:
      "Los anegamientos le cuestan caro al campo. Sirena detecta agua en imágenes satelitales y un modelo anticipa hasta 12 días el riesgo por hectárea. Productores y cooperativas lo ven en un mapa web y reciben alertas por mail. Hoy cubre el partido de Carlos Casares.",
    imagen: { src: "/img/sirena.jpg", alt: "Página de inicio de Sirena AI: predicción de inundaciones con IA, sobre una foto aérea de campos anegados" },
  },
  miParte: {
    numero: "ii.",
    titulo: "Mi parte",
    etapas: [
      { anio: "2025", titulo: "Full-stack", texto: "Desarrollo de la plataforma: frontend, backend y base de datos." },
      {
        anio: "2026",
        titulo: "Investigación + ML",
        texto:
          "Investigar para encontrar variables de entrada, trabajar con imágenes satelitales, armar datasets, entrenar modelos, y un pipeline que integra todo. Probar, descartar, volver a probar.",
      },
    ],
  },
  charla: {
    numero: "iii.",
    titulo: "La charla",
    nombre: "Emprender como forma de aprender",
    texto:
      "2/10/2026 en la Sociedad Rural de Nueve de Julio. Para chicos de nuestra edad, para contarles desde nuestra perspectiva lo que es llevar adelante un proyecto como Sirena, y motivarlos a arrancar lo que quieran encarar.",
    link: { label: "Ver la charla en YouTube", href: "https://www.youtube.com/watch?v=5V1UfH4tWR8" },
    imagen: { src: "/img/charla.jpg", alt: "Lucho dando la charla «Sirena AI: emprender como forma de aprender» en la Expo Rural" },
  },
  tv: {
    numero: "iv.",
    titulo: "En la TV Pública",
    texto: "19/11/2026 Nota de 2:30 para Canal 7 sobre el proyecto.",
    link: { label: "Ver la nota en Instagram", href: "https://www.instagram.com/p/Df5uKHQqltQ/" },
    imagen: { src: "/img/tv-publica.jpg", alt: "Lucho entrevistado en Canal 7, con el mapa de riesgo de Sirena de fondo" },
  },
};

export const webs = {
  meta: "A2",
  titulo: "Webs para proyectos concretos",
  bajada:
    "Páginas para bandas, personas que quieren mostrar lo suyo, centros culturales… Diseño y programo la web completa, a medida, y la dejo publicada y funcionando.",
  proyectos: [
    {
      titulo: "Saxópatas Big Band",
      texto:
        "Web full-stack bilingüe: agenda de shows con base de datos, reproductor, contacto y panel de admin con login por magic link.",
      link: { label: "saxopatasbigband.com.ar", href: "https://saxopatasbigband.com.ar" },
      imagen: { src: "/img/saxopatas.jpg", alt: "Página de inicio de la web de Saxópatas Big Band" } as { src: string; alt: string } | null,
    },
    {
      titulo: "Esta página",
      texto: "El portfolio que estás viendo, hecho en Next.js. También es un ejemplo de lo que puedo hacer.",
      link: { label: "Ver el código en GitHub", href: "https://github.com/luchogirotti/luchogirotti" },
      imagen: { src: "/img/esta-pagina.jpg", alt: "Captura de este portfolio" } as { src: string; alt: string } | null,
    },
  ],
  cta: {
    titulo: "¿Tenés un proyecto?",
    texto: "Contame qué necesitás y lo pensamos juntos.",
    boton: "Escribime →",
  },
};

export const transicion = {
  etiqueta: "Fin del lado A",
  antes: "Luciano",
  despues: "Lucho",
};

export const ladoB = {
  etiqueta: "Lado B",
  titulo: "Lucho",
  bajada: "Quién soy cuando no estoy construyendo cosas: lo que toco, lo que escucho y lo que busco.",
  tracks: [
    { id: "b1", codigo: "B1", titulo: "Tocando", nota: "piano, voz, ensamble" },
    { id: "b2", codigo: "B2", titulo: "Arqueología musical", nota: "inéditos y letras" },
    { id: "b3", codigo: "B3", titulo: "Lo que escucho", nota: "en vivo desde Last.fm" },
    { id: "b4", codigo: "B4", titulo: "Lo demás", nota: "lectura, Independiente, amigos" },
  ],
};

export const tocando = {
  meta: "B1",
  titulo: "Tocando",
  bajada: "Piano, voz y ensamble. Los videos van llegando.",
  piano: {
    etiqueta: "Piano",
    imagen: { src: "/img/piano.jpg", alt: "Mano tocando un piano vertical" },
    // Cuando tengas la grabación, poné el archivo en /public/audio y su ruta acá (ej: "/audio/piano.mp3").
    audio: null as string | null,
  },
  // Para cada video: pegá el ID de YouTube (lo que va después de "v=" en el link). Mientras sea null se ve el lugar vacío.
  videos: [
    { titulo: "Canción", youtubeId: null as string | null },
    { titulo: "Canción 2", youtubeId: null as string | null },
    { titulo: "Ensamble del colegio", youtubeId: null as string | null },
  ],
};

export const arqueologia = {
  meta: "B2",
  titulo: "Arqueología musical",
  charly: {
    titulo: "Buscando a Charly",
    texto: "Demos, outtakes y canciones que se tocaron una sola vez en vivo.",
    // Cuando los tengas: { titulo, anio, nota, href? }
    hallazgos: [] as { titulo: string; anio?: string; nota?: string; href?: string }[],
    vacio: "Próximamente: una lista de hallazgos, con un comentario sobre cada uno.",
  },
  letras: {
    titulo: "Letras: transcribir y traducir",
    texto:
      "Letras que transcribí o corregí y traducciones que respetan la métrica para poder cantarlas, para Musixmatch.",
    link: {
      label: "Mi perfil en Musixmatch",
      href: "https://www.musixmatch.com/profile/3vUCAA76RT1pnTGCMb0tFULfgXvH3XVPURIU6pcvbacjhxx-nIEEfAv4sRZmN86TLLP2OyaGyLt4mgWKLnmW499KnG9BwjMJq93El6AuxlZflbn1vyWofOo3YORnK0dwBDfz21sirFPqjZLhu9REfXQQZsTUtxAf1zAe6ixmpDQ",
    },
  },
};

export const escucho = {
  meta: "B3",
  titulo: "Lo que escucho",
  lastfmUser: "LuchoGirotti",
  perfil: { label: "Mi perfil de Last.fm", href: "https://www.last.fm/user/LuchoGirotti" },
  discos: [
    { src: "/img/discos/rats.jpg", alt: "Frank Zappa — Hot Rats" },
    { src: "/img/discos/oktubre.jpg", alt: "Patricio Rey y sus Redonditos de Ricota — Oktubre" },
    { src: "/img/discos/invitation.jpg", alt: "Tapa de disco" },
    { src: "/img/discos/clix.jpg", alt: "Charly García — Clics Modernos" },
    { src: "/img/discos/spinetta.jpg", alt: "Tapa de disco de Spinetta" },
    { src: "/img/discos/headhunters.jpg", alt: "Herbie Hancock — Head Hunters" },
    { src: "/img/discos/weather.jpg", alt: "Weather Report — Heavy Weather" },
    { src: "/img/discos/gil.jpg", alt: "Tapa de disco" },
    { src: "/img/discos/beatles.jpg", alt: "The Beatles — 1967–1970" },
    { src: "/img/discos/tercer.jpg", alt: "Tapa de disco" },
    { src: "/img/discos/aja.jpg", alt: "Steely Dan — Aja" },
    { src: "/img/discos/seru.jpg", alt: "Tapa de disco de Serú Girán" },
    { src: "/img/discos/casiopea.jpg", alt: "Tapa de disco de Casiopea" },
    { src: "/img/discos/discipline.jpg", alt: "King Crimson — Discipline" },
    { src: "/img/discos/sinfonias.jpg", alt: "Sui Generis — Sinfonías para adolescentes" },
  ],
};

export const demas = {
  meta: "B4",
  titulo: "Lo demás",
  bajada: "Cosas que me parecen lo suficientemente importantes como para no incluir en mi web",
  fotos: [
    { titulo: "Amigos", src: "/img/amigos.jpg", alt: "Grupo de amigos frente a un lago con montañas nevadas", posicion: "center" },
    { titulo: "Independiente", src: "/img/independiente.jpg", alt: "La tribuna del estadio de Independiente iluminada de rojo", posicion: "center 40%" },
    { titulo: "Lectura", src: "/img/lectura.jpg", alt: "Página de Pedro Páramo", posicion: "center 30%" },
  ],
};

export const bonus = {
  etiqueta: "Bonus track",
  cita: "Cuando uno busca el equilibrio en una parte, otra se desestabiliza. El sentido no está en encontrarlo, sino en seguir buscándolo.",
  nota: "Reflexión sobre el sentido de la vida",
};

export const creditos = {
  etiqueta: "Créditos",
  firma: "Ideado, escrito y programado por Luciano Girotti. Reedición 2026.",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/luciano-girotti" },
    { label: "GitHub", href: "https://github.com/LuchoGirotti" },
    { label: "Last.fm", href: "https://www.last.fm/user/LuchoGirotti" },
  ] as Link[],
};

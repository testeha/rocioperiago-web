// Portfolio de proyectos con ONGs, fundaciones y empresas.
// Cada proyecto tiene su propia "ficha" en /servicios/[slug].
// Los campos marcados "Contenido pendiente" están a la espera de que Rocío confirme los detalles.

export type CategoriaProyecto = 'estrategia' | 'contenidos' | 'podcast' | 'redaccion' | 'rrss' | 'creatividad';

export const categoriasProyecto: Record<CategoriaProyecto, string> = {
  estrategia: 'Estrategia',
  contenidos: 'Contenidos',
  podcast: 'Podcast y audiovisual',
  redaccion: 'Redacción',
  rrss: 'Redes sociales',
  creatividad: 'Creatividad',
};

export interface EntidadLogo {
  nombre: string;
  logo?: string; // ruta a la imagen del logo; si no hay, se muestra el nombre en texto
}

export interface ProyectoCliente {
  slug: string;
  categoria: CategoriaProyecto;
  categoriaLabel: string; // eyebrow mostrado en la ficha, más descriptivo que la categoría de filtro
  titulo: string;
  cliente: string;
  año: string;
  ubicacion: string;
  tags: string[];
  imagenPortada: string;
  resumenCard: string;
  subtitulo: string;
  cuerpoTitulo: string;
  cuerpoParrafos: string[];
  elProyecto: string;
  miTrabajo: string[];
  resultado: string;
  cta?: { texto: string; url: string };
  enlaceExtra?: { texto: string; url: string }; // segundo enlace discreto (p. ej. el reel de una campaña)
  galeria?: string[];
  // Bloque "comodín" tras los párrafos del cuerpo: o bien una galería de fotos, o bien
  // un bloque de agradecimientos (proyecto para / agradecimientos a), según convenga a cada ficha.
  agradecimientos?: { proyectoPara: EntidadLogo; agradecimientosA: EntidadLogo[]; etiqueta?: string }; // etiqueta: título del segundo grupo (por defecto «Agradecimientos a»)
  cita?: { texto: string; autor: string };
  seoTitulo?: string; // <title> de la ficha (tipo de trabajo + nombre), sin « · Rocío Periago»
  seoDescripcion?: string; // meta description si el subtítulo pasa de 155 caracteres
  pendiente?: boolean; // true = ficha con contenido de ejemplo, a la espera de los datos reales (lleva noindex y no sale en el sitemap)
  // Vídeos del proyecto: tarjetas que enlazan a YouTube (sin incrustar, así no se cargan cookies de terceros)
  piezas?: { titulo: string; fecha: string; url: string }[]; // publicaciones reales enlazadas, sin imagen
  piezasTitulo?: string;
  videos?: { titulo: string; tipo: string; duracion: string; url: string; imagen: string; pos?: string }[];
}

export const proyectosCliente: ProyectoCliente[] = [
  {
    slug: 'abriendo-el-foco',
    categoria: 'podcast',
    categoriaLabel: 'Podcast y audiovisual',
    titulo: 'Abriendo el Foco',
    seoTitulo: 'Podcast Abriendo el Foco para Achalay',
    cliente: 'Achalay',
    año: '2025 – 2026',
    ubicacion: 'España',
    tags: ['Podcast', 'Tercer sector', 'Comunicación'],
    imagenPortada: '/images/servicios/abriendo-el-foco-hero.webp',
    resumenCard:
      'Producción y desarrollo de un podcast sobre el tercer sector. Guion, entrevistas, edición y estrategia de difusión para dar voz a quienes generan cambio.',
    subtitulo: 'Un podcast para dar voz a las personas y proyectos que están transformando el tercer sector.',
    cuerpoTitulo: 'Una mirada al tercer sector',
    cuerpoParrafos: [
      'Abriendo el Foco nace con la intención de dar visibilidad al trabajo de organizaciones, profesionales y personas que, desde distintos ámbitos, contribuyen a construir una sociedad más humana y sostenible.',
      'A través de entrevistas en profundidad, el podcast explora los retos, aprendizajes y logros de iniciativas que generan un impacto real en la vida de muchas personas.',
      'Cada episodio es una invitación a mirar más allá, a conocer otras realidades y a descubrir cómo, cuando se pone el foco en las personas, surgen historias que inspiran.',
    ],
    elProyecto:
      'Abriendo el Foco es un podcast que visibiliza iniciativas, personas y organizaciones que trabajan por una sociedad más justa, inclusiva y solidaria.',
    miTrabajo: [
      'Conceptualización y desarrollo del formato',
      'Guion y preparación de entrevistas',
      'Coordinación de grabaciones',
      'Edición y postproducción',
      'Estrategia de difusión',
      'Acompañamiento en la comunicación',
    ],
    resultado:
      'Una serie de conversaciones cercanas y profundas que conectan con la realidad del tercer sector y acercan al público historias de impacto positivo.',
    cta: { texto: 'Escuchar el podcast', url: 'https://achalay.es/abriendoelfoco/' },
    agradecimientos: {
      proyectoPara: { nombre: 'Achalay', logo: '/images/logos/achalay.png' },
      agradecimientosA: [
        { nombre: 'Havas Village', logo: '/images/logos/havas-village.png' },
        { nombre: 'Fundación Lealtad', logo: '/images/logos/fundacion-lealtad.png' },
      ],
    },
    cita: {
      texto: 'Escuchar estas historias me recuerda por qué vale la pena contar lo que otros hacen.',
      autor: 'Rocío Periago',
    },
  },
  {
    // Material de juntoscambiamoselmundo.com (bloque «Ángel Camino. Cincuenta años, cinco vídeos.», dic. 2026)
    slug: '50-en-camino',
    categoria: 'podcast',
    categoriaLabel: 'Vídeo documental',
    titulo: '50 en camino',
    seoTitulo: 'Documental 50 en camino',
    cliente: 'Ángel Camino Lamelas',
    año: '2024',
    ubicacion: 'Madrid',
    tags: ['Documental', 'Vídeo', 'Guion'],
    imagenPortada: '/images/servicios/50-en-camino/bodas-de-oro-28-junio.webp',
    resumenCard:
      'Cincuenta años, cinco vídeos: un documental, una pieza corta y las tres celebraciones de las bodas de oro sacerdotales de Ángel Camino Lamelas.',
    subtitulo:
      'Cincuenta años, cinco vídeos. En 2024, por sus bodas de oro sacerdotales, contamos en vídeo la vida de Ángel Camino Lamelas.',
    cuerpoTitulo: 'Vivir al servicio de la comunidad',
    cuerpoParrafos: [
      'Ángel Camino Lamelas nació en Santander en 1949. Empezó como seminarista, impulsó los grupos juveniles agustinos Tagaste y Casiciaco, fue párroco de dos iglesias de Madrid y, durante casi una década, vicario de la Archidiócesis de Madrid.',
      'Para celebrar sus cincuenta años de sacerdocio, contamos su vida en cinco vídeos: un documental, una pieza corta y las tres celebraciones de junio.',
      'El documental recorre las etapas de su vida contadas por él mismo.',
    ],
    elProyecto:
      'Una web y una serie de vídeos como memoria y homenaje a las etapas de la vida de Ángel Camino Lamelas, con motivo de sus bodas de oro sacerdotales.',
    miTrabajo: [
      'Idea, guion y voz del documental y de la pieza corta',
      'Entrevista a Ángel Camino',
      'Grabación de las tres celebraciones de junio',
      'Producción y edición de los cinco vídeos',
      'Web del proyecto, 50encamino.org, con Testeha Estudio',
    ],
    resultado:
      'Cinco vídeos publicados, casi dos horas en total, que reúnen la memoria de cincuenta años al servicio de la comunidad.',
    cta: { texto: 'Ver el documental', url: 'https://www.youtube.com/watch?v=d8iO-0-vNxY' },
    videos: [
      { tipo: 'Documental', titulo: 'Vivir al servicio de la comunidad', duracion: '27:58', url: 'https://www.youtube.com/watch?v=d8iO-0-vNxY', imagen: '/images/servicios/50-en-camino/documental.webp', pos: '50% 12%' },
      { tipo: 'Pieza corta', titulo: '50 años en camino', duracion: '7:20', url: 'https://www.youtube.com/watch?v=qbS-jZCoijo', imagen: '/images/servicios/50-en-camino/50-anos-en-camino.webp', pos: '50% 25%' },
      { tipo: 'Celebración', titulo: 'Bodas de oro, 21 de junio', duracion: '22:25', url: 'https://www.youtube.com/watch?v=KhUaiU5NYe4', imagen: '/images/servicios/50-en-camino/bodas-de-oro-21-junio.webp', pos: '50% 40%' },
      { tipo: 'Celebración', titulo: 'Bodas de oro, 28 de junio', duracion: '23:31', url: 'https://www.youtube.com/watch?v=YRNt6UHO7rc', imagen: '/images/servicios/50-en-camino/bodas-de-oro-28-junio.webp', pos: '62% 30%' },
      { tipo: 'Celebración', titulo: 'Bodas de oro, 29 de junio', duracion: '24:03', url: 'https://www.youtube.com/watch?v=4CMOLw45FeE', imagen: '/images/servicios/50-en-camino/bodas-de-oro-29-junio.webp', pos: '45% 50%' },
    ],
  },
  {
    // Material: achalay.es/abrepuertas y datos de Francisco (dic. 2026)
    slug: 'abre-puertas',
    categoria: 'estrategia',
    categoriaLabel: 'Campaña y landing',
    titulo: 'Abre Puertas',
    seoTitulo: 'Campaña Abre Puertas con IE University y Achalay',
    seoDescripcion: 'Campaña y landing de Achalay con IE University para abrir oportunidades a personas con dificultades: coordinación, contenidos y web con Testeha.',
    cliente: 'IE University y Achalay',
    año: '2026',
    ubicacion: 'Madrid',
    tags: ['Campaña', 'Landing', 'Contenidos'],
    imagenPortada: '/images/servicios/abre-puertas/landing-abre-puertas.webp',
    resumenCard:
      'Campaña de Achalay con IE University: coordinación entre ambas entidades, landing de la campaña y contenidos para la web.',
    subtitulo:
      'Una campaña de Achalay, nacida con alumnos del Máster en Dirección Creativa, Contenidos y Branding de IE University, para abrir oportunidades a personas en riesgo de exclusión.',
    cuerpoTitulo: 'Hay puertas que nunca se abren solas',
    cuerpoParrafos: [
      'Abre Puertas es la campaña de la Asociación Achalay para dar a conocer su trabajo con personas en riesgo de exclusión, especialmente personas con discapacidad intelectual, y sumar socios, donantes y voluntarios.',
      'La idea nació como trabajo final de alumnos del Máster en Dirección Creativa, Contenidos y Branding de IE University. Coordiné a Achalay y a IE University para llevarla a cabo, y desde Testeha Estudio hicimos la landing de la campaña y sus contenidos.',
    ],
    elProyecto:
      'Campaña de sensibilización y captación de Achalay, desarrollada en colaboración con IE University.',
    miTrabajo: [
      'Coordinación entre Achalay e IE University',
      'Desarrollo de la campaña',
      'Landing de la campaña, con Testeha Estudio',
      'Contenidos para la web',
    ],
    resultado:
      'Una página propia, achalay.es/abrepuertas, que cuenta el trabajo de Achalay (695 personas beneficiarias, 4 proyectos y más de 100 voluntarios) y lleva a hacerse socio, donar o ayudar.',
    cta: { texto: 'Ver la campaña', url: 'https://achalay.es/abrepuertas/' },
    enlaceExtra: { texto: 'Ver el reel en Instagram', url: 'https://www.instagram.com/reel/DZ4atb5OHIx/' },
    agradecimientos: {
      proyectoPara: { nombre: 'IE University', logo: '/images/logos/ie-university.svg' },
      etiqueta: 'Con',
      agradecimientosA: [{ nombre: 'Achalay', logo: '/images/logos/achalay.png' }],
    },
  },
  {
    // Material: avantsocial.es y datos de Francisco (dic. 2026)
    slug: 'avant-integracion-social',
    categoria: 'estrategia',
    categoriaLabel: 'Web, contenidos y SEO',
    titulo: 'AVANT Integración Social',
    seoTitulo: 'Web y SEO para AVANT Integración Social',
    seoDescripcion: 'Nueva web, contenidos y SEO para un Centro Especial de Empleo de Alcobendas que crea empleo estable para personas con discapacidad.',
    cliente: 'AVANT Integración Social',
    año: 'Desde 2026',
    ubicacion: 'Alcobendas, Madrid',
    tags: ['Web', 'Contenidos', 'SEO'],
    imagenPortada: '/images/servicios/avant/blog-avant.webp',
    resumenCard:
      'Nueva web, estrategia de contenidos y SEO para un Centro Especial de Empleo que crea empleo estable para personas con discapacidad.',
    subtitulo:
      'Nueva web, estrategia de contenidos y posicionamiento para un Centro Especial de Empleo de Alcobendas que crea empleo estable y adaptado para personas con discapacidad.',
    cuerpoTitulo: 'La inclusión laboral, contada con rigor',
    cuerpoParrafos: [
      'AVANT Integración Social es un Centro Especial de Empleo acreditado por la Comunidad de Madrid. Presta servicios integrales para edificios y comunidades (recepción, conserjería, limpieza y mantenimiento) con plantillas formadas por personas con discapacidad.',
      'Desde 2026, en Testeha Estudio diseñamos y desarrollamos su nueva web y nos ocupamos de sus contenidos: artículos sobre la inclusión laboral de personas con discapacidad, herramientas como la calculadora de la cuota de reserva del 2 % y las noticias de la entidad.',
      'El trabajo continúa cada mes con SEO, analítica web y nuevas publicaciones.',
    ],
    elProyecto:
      'Diseño y desarrollo de la nueva web de AVANT Integración Social, estrategia de contenidos y posicionamiento orgánico continuado.',
    miTrabajo: [
      'Arquitectura de la información y redacción de los contenidos de la web',
      'Estrategia de contenidos y publicación periódica en el blog sobre inclusión laboral de personas con discapacidad',
      'SEO on-page: palabras clave, metadatos, encabezados y enlazado interno',
      'Posicionamiento orgánico (SEO) y seguimiento de resultados',
      'Analítica web: medición, informes y propuestas de mejora',
      'Diseño y desarrollo web, con Testeha Estudio',
    ],
    resultado:
      'Una web propia, avantsocial.es, con servicios, integración social, bolsa de empleo y una calculadora de la cuota del 2 %, y un blog con publicaciones periódicas.',
    piezasTitulo: 'Algunas publicaciones',
    piezas: [
      { titulo: 'El primer paso hacia la inclusión laboral: Juan Figueroa, en Intereconomía', fecha: 'Diciembre 2026', url: 'https://avantsocial.es/juan-figueroa-intereconomia-inclusion-laboral/' },
      { titulo: 'El Ayuntamiento de Alcobendas visita AVANT Integración Social para conocer nuestro modelo de inclusión laboral', fecha: 'Julio 2026', url: 'https://avantsocial.es/ayuntamiento-alcobendas-visita-avant-integracion-social/' },
      { titulo: 'Grupo Fiteni, asociado de AICA, presente en el 50 aniversario de AICA', fecha: 'Junio 2026', url: 'https://avantsocial.es/grupo-fiteni-50-aniversario-aica/' },
    ],
    cta: { texto: 'Visitar avantsocial.es', url: 'https://avantsocial.es/' },
  },
  {
    slug: 'avant-servicios',
    categoria: 'estrategia',
    categoriaLabel: 'Contenidos y reportajes',
    titulo: 'AVANT Servicios',
    seoTitulo: 'Contenidos y reportajes para AVANT Servicios',
    seoDescripcion: 'Diez años de contenidos web para una empresa de servicios integrales de Madrid y la serie de reportajes «Héroes sin capa» durante la pandemia.',
    cliente: 'AVANT Servicios',
    año: 'Desde 2016',
    ubicacion: 'Alcobendas, Madrid',
    tags: ['Contenidos', 'Reportajes', 'Web'],
    imagenPortada: '/images/servicios/avant-servicios/web-avant-servicios.webp',
    resumenCard:
      'Diez años de contenidos para una empresa de servicios integrales, con la serie de reportajes «Héroes sin capa» durante la pandemia.',
    subtitulo:
      'Diez años al frente de los contenidos de una empresa de servicios integrales para comunidades y empresas de Madrid, con una serie de reportajes durante la pandemia: «Héroes sin capa».',
    cuerpoTitulo: 'Héroes sin capa',
    cuerpoParrafos: [
      'AVANT Servicios presta servicios de recepción, conserjería, limpieza, control de accesos, jardinería y mantenimiento a comunidades de vecinos y empresas de la Comunidad de Madrid. Forma parte del Grupo Fiteni y tiene su oficina en Alcobendas.',
      'Desde hace diez años me ocupo de los contenidos de su web: los escribo, los planifico y publico los artículos del blog. La web la hicimos en Testeha Estudio.',
      'Durante el confinamiento de 2020 escribí «Héroes sin capa», una serie de reportajes que puso en valor el trabajo de los colectivos que seguían trabajando mientras la mayoría de la población estaba en casa: farmacias, pequeño comercio, clínicas veterinarias, servicios de limpieza.',
    ],
    elProyecto:
      'Responsable de los contenidos de la web de AVANT Servicios: redacción, planificación y publicación del blog, y reportajes propios como la serie «Héroes sin capa».',
    miTrabajo: [
      'Responsable de los contenidos de la web',
      'Redacción y publicación de los artículos del blog',
      'Serie de reportajes «Héroes sin capa» (2020)',
      'Diseño y desarrollo web, con Testeha Estudio',
    ],
    resultado:
      'Una web con contenido propio y continuado durante una década, y una serie de reportajes que dio visibilidad a trabajos esenciales durante la pandemia.',
    piezasTitulo: 'Héroes sin capa, la serie',
    piezas: [
      { titulo: 'La gran labor de las farmacias de Alcobendas frente al coronavirus', fecha: 'Abril 2020', url: 'https://avantservicios.com/farmacias-de-alcobendas/' },
      { titulo: 'La importancia del pequeño comercio durante la crisis del coronavirus', fecha: 'Abril 2020', url: 'https://avantservicios.com/pequeno-comercio-alcobendas/' },
      { titulo: 'Mucho más que cuidar perros y gatos. Veterinarios, profesionales sanitarios muchas veces invisibilizados', fecha: 'Mayo 2020', url: 'https://avantservicios.com/clinicas-veterinarias-alcobendas/' },
      { titulo: 'Los servicios de limpieza, un colectivo olvidado pero fundamental', fecha: 'Diciembre 2020', url: 'https://avantservicios.com/servicios-limpieza/' },
    ],
    cta: { texto: 'Visitar avantservicios.com', url: 'https://avantservicios.com/' },
  },
  {
    slug: 'viajar-con-los-sentidos',
    categoria: 'creatividad',
    categoriaLabel: 'Taller',
    titulo: 'Viajar con los sentidos',
    seoTitulo: 'Taller Viajar con los sentidos en Lorca',
    cliente: 'Ayuntamiento de Lorca',
    año: '2026',
    ubicacion: 'Lorca, Murcia',
    tags: ['Taller', 'Lectura', 'Cuadernos de viaje'],
    imagenPortada: '/images/servicios/viajar-con-los-sentidos/taller-biblioteca-pilar-barnes.webp',
    resumenCard:
      'Taller de cuadernos de viaje a partir de un texto literario para jóvenes lectores de la Red de Bibliotecas de Lorca.',
    subtitulo:
      'Un taller de creación de cuadernos de viaje a partir de un texto literario, para jóvenes lectores, en la Biblioteca Municipal Pilar Barnés de Lorca.',
    cuerpoTitulo: 'Un destino contado con los cinco sentidos',
    cuerpoParrafos: [
      'El 20 de abril de 2026 impartí el taller «Viajar con los sentidos» en la Biblioteca Municipal Pilar Barnés, en dos sesiones de mañana para estudiantes de secundaria.',
      'El taller parte de una lectura previa. Con ella, cada asistente elabora su propio cuaderno de viaje: explora un destino y su entorno a través de los cinco sentidos.',
      'Formó parte del programa municipal por el Día Internacional del Libro y del ciclo juvenil «8 días JL», dentro del proyecto «Leer, comprender y crear: La lectura, una reacción en cadena» de la Red Municipal de Bibliotecas de Lorca, subvencionado en parte por el Ministerio de Cultura.',
    ],
    elProyecto:
      'Taller de escritura y creación de cuadernos de viaje para jóvenes lectores, dentro de la programación de la Red Municipal de Bibliotecas de Lorca.',
    miTrabajo: [
      'Diseño del taller a partir de un texto literario',
      'Impartición de dos sesiones con alumnado de secundaria',
      'Acompañamiento en la creación de cada cuaderno de viaje',
    ],
    resultado:
      'Dos sesiones en la Biblioteca Pilar Barnés en las que cada participante salió con su propio cuaderno de viaje.',
    piezasTitulo: 'Lo que se publicó',
    piezas: [
      { titulo: 'Crónica del taller en el blog de la Red Municipal de Bibliotecas de Lorca', fecha: 'Abril 2026', url: 'https://bibliotecasmunicipalesdelorca.blogspot.com/2026/04/viajar-con-los-sentidos-con-rocio.html' },
      { titulo: 'Convocatoria en la web del Ayuntamiento de Lorca', fecha: 'Abril 2026', url: 'https://www.lorca.es/noticias/noticias.asp?idn=19761' },
      { titulo: 'Programa del Día del Libro y del ciclo «8 días JL»', fecha: 'Abril 2026', url: 'https://www.lorca.es/noticias/noticias.asp?idn=19815' },
      { titulo: 'La publicación de las bibliotecas de Lorca en Instagram', fecha: 'Abril 2026', url: 'https://www.instagram.com/p/DX7IpP2gA2K/' },
    ],
  },
  {
    slug: 'agencia-bis',
    categoria: 'estrategia',
    categoriaLabel: 'Estrategia y contenidos',
    titulo: 'Estrategia y contenidos digitales',
    cliente: 'Agencia Bis',
    año: 'Contenido pendiente',
    ubicacion: 'Contenido pendiente',
    tags: ['Estrategia', 'Contenidos', 'RRSS'],
    imagenPortada: '',
    resumenCard: 'Estrategia de contenidos y redacción para Agencia Bis.',
    subtitulo: 'Contenido pendiente de confirmar con Rocío.',
    cuerpoTitulo: 'Contenido pendiente',
    cuerpoParrafos: ['Esta ficha está a la espera de los detalles definitivos del proyecto.'],
    elProyecto: 'Contenido pendiente.',
    miTrabajo: ['Contenido pendiente'],
    resultado: 'Contenido pendiente.',
    pendiente: true,
  },
  {
    slug: 'juntos-cambiamos-el-mundo',
    categoria: 'podcast',
    categoriaLabel: 'Podcast y producción',
    titulo: 'Serie de podcasts de impacto social',
    cliente: 'Juntos Cambiamos el Mundo',
    año: '2019 – 2025',
    ubicacion: 'Contenido pendiente',
    tags: ['Podcast', 'Producción', 'Impacto social'],
    imagenPortada: '',
    resumenCard: 'Producción de una serie de podcasts de impacto social para Juntos Cambiamos el Mundo.',
    subtitulo: 'Contenido pendiente de confirmar con Rocío.',
    cuerpoTitulo: 'Contenido pendiente',
    cuerpoParrafos: ['Esta ficha está a la espera de los detalles definitivos del proyecto.'],
    elProyecto: 'Contenido pendiente.',
    miTrabajo: ['Contenido pendiente'],
    resultado: 'Contenido pendiente.',
    pendiente: true,
  },
];

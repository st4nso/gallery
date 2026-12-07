export type Motion =
  | 'still'
  | 'drift-a'
  | 'drift-b'
  | 'drift-c'
  | 'float';

export type GalleryLayout =
  | 'full'
  | 'wide'
  | 'medium-left'
  | 'medium-right'
  | 'small-left'
  | 'small-right'
  | 'pair-left'
  | 'pair-right';

export type ProjectCredit = {
  label: string;
  value: string;
};

export type FieldSettings = {
  x: number;
  y: number;
  width: number;
  imageHeight?: number;
  fit?: 'cover' | 'contain';
  objectPosition?: string;
  opacity?: number;
  z?: number;
};

export type Project = {
  slug: string;
  title: string;
  year: string;
  type: string;

  roles: string[];
  categories: string[];

  description: string;

  hero?: string;

  /*
  Projetos como ARQUIVO P&B podem usar
  uma imagem diferente a cada visita.
  */
  randomHero?: boolean;

  fieldImage?: string;
  fieldVideo?: string;

  gallery: string[];

  videos?: string[];

  credits: ProjectCredit[];

  editorialIntro?: string;

  galleryLayout?: GalleryLayout[];

  nextProject?: string;

  relation?: 'scroll';

  zone?:
    | 'scroll'
    | 'fashion'
    | 'music'
    | 'live'
    | 'archive';

  motion?: Motion;

  field?: FieldSettings;
};






export const projects: Project[] = [

  /*
  =========================================================
  SCROLL
  =========================================================
  */

  {
    slug: 'scroll',

    title: 'SCROLL',

    year: '2025—2026',

    type:
      'Pesquisa / publicação / fotografia de moda',

    roles: [
      'Pesquisa',
      'Direção de arte',
      'Fotografia',
      'Styling',
      'Edição',
      'Design editorial'
    ],

    categories: [
      'direção de arte',
      'fotografia',
      'styling',
      'edição',
      'design editorial'
    ],

    description:
      'Scroll: desejo e visualidade na cultura algorítmica. Pesquisa desenvolvida ao longo de um ano articulando fotografia de moda, pós-fotografia, circulação de imagens, iconofagia, desejo, encenação e sistemas contemporâneos de visibilidade.',

    gallery: [],

    credits: [
      {
        label: 'Concepção e pesquisa',
        value: 'Lucas Stanso'
      },

      {
        label: 'Direção de imagem',
        value: 'Lucas Stanso'
      },

      {
        label: 'Design editorial',
        value: 'Lucas Stanso'
      },

      {
        label: 'Orientação',
        value:
          'Prof. Esp. Marcio Banfi e Prof. Dr. João Marcos da Silva'
      }
    ],

    motion: 'still',

    field: {
      x: 825,
      y: 650,
      width: 610,
      imageHeight: 170,
      opacity: 1,
      z: 10
    },

    zone: 'scroll'
  },



  /*
  =========================================================
  NOMOFOBIA
  =========================================================
  */

  {
    slug: 'nomofobia',

    title: 'NOMOFOBIA',

    year: '2026',

    type: 'Editorial',

    roles: [
      'Fotografia',
      'Direção de arte',
      'Styling',
      'Edição'
    ],

    categories: [
      'fotografia',
      'direção de arte',
      'styling',
      'edição'
    ],

    description:
      'NOMOFOBIA aproxima hiperconectividade, dependência tecnológica e linguagem clínica. O corpo fotografado aparece simultaneamente como paciente, superfície de observação e interface.',

    editorialIntro:
      'NOMOFOBIA parte da hiperconectividade e da dependência das telas para construir uma situação de diagnóstico. A linguagem hospitalar transforma o corpo em paciente, produto e interface, enquanto dispositivos, monitoramento e encenação aproximam cuidado, controle e consumo de imagem.',

    hero:
      '/images/nomofobia/nomofobia-1.webp',

    fieldImage:
      '/images/nomofobia/nomofobia-3.webp',

    gallery: [
      '/images/nomofobia/nomofobia-2.webp',
      '/images/nomofobia/nomofobia-3.webp',
      '/images/nomofobia/nomofobia-4.webp',
      '/images/nomofobia/nomofobia-5.webp',
      '/images/nomofobia/nomofobia-6.webp',
      '/images/nomofobia/nomofobia-7.webp',
      '/images/nomofobia/nomofobia-8.webp',
      '/images/nomofobia/nomofobia-9.webp',
      '/images/nomofobia/nomofobia-10.webp',
      '/images/nomofobia/nomofobia-11.webp',
      '/images/nomofobia/nomofobia-12.webp',
      '/images/nomofobia/nomofobia-13.webp'
    ],

    galleryLayout: [
      'wide',
      'medium-left',
      'small-right',
      'medium-right',
      'wide',
      'pair-left',
      'pair-right',
      'full',
      'medium-right',
      'medium-left',
      'medium-right',
      'wide'
    ],

    nextProject: 'plt',

    credits: [
      {
        label: 'Direção de arte',
        value: 'Lucas Stanso'
      },

      {
        label: 'Fotografia',
        value: 'Lucas Stanso e Nuriê Ross'
      },

      {
        label: 'Styling',
        value: 'Lucas Stanso e Gika Corbane'
      },

      {
        label: 'Edição de moda',
        value: 'Lucas Stanso e Phel'
      },

      {
        label: 'Iluminação',
        value: 'Nuriê Ross'
      },

      {
        label: 'Modelos',
        value: 'Blue Sanders e Helena Bohn'
      },

      {
        label: 'MUA',
        value: 'Mimi de Maria'
      },

      {
        label: 'Edição',
        value: 'Lucas Stanso'
      },

      {
        label: 'Confecção de roupas',
        value: 'Lucas Stanso e Phel'
      },

      {
        label: 'Parceiros',
        value:
          'Pandora’s Box e Acervo Utimura'
      },

      {
        label: 'Agradecimentos',
        value:
          'Isaque Rovari e Renato Almeida'
      }
    ],

    relation: 'scroll',

    motion: 'still',

    field: {
      x: 140,
      y: 160,
      width: 455,
      imageHeight: 540,
      fit: 'cover',
      objectPosition: 'center center',
      opacity: 1,
      z: 9
    },

    zone: 'scroll'
  },



  /*
  =========================================================
  PLT
  =========================================================
  */

  {
    slug: 'plt',

    title: 'PLT',

    year: '2026',

    type: 'Editorial',

    roles: [
      'Fotografia',
      'Direção de arte',
      'Styling',
      'Edição'
    ],

    categories: [
      'fotografia',
      'direção de arte',
      'styling',
      'edição'
    ],

    description:
      'PLT desloca o olhar da superfície final da roupa para sua estrutura construtiva. Moldes de papel, volumes e processos normalmente invisíveis passam a constituir o próprio vestuário.',

    editorialIntro:
      'PLT parte da modelagem como linguagem visual. O editorial aproxima roupa, molde e experimento para construir silhuetas entre o vestível e o protótipo. Papel kraft, fita, impressão e volume aparecem como matéria de imagem e como estrutura de moda.',

    hero:
      '/images/plt/IMG_0131.webp',

    fieldImage:
      '/images/plt/IMG_0131.webp',

    gallery: [
      '/images/plt/IMG_0119.webp',
      '/images/plt/IMG_0099.webp',
      '/images/plt/IMG_0090.webp',
      '/images/plt/IMG_0024.webp',
      '/images/plt/IMG_0060.webp',
      '/images/plt/IMG_0031-2.webp'
    ],

    galleryLayout: [
      'wide',
      'medium-left',
      'small-right',
      'wide',
      'pair-left',
      'pair-right',
      'wide'
    ],

    nextProject: 'feed',

    credits: [
      {
        label: 'Direção de arte',
        value: 'Lucas Stanso'
      },

      {
        label: 'Fotografia e edição',
        value: 'Lucas Stanso'
      },

      {
        label: 'Styling',
        value: 'Lucas Stanso'
      },

      {
        label: 'Assistência de styling',
        value: 'Phel e Renato Almeida'
      },

      {
        label: 'Iluminação',
        value: 'Lucas Stanso'
      },

      {
        label: 'Modelo',
        value: 'Julia Maestri'
      },

      {
        label: 'MUA',
        value: 'Mimi de Maria'
      },

      {
        label: 'Confecção',
        value:
          'Lucas Stanso, Phel e Renato Almeida'
      }
    ],

    relation: 'scroll',

    motion: 'drift-a',

    field: {
      x: 760,
      y: 1110,
      width: 255,
      imageHeight: 335,
      fit: 'cover',
      objectPosition: 'center center',
      opacity: 1,
      z: 8
    },

    zone: 'scroll'
  },



  /*
  =========================================================
  FEED
  =========================================================
  */

  {
    slug: 'feed',

    title: 'FEED',

    year: '2026',

    type: 'Still / Editorial',

    roles: [
      'Fotografia',
      'Direção de arte',
      'Edição'
    ],

    categories: [
      'fotografia',
      'direção de arte',
      'edição'
    ],

    description:
      'Partindo da estética do still fotográfico, FEED observa a transformação do produto em conteúdo visual destinado à circulação, ao engajamento e à produção de desejo.',

    hero:
      '/images/feed/_M2A9658-Editar-Editar.webp',

    fieldImage:
      '/images/feed/_M2A9689.webp',

    gallery: [
      '/images/feed/_M2A9708.webp',
      '/images/feed/_M2A9685.webp',
      '/images/feed/_M2A9677-Editar.webp',
      '/images/feed/_M2A9689.webp',
      '/images/feed/_M2A9647.webp',
      '/images/feed/_M2A9696.webp',
      '/images/feed/_M2A9680.webp'
    ],

    nextProject: 'irl',

    credits: [
      {
        label: 'Direção de arte',
        value: 'Lucas Stanso'
      },

      {
        label: 'Fotografia e edição',
        value: 'Lucas Stanso'
      },

      {
        label: 'Iluminação',
        value:
          'Nuriê Ross e Gabrielle Scibor'
      },

      {
        label: 'Sapato',
        value: 'Lucca Reboredo'
      },

      {
        label: 'Bolsa',
        value: 'Laura Menezes'
      }
    ],

    relation: 'scroll',

    motion: 'drift-b',

    field: {
      x: 1660,
      y: 730,
      width: 260,
      imageHeight: 360,
      fit: 'contain',
      objectPosition: 'center center',
      opacity: 1,
      z: 8
    },

    zone: 'scroll'
  },



  /*
  =========================================================
  IRL
  =========================================================
  */

  {
    slug: 'irl',

    title: 'IRL',

    year: '2026',

    type: 'Editorial',

    roles: [
      'Fotografia',
      'Direção de arte',
      'Styling',
      'Edição'
    ],

    categories: [
      'fotografia',
      'direção de arte',
      'styling',
      'edição'
    ],

    description:
      'IRL trabalha a posição simultânea de observador e observado. A câmera acompanha um personagem pela cidade enquanto sua atenção permanece capturada pela tela.',

    hero:
      '/images/irl/foto10.webp',

    fieldImage:
      '/images/irl/foto3.webp',

    /*
    foto10 é hero e não se repete.
    */

    gallery: [
      '/images/irl/foto11.webp',
      '/images/irl/foto14.webp',
      '/images/irl/foto15.webp',
      '/images/irl/foto17.webp',
      '/images/irl/foto18.webp',
      '/images/irl/foto19.webp',
      '/images/irl/foto3.webp',
      '/images/irl/foto4.webp',
      '/images/irl/foto5.webp',
      '/images/irl/foto9.webp'
    ],

    nextProject:
      'nomofobia',

    credits: [
      {
        label: 'Direção de arte',
        value: 'Lucas Stanso'
      },

      {
        label: 'Fotografia e edição',
        value: 'Lucas Stanso'
      },

      {
        label: 'Styling',
        value:
          'Lucas Stanso e Raphael Nunes'
      },

      {
        label: 'Modelo',
        value:
          'Kim Zambelli Terra'
      },

      {
        label: 'Ilustração / MUA',
        value: 'Mimi de Maria'
      },

      {
        label: 'Serigrafia',
        value:
          'Lucas Stanso e Fernando Rocha — Fresh Lab Atelier'
      },

      {
        label:
          'Confecção de acessórios',

        value:
          'Lucas Stanso, Renato Almeida e Laura Menezes'
      },

      {
        label:
          'Confecção de roupas',

        value:
          'Lucas Stanso, Khel Sued, Phel e Renato Almeida'
      }
    ],

    relation: 'scroll',

    motion: 'drift-c',

    field: {
      x: 1600,
      y: 1450,
      width: 205,
      imageHeight: 275,
      fit: 'cover',
      objectPosition: 'center center',
      opacity: 1,
      z: 7
    },

    zone: 'scroll'
  },



  /*
  =========================================================
  PALATO
  =========================================================
  */

  {
    slug: 'palato',

    title: 'PALATO',

    year: '2026',

    type: 'Editorial',

    roles: [
      'Fotografia',
      'Direção de arte',
      'Edição'
    ],

    categories: [
      'fotografia',
      'direção de arte',
      'edição'
    ],

    description: '',

    hero:
      '/images/palato/foto-1.webp',

    fieldImage:
      '/images/palato/foto-11.webp',

    gallery: [
      '/images/palato/foto-9805.webp',
      '/images/palato/foto-1-4.webp',
      '/images/palato/foto-2.webp',
      '/images/palato/foto-1-6.webp',
      '/images/palato/foto-4.webp',
      '/images/palato/foto-5.webp',
      '/images/palato/foto-3.webp',
      '/images/palato/foto-8.webp',
      '/images/palato/foto-9.webp',
      '/images/palato/foto-7.webp',
      '/images/palato/foto-6.webp',
      '/images/palato/foto-11.webp',
      '/images/palato/foto-10.webp'
    ],

    credits: [
      {
        label: 'Direção criativa',
        value: 'Clara Ruiz'
      },

      {
        label: 'Direção de arte',
        value: 'Clara Ruiz, Italo G e Lucas Stanso'
      },

      {
        label: 'Styling',
        value: 'Clara Ruiz e Gustavo Belmonte'
      },

      {
        label: 'Fotografia',
        value: 'Lucas Stanso'
      },

      {
        label: 'Beauty',
        value: 'Clara Prado'
      },

      {
        label: 'Modelos',
        value: 'Bella Nabel, José Fornanciari e Maria Rabelo'
      }
    ],

    motion: 'still',

    field: {
      x: 1110,
      y: 960,

      width: 400,

      imageHeight: 500,

      fit: 'cover',

      objectPosition:
        'center center',

      opacity: 1,

      z: 9
    },

    zone: 'fashion'
  },

  /*
  =========================================================
  CORPO SIMBÓLICO
  =========================================================
  */

  {
    slug: 'corpo-simbolico',

    title: 'CORPO SIMBÓLICO',

    year: '2026',

    type: 'Fotografia / Joalheria',

    roles: [
      'Fotografia',
      'Edição'
    ],

    categories: [
      'fotografia',
      'edição'
    ],

    description: '',

    hero:
      '/images/corpo-simbolico/foto-4.webp',

    fieldImage:
      '/images/corpo-simbolico/foto-10.webp',

    gallery: [
      '/images/corpo-simbolico/foto-3.webp',
      '/images/corpo-simbolico/foto-1.webp',
      '/images/corpo-simbolico/foto-6.webp',
      '/images/corpo-simbolico/foto-9.webp',
      '/images/corpo-simbolico/foto-5.webp',
      '/images/corpo-simbolico/foto-2.webp',
      '/images/corpo-simbolico/foto-7.webp',
      '/images/corpo-simbolico/foto-8.webp',
      '/images/corpo-simbolico/foto-10.webp'
    ],

    credits: [
      {
        label: 'Joias e direção',
        value: 'Jade Russi'
      },

      {
        label: 'Fotografia',
        value: 'Lucas Stanso'
      },

      {
        label: 'Modelos',
        value: 'Emily, Sofia, Lorena e Julia'
      }
    ],

    motion: 'still',

    field: {
      x: 700,
      y: 150,

      width: 300,

      imageHeight: 400,

      fit: 'cover',

      objectPosition:
        'center center',

      opacity: 1,

      z: 6
    },

    zone: 'fashion'
  },

  /*
  =========================================================
  UNTITLED CRAFT
  =========================================================
  */

  {
    slug: 'untitled-craft',

    title: 'UNTITLED CRAFT',

    year: '2026',

    type: 'Editorial / Acessórios',

    roles: [
      'Fotografia',
      'Desenvolvimento das bolsas',
      'Edição'
    ],

    categories: [
      'fotografia',
      'edição'
    ],

    description: '',

    hero:
      '/images/untitled-craft/foto-9711.webp',

    fieldImage:
      '/images/untitled-craft/foto-3.webp',

    gallery: [
      '/images/untitled-craft/foto-3.webp',
      '/images/untitled-craft/foto-4.webp',
      '/images/untitled-craft/foto-1.webp',
      '/images/untitled-craft/foto-2.webp',
      '/images/untitled-craft/foto-5.webp',
      '/images/untitled-craft/foto-8.webp',
      '/images/untitled-craft/foto-6.webp',
      '/images/untitled-craft/foto-7.webp',
      '/images/untitled-craft/foto-9716.webp'
    ],

    credits: [
      {
        label: 'Bolsas',
        value: 'Lucas Stanso e Laura Menezes'
      },

      {
        label: 'Fotografia',
        value: 'Lucas Stanso'
      },

      {
        label: 'Styling',
        value: 'Nato Almeida'
      },

      {
        label: 'Produção de moda',
        value: 'Malu Perez'
      },

      {
        label: 'Maquiagem',
        value: 'Mimi de Maria'
      },

      {
        label: 'Modelo',
        value: 'Sarah Trunk'
      }
    ],

    motion: 'still',

    field: {
      x: 1120,
      y: 170,

      width: 300,

      imageHeight: 380,

      fit: 'cover',

      objectPosition:
        'center center',

      opacity: 1,

      z: 6
    },

    zone: 'fashion'
  },

  /*
  =========================================================
  SEM TÍTULO
  =========================================================
  */

  {
    slug: 'sem-titulo',

    title: 'SEM TÍTULO',

    year: '2026',

    type: 'Editorial',

    roles: [
      'Fotografia',
      'Edição'
    ],

    categories: [
      'fotografia',
      'edição'
    ],

    description: '',

    hero:
      '/images/sem-titulo/foto-12.webp',

    fieldImage:
      '/images/sem-titulo/foto-4.webp',

    gallery: [
      '/images/sem-titulo/foto-4.webp',
      '/images/sem-titulo/foto-1.webp',
      '/images/sem-titulo/foto-2.webp',
      '/images/sem-titulo/foto-3.webp',
      '/images/sem-titulo/foto-1-2.webp',
      '/images/sem-titulo/foto-5.webp',
      '/images/sem-titulo/foto-6.webp',
      '/images/sem-titulo/foto-7.webp',
      '/images/sem-titulo/foto-8.webp',
      '/images/sem-titulo/foto-9.webp',
      '/images/sem-titulo/foto-10.webp',
      '/images/sem-titulo/foto-11.webp',
      '/images/sem-titulo/foto-13.webp'
    ],

    credits: [
      {
        label: 'Designer',
        value: 'Lucas Brandolim'
      },

      {
        label: 'Modelo',
        value: 'Lucas Brandolim'
      },

      {
        label: 'Styling',
        value: 'Lucas Lagoa'
      },

      {
        label: 'Fotografia',
        value: 'Lucas Stanso'
      }
    ],

    motion: 'still',

    field: {
      x: 1150,
      y: 1580,

      width: 170,

      imageHeight: 225,

      fit: 'cover',

      objectPosition:
        'center center',

      opacity: 1,

      z: 3
    },

    zone: 'fashion'
  },

  /*
  =========================================================
  SEM DOC
  =========================================================
  */

  {
    slug: 'sem-doc',

    title: 'SEM DOC',

    year: '2026',

    type:
      'Fotografia / Música',

    roles: [
      'Fotografia'
    ],

    categories: [
      'fotografia'
    ],

    description:
      'Fotografias promocionais para Sem Doc, de Viken.',

    hero:
      '/images/sem-doc/foto1.webp',

    fieldImage:
      '/images/sem-doc/foto3.webp',

    gallery: [
      '/images/sem-doc/foto1.webp',
      '/images/sem-doc/foto10.webp',
      '/images/sem-doc/foto2.webp',
      '/images/sem-doc/foto3.webp',
      '/images/sem-doc/foto4.webp',
      '/images/sem-doc/foto5.webp',
      '/images/sem-doc/foto6.webp',
      '/images/sem-doc/foto7.webp',
      '/images/sem-doc/foto9.webp'
    ],

    credits: [
      {
        label: 'Fotografia',
        value: 'Lucas Stanso'
      },

      {
        label: 'Modelos',
        value: 'Viken e Isla'
      },

      {
        label: 'Produção executiva',
        value: 'Renato Almeida'
      },

      {
        label: 'Styling',
        value: 'Renato Almeida'
      }
    ],

    motion: 'still',

    field: {
      x: 1940,
      y: 130,
      width: 225,
      imageHeight: 275,
      fit: 'cover',
      objectPosition: 'center center',
      opacity: 1,
      z: 5
    },

    zone: 'music'
  },



  /*
  =========================================================
  PODE SE DIVERTIR + BABY CE TA ONDE?
  =========================================================
  */

  {
    slug: 'pode-se-divertir',

    title: 'PODE SE DIVERTIR + BABY CE TA ONDE?',

    year: '2026',

    type: 'Fotografia / Música',

    roles: [
      'Fotografia',
      'Edição'
    ],

    categories: [
      'fotografia',
      'edição'
    ],

    description: '',

    hero:
      '/images/pode-se-divertir/foto-21.webp',

    fieldImage:
      '/images/pode-se-divertir/foto-6.webp',

    gallery: [
      '/images/pode-se-divertir/foto-27.webp',
      '/images/pode-se-divertir/foto-1.webp',
      '/images/pode-se-divertir/foto-6.webp',
      '/images/pode-se-divertir/foto-7.webp',
      '/images/pode-se-divertir/foto-2.webp',
      '/images/pode-se-divertir/foto-4.webp',
      '/images/pode-se-divertir/foto-9.webp',
      '/images/pode-se-divertir/foto-10.webp',
      '/images/pode-se-divertir/foto-11.webp',
      '/images/pode-se-divertir/foto-12.webp',
      '/images/pode-se-divertir/foto-13.webp',
      '/images/pode-se-divertir/foto-14.webp',
      '/images/pode-se-divertir/foto-15.webp',
      '/images/pode-se-divertir/foto-16.webp',
      '/images/pode-se-divertir/foto-19.webp',
      '/images/pode-se-divertir/foto-20.webp',
      '/images/pode-se-divertir/foto-22.webp',
      '/images/pode-se-divertir/foto-24.webp'
    ],

    credits: [
      {
        label: 'Artista',
        value: 'Viken'
      },

      {
        label: 'Fotografia',
        value: 'Lucas Stanso'
      },

      {
        label: 'Styling',
        value: 'Nato Almeida'
      },

      {
        label: 'Realização',
        value: 'oro.wav'
      }
    ],

    motion: 'still',

    field: {
      x: 2230,
      y: 120,

      width: 230,

      imageHeight: 230,

      fit: 'cover',

      objectPosition:
        'center center',

      opacity: 1,

      z: 5
    },

    zone: 'music'
  },

  /*
  =========================================================
  MEMÓRIAS DE MARTE
  =========================================================
  */

  {
    slug: 'memorias-de-marte',

    title:
      'MEMÓRIAS DE MARTE',

    year: '2026',

    type:
      'Fotografia / Música',

    roles: [
      'Fotografia',
      'Edição'
    ],

    categories: [
      'fotografia',
      'edição'
    ],

    description:
      'Fotografias para Memórias de Marte, do artista Stef.',

    hero:
      '/images/steff/foto-20.webp',

    fieldImage:
      '/images/steff/foto-20.webp',

    /*
    foto-20 é hero.
    Não se repete na galeria.
    */

    gallery: [
      '/images/steff/foto-1.webp',
      '/images/steff/foto-2.webp',
      '/images/steff/foto-3.webp',

      '/images/steff/foto-5.webp',
      '/images/steff/foto-6.webp',
      '/images/steff/foto-7.webp',
      '/images/steff/foto-8.webp',

      '/images/steff/foto-10.webp',
      '/images/steff/foto-11.webp',
      '/images/steff/foto-12.webp',
      '/images/steff/foto-13.webp',
      '/images/steff/foto-14.webp',
      '/images/steff/foto-15.webp',
      '/images/steff/foto-16.webp',
      '/images/steff/foto-17.webp',
      '/images/steff/foto-18.webp',
      '/images/steff/foto-19.webp',

      '/images/steff/foto-21.webp',
      '/images/steff/foto-22.webp',
      '/images/steff/foto-23.webp',
      '/images/steff/foto-24.webp'
    ],

    credits: [
      {
        label:
          'Fotografia e edição',

        value:
          'Lucas Stanso'
      },

      {
        label: 'Realização',
        value: 'Stef'
      },

      {
        label: 'Direção',
        value: 'Isabella Gomez'
      },

      {
        label: 'Styling',
        value:
          'Renato Almeida e Guilherme Martins'
      },

      {
        label: 'Visualizer',
        value:
          'Jefferson Jukovski'
      }
    ],

    motion: 'drift-a',

    field: {
      x: 1580,
      y: 220,
      width: 230,
      imageHeight: 170,
      fit: 'cover',
      objectPosition: 'center center',
      opacity: 1,
      z: 6
    },

    zone: 'music'
  },



  /*
  =========================================================
  NUNCA MAIS DO MESMO
  =========================================================
  */

  {
    slug:
      'nunca-mais-do-mesmo',

    title:
      'NUNCA MAIS DO MESMO',

    year: '2026',

    type:
      'Fotografia / Música',

    roles: [
      'Fotografia',
      'Edição'
    ],

    categories: [
      'fotografia',
      'edição'
    ],

    description:
      'Fotografias para Nunca Mais do Mesmo, projeto de Ths com Stef.',

    hero:
      '/images/ths & stef/foto-11.webp',

    fieldImage:
      '/images/ths & stef/foto-11.webp',

    /*
    foto-11 é hero.
    foto-14 não existe.
    */

    gallery: [
      '/images/ths & stef/foto-1.webp',
      '/images/ths & stef/foto-2.webp',
      '/images/ths & stef/foto-3.webp',
      '/images/ths & stef/foto-4.webp',
      '/images/ths & stef/foto-5.webp',
      '/images/ths & stef/foto-6.webp',
      '/images/ths & stef/foto-7.webp',
      '/images/ths & stef/foto-8.webp',
      '/images/ths & stef/foto-9.webp',
      '/images/ths & stef/foto-10.webp',

      '/images/ths & stef/foto-12.webp',
      '/images/ths & stef/foto-13.webp',

      '/images/ths & stef/foto-15.webp',
      '/images/ths & stef/foto-16.webp',
      '/images/ths & stef/foto-17.webp',
      '/images/ths & stef/foto-18.webp'
    ],

    credits: [
      {
        label:
          'Fotografia e edição',

        value:
          'Lucas Stanso'
      },

      {
        label: 'Styling',

        value:
          'Renato Almeida e Guilherme Martins'
      },

      {
        label:
          'Realização e direção',

        value: 'Ths'
      },

      {
        label: 'Modelos',
        value: 'Stef e Ths'
      }
    ],

    motion: 'drift-b',

    field: {
      x: 2000,
      y: 480,
      width: 205,
      imageHeight: 265,
      fit: 'cover',
      objectPosition: 'center center',
      opacity: 1,
      z: 5
    },

    zone: 'music'
  },



  /*
  =========================================================
  I’M SO PROUD OF U
  =========================================================
  */

  {
    slug:
      'im-so-proud-of-u',

    title:
      'I’M SO PROUD OF U',

    year: '2026',

    type:
      'Styling / Artwork',

    roles: [
      'Styling',
      'Direção criativa / arte'
    ],

    categories: [
      'styling',
      'direção de arte'
    ],

    description:
      'Styling e desenvolvimento visual para I’M SO PROUD OF U, de Kweller.',

    hero:
      '/images/external/kweller-spotify.webp',

    fieldImage:
      '/images/kweller/foto kira.webp',

    gallery: [
      '/images/external/kweller-spotify.webp'
    ],

    credits: [
      {
        label:
          'Direção criativa / arte',

        value:
          'Lucas Stanso'
      },

      {
        label: 'Styling',
        value: 'Lucas Stanso'
      },

      {
        label:
          'Assistência de styling',

        value:
          'Renato Almeida e Heron Santos'
      },

      {
        label: 'Fotografia',
        value: 'Kira'
      },

      {
        label: 'Realização',
        value: 'Navii Ent'
      },

      {
        label: 'Visualizer',
        value: 'prodbydyh'
      }
    ],

    motion: 'float',

    field: {
      x: 2370,
      y: 400,

      width: 135,

      imageHeight: 165,

      fit: 'cover',

      objectPosition:
        'center center',

      opacity: 0.67,

      z: 2
    },

    zone: 'music'
  },



  /*
  =========================================================
  SENTINEL
  =========================================================
  */

  {
    slug: 'sentinel',

    title: 'SENTINEL@404',

    year: '2025',

    type: 'Editorial',

    roles: [
      'Fotografia',
      'Edição'
    ],

    categories: [
      'fotografia',
      'edição'
    ],

    description:
      'Editorial desenvolvido para o projeto de conclusão de Gika Corbane, articulando cultura digital, ciberespaço e referências de Serial Experiments Lain.',

    hero:
      '/images/sentinel/IMG_5018.webp',

    fieldImage:
      '/images/sentinel/IMG_5019 limiar.webp',

    /*
    IMG_5018 é hero.
    Não se repete.
    */

    gallery: [
      '/images/sentinel/IMG_5019 limiar.webp',

      '/images/sentinel/IMG_5281.webp',

      '/images/sentinel/IMG_5371.webp',

      '/images/sentinel/IMG_5472.webp'
    ],

    credits: [
      {
        label: 'Fotografia',
        value: 'Lucas Stanso'
      },

      {
        label: 'Direção',
        value:
          'Gika Corbane e Pedro Fanazaro'
      },

      {
        label: 'Styling',
        value: 'Gika Corbane'
      },

      {
        label: 'Modelo',
        value: 'Gika Corbane'
      },

      {
        label: 'Beauty',
        value: 'Laura Menezes'
      },

      {
        label: 'Cenografia',
        value: 'Nuriê Ross'
      },

      {
        label: 'Vídeo',
        value: 'Pedro Fanazaro'
      }
    ],

    motion: 'float',

    field: {
      x: 2110,
      y: 1100,

      width: 235,

      imageHeight: 310,

      fit: 'cover',

      opacity: 0.76,

      z: 4
    },

    zone: 'fashion'
  },



  /*
  =========================================================
  DJ SMOKE
  =========================================================
  */

  {
    slug: 'dj-smoke',

    title: 'DJ SMOKE',

    year: '2025',

    type:
      'Fotografia / Música',

    roles: [
      'Fotografia',
      'Styling'
    ],

    categories: [
      'fotografia',
      'styling'
    ],

    description:
      'Retrato e imagem de artista.',

    hero:
      '/images/smoke/foto10.webp',

    fieldImage:
      '/images/smoke/foto7.webp',

    /*
    foto10 é hero.
    Não se repete na galeria.
    */

    gallery: [
      '/images/smoke/foto2.webp',
      '/images/smoke/foto8.webp',
      '/images/smoke/foto12.webp',
      '/images/smoke/foto11.webp',
      '/images/smoke/foto5.webp',
      '/images/smoke/foto15.webp',
      '/images/smoke/foto13.webp',
      '/images/smoke/foto16.webp',
      '/images/smoke/foto17.webp',
      '/images/smoke/foto21.webp',
      '/images/smoke/foto20.webp',
      '/images/smoke/foto23.webp',
      '/images/smoke/foto24.webp',
      '/images/smoke/foto25.webp',
      '/images/smoke/foto7.webp'
    ],

    credits: [
      {
        label: 'Fotografia',
        value: 'Lucas Stanso'
      },

      {
        label: 'Artista',
        value: 'DJ Smoke'
      },

      {
        label:
          'Produção de moda',

        value:
          'Renato Almeida'
      },

      {
        label: 'Styling',
        value: 'Lucas Stanso'
      }
    ],

    motion: 'drift-b',

    field: {
      x: 2510,
      y: 715,

      width: 118,

      imageHeight: 155,

      fit: 'cover',

      opacity: 0.7,

      z: 2
    },

    zone: 'music'
  },



  /*
  =========================================================
  RADIO CLUB
  =========================================================
  */

  {
    slug: 'radio-club',

    title: 'RADIO CLUB',

    year: '2022',

    type:
      'Backstage / Desfile',

    roles: [
      'Fotografia'
    ],

    categories: [
      'fotografia'
    ],

    description:
      'Cobertura de backstage do desfile da Radio Club, realizado no Fórum da Faculdade Santa Marcelina em 2022.',

    hero:
      '/images/radio_club/radio16.webp',

    fieldImage:
      '/images/radio_club/radio16.webp',

    /*
    radio16 é hero.
    Não se repete.
    */

    gallery: [
      '/images/radio_club/radio19.webp',
      '/images/radio_club/radio20.webp',
      '/images/radio_club/radio22.webp',
      '/images/radio_club/radio24.webp',
      '/images/radio_club/radio15.webp',
      '/images/radio_club/radio3_r.webp',
      '/images/radio_club/radio4.webp',
      '/images/radio_club/radio5.webp',
      '/images/radio_club/radio8.webp',
      '/images/radio_club/radio13.webp',
      '/images/radio_club/radio11.webp'
    ],

    nextProject:
      'crystalline',

    credits: [
      {
        label: 'Fotografia',
        value: 'Lucas Stanso'
      },

      {
        label: 'Marca',
        value: 'Radio Club'
      },

      {
        label: 'Estilista',
        value: 'Gabriel Berloffa'
      },

      {
        label: 'Styling',
        value: 'Phel Nunes'
      }
    ],

    motion: 'drift-c',

    field: {
      x: 2355,
      y: 900,

      width: 110,

      imageHeight: 145,

      fit: 'cover',

      objectPosition:
        'center center',

      opacity: 0.67,

      z: 2
    },

    zone: 'fashion'
  },



  /*
  =========================================================
  ARQUIVO P&B
  =========================================================
  */

  {
    slug: 'arquivo-pb',

    title: 'ARQUIVO P&B',

    year: '2024—2026',

    type:
      'Arquivo fotográfico / seleção',

    roles: [
      'Fotografia'
    ],

    categories: [
      'fotografia'
    ],

    description:
      'Seleção de fotografias em preto e branco produzidas em diferentes contextos entre 2024 e 2026, incluindo backstage, eventos, retratos, registros pessoais e trabalhos diversos. Reunidas fora de suas séries originais, as imagens formam um arquivo visual atravessado por contraste, gesto e presença.',

    /*
    Não existe uma hero fixa.

    O CAMPO escolhe uma imagem aleatória no navegador.
    A página do projeto também fará isso quando
    atualizarmos [slug].astro.
    */

    randomHero: true,

    gallery: [
      '/images/galeria-pb/foto-1.webp',
      '/images/galeria-pb/foto-2.webp',
      '/images/galeria-pb/foto-3.webp',
      '/images/galeria-pb/foto-4.webp',
      '/images/galeria-pb/foto-5.webp',
      '/images/galeria-pb/foto-6.webp',
      '/images/galeria-pb/foto-7.webp',
      '/images/galeria-pb/foto-8.webp',
      '/images/galeria-pb/foto-9.webp',
      '/images/galeria-pb/foto-10.webp',

      '/images/galeria-pb/foto-11.webp',
      '/images/galeria-pb/foto-12.webp',
      '/images/galeria-pb/foto-13.webp',
      '/images/galeria-pb/foto-14.webp',
      '/images/galeria-pb/foto-15.webp',
      '/images/galeria-pb/foto-16.webp',
      '/images/galeria-pb/foto-17.webp',
      '/images/galeria-pb/foto-18.webp',
      '/images/galeria-pb/foto-19.webp',
      '/images/galeria-pb/foto-20.webp',

      '/images/galeria-pb/foto-21.webp',
      '/images/galeria-pb/foto-22.webp',
      '/images/galeria-pb/foto-23.webp',
      '/images/galeria-pb/foto-24.webp',
      '/images/galeria-pb/foto-25.webp',
      '/images/galeria-pb/foto-26.webp',
      '/images/galeria-pb/foto-27.webp',
      '/images/galeria-pb/foto-28.webp',
      '/images/galeria-pb/foto-29.webp',
      '/images/galeria-pb/foto-30.webp',

      '/images/galeria-pb/foto-31.webp',
      '/images/galeria-pb/foto-32.webp',
      '/images/galeria-pb/foto-33.webp',
      '/images/galeria-pb/foto-34.webp',
      '/images/galeria-pb/foto-35.webp',
      '/images/galeria-pb/foto-36.webp',
      '/images/galeria-pb/foto-37.webp',
      '/images/galeria-pb/foto-38.webp',
      '/images/galeria-pb/foto-39.webp',
      '/images/galeria-pb/foto-40.webp',

      '/images/galeria-pb/foto-41.webp',
      '/images/galeria-pb/foto-42.webp',
      '/images/galeria-pb/foto-43.webp',
      '/images/galeria-pb/foto-44.webp',
      '/images/galeria-pb/foto-45.webp',
      '/images/galeria-pb/foto-46.webp',
      '/images/galeria-pb/foto-47.webp',
      '/images/galeria-pb/foto-48.webp',
      '/images/galeria-pb/foto-49.webp',
      '/images/galeria-pb/foto-50.webp',

      '/images/galeria-pb/foto-51.webp',
      '/images/galeria-pb/foto-52.webp'
    ],

    credits: [
      {
        label: 'Fotografia',
        value: 'Lucas Stanso'
      }
    ],

    motion: 'float',

    field: {
      x: 310,
      y: 1450,
      width: 165,
      imageHeight: 215,
      fit: 'cover',
      objectPosition: 'center center',
      opacity: 1,
      z: 3
    },

    zone: 'archive'
  },



  /*
  =========================================================
  CRySTALINE
  =========================================================
  */

  {
    slug: 'crystalline',

    title: 'CRySTALINE',

    year: '2024',

    type: 'Editorial',

    roles: [
      'Fotografia',
      'Edição'
    ],

    categories: [
      'fotografia',
      'edição'
    ],

    description: '',

    hero:
      '/images/cristal/foto1.webp',

    fieldImage:
      '/images/cristal/foto2-2.webp',

    gallery: [
      '/images/cristal/foto2-2.webp',
      '/images/cristal/foto3.webp',
      '/images/cristal/foto5.webp',
      '/images/cristal/foto4.webp',
      '/images/cristal/foto8.webp'
    ],

    credits: [
      {
        label: 'Direção de arte',
        value: 'Malu Gomes'
      },

      {
        label: 'Styling',
        value:
          'Malu Abdala e Mauricio Mesquita'
      },

      {
        label: 'Fotografia',
        value: 'Lucas Stanso'
      },

      {
        label: 'Modelos',
        value: 'Ibiã e Malu Gomes'
      }
    ],

    motion: 'float',

    field: {
      x: 2480,
      y: 1510,

      width: 105,

      imageHeight: 135,

      fit: 'cover',

      objectPosition:
        'center center',

      opacity: 0.54,

      z: 1
    },

    zone: 'fashion'
  }

];



export const projectBySlug = (
  slug: string
) =>

  projects.find(
    (project) =>
      project.slug === slug
  );



export const scrollChildren =
  projects.filter(
    (project) =>
      project.relation === 'scroll'
  );



/*
Texto curto usado pelo Google e pela prévia de link
(WhatsApp, Instagram...). Usa a descrição do projeto
ou, se ela estiver vazia, tipo, ano e créditos.
*/
export const seoDescription = (
  project: Project
) => {

  const base =
    project.description
    ||
    [
      `${project.type}, ${project.year}.`,
      ...project.credits.map(
        (credit) =>
          `${credit.label}: ${credit.value}.`
      )
    ].join(' ');

  return base.length > 180
    ? base.slice(0, 177).replace(/\s+\S*$/, '') + '…'
    : base;

};


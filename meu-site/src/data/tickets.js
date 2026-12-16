export const TICKET_ATTRACTIONS = [
  // ==========================================================================
  // BRASIL — Reais (R$)
  // ==========================================================================
  {
    id: 'ing-cataratas-iguacu',
    country: 'BRASIL',
    title: 'CATARATAS DO IGUAÇU',
    subtitle: 'PARQUE NACIONAL DO IGUAÇU',
    image:
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 134,00',
    priceCaption: 'Cataratas — Brasileiro/Mercosul',
    options: [
      {
        id: 'br-mercosul',
        label: 'Cataratas — Brasileiro/Mercosul (Inteira)',
        display: 'R$ 134,00',
        brlPrice: 134
      },
      {
        id: 'estrangeiro',
        label: 'Cataratas — Estrangeiro (Não-Mercosul)',
        display: 'R$ 149,00',
        brlPrice: 149
      },
      {
        id: 'amanhecer',
        label: 'Amanhecer nas Cataratas',
        display: 'R$ 295,00',
        brlPrice: 295
      },
      {
        id: 'por-do-sol',
        label: 'Pôr do Sol nas Cataratas',
        display: 'R$ 245,00',
        brlPrice: 245
      },
      {
        id: 'crianca',
        label: 'Criança até 6 anos',
        display: 'Grátis',
        brlPrice: 0,
        free: true
      }
    ]
  },
  {
    id: 'ing-helisul',
    country: 'BRASIL',
    title: 'HELISUL — VOO PANORÂMICO',
    subtitle: '',
    image:
      'https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 735,00',
    priceCaption: 'Helisul — Voo panorâmico 10 minutos',
    options: [
      {
        id: 'voo-10min',
        label: 'Helisul — Voo panorâmico 10 minutos (Por assento)',
        display: 'R$ 735,00',
        brlPrice: 735
      }
    ]
  },
  {
    id: 'ing-aquafoz',
    country: 'BRASIL',
    title: 'AQUAFOZ',
    subtitle: '',
    image:
      'https://images.unsplash.com/photo-1524704654690-b56c05c78a00?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 150,00',
    priceCaption: 'Ingresso',
    options: [
      {
        id: 'inteira',
        label: 'Ingresso — Inteira',
        display: 'R$ 150,00',
        brlPrice: 150
      },
      {
        id: 'meia',
        label: 'Ingresso — Meia-entrada',
        display: 'R$ 75,00',
        brlPrice: 75
      }
    ]
  },
  {
    id: 'ing-parque-das-aves',
    country: 'BRASIL',
    title: 'PARQUE DAS AVES',
    subtitle: '',
    image:
      'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 120,00',
    priceCaption: 'Ingresso',
    options: [
      {
        id: 'inteira',
        label: 'Ingresso — Inteira',
        display: 'R$ 120,00',
        brlPrice: 120
      },
      {
        id: 'meia',
        label: 'Ingresso — Meia-entrada',
        display: 'R$ 60,00',
        brlPrice: 60
      },
      {
        id: 'crianca',
        label: 'Criança até 8 anos',
        display: 'Grátis',
        brlPrice: 0,
        free: true
      }
    ]
  },
  {
    id: 'ing-marco-tres-fronteiras',
    country: 'BRASIL',
    title: 'MARCO DAS TRÊS FRONTEIRAS',
    subtitle: '',
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 73,50',
    priceCaption: 'Ingresso',
    options: [
      {
        id: 'inteira',
        label: 'Ingresso — Inteira',
        display: 'R$ 73,50',
        brlPrice: 73.5
      },
      {
        id: 'meia',
        label: 'Ingresso — Meia-entrada',
        display: 'R$ 36,75',
        brlPrice: 36.75
      }
    ]
  },
  {
    id: 'ing-yup-star',
    country: 'BRASIL',
    title: 'YUP STAR — RODA-GIGANTE',
    subtitle: '',
    image:
      'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 79,90',
    priceCaption: 'Ingresso',
    options: [
      {
        id: 'inteira',
        label: 'Ingresso — Inteira',
        display: 'R$ 79,90',
        brlPrice: 79.9
      },
      {
        id: 'meia',
        label: 'Ingresso — Meia-entrada',
        display: 'R$ 39,95',
        brlPrice: 39.95
      }
    ]
  },
  {
    id: 'ing-blue-park',
    country: 'BRASIL',
    title: 'BLUE PARK',
    subtitle: '',
    image:
      'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?auto=format&fit=crop&w=1000&q=80',
    seasonalRate: true,
    priceDisplay: '',
    priceCaption: '',
    options: [
      {
        id: 'day-use',
        label: 'Day Use Parque Aquático (Conforme temporada)',
        display: 'Sob consulta',
        brlPrice: 0,
        consult: true
      }
    ]
  },
  {
    id: 'ing-secret-falls',
    country: 'BRASIL',
    title: 'SECRET FALLS',
    subtitle: '',
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 260,00',
    priceCaption: 'Secret Falls — Meio dia',
    options: [
      {
        id: 'meio-dia',
        label: 'Secret Falls — Meio dia (Inteira)',
        display: 'R$ 260,00',
        brlPrice: 260
      },
      {
        id: 'dia-inteiro',
        label: 'Secret Falls — Dia inteiro (Inteira)',
        display: 'R$ 350,00',
        brlPrice: 350
      }
    ]
  },
  {
    id: 'ing-itaipu-binacional',
    country: 'BRASIL',
    title: 'ITAIPU BINACIONAL',
    subtitle: '',
    image:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 66,00',
    priceCaption: 'Itaipu Panorâmica — Inteira',
    options: [
      {
        id: 'panoramica-inteira',
        label: 'Itaipu Panorâmica — Inteira',
        display: 'R$ 66,00',
        brlPrice: 66
      },
      {
        id: 'panoramica-meia',
        label: 'Itaipu Panorâmica — Meia-entrada',
        display: 'R$ 33,00',
        brlPrice: 33
      },
      {
        id: 'especial',
        label: 'Itaipu Especial — Inteira',
        display: 'R$ 175,00',
        brlPrice: 175
      },
      {
        id: 'refugio',
        label: 'Itaipu Refúgio Biológico — Inteira',
        display: 'R$ 50,00',
        brlPrice: 50
      }
    ]
  },
  {
    id: 'ing-mesquita-arabe',
    country: 'BRASIL',
    title: 'MESQUITA ÁRABE',
    subtitle: '',
    image:
      'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 40,00',
    priceCaption: 'Ingresso',
    options: [
      {
        id: 'inteira',
        label: 'Ingresso — Visita guiada (Inteira)',
        display: 'R$ 40,00',
        brlPrice: 40
      },
      {
        id: 'meia',
        label: 'Ingresso — Meia-entrada',
        display: 'R$ 20,00',
        brlPrice: 20
      }
    ]
  },
  {
    id: 'ing-dreams-park-show',
    country: 'BRASIL',
    title: 'DREAMS PARK SHOW',
    subtitle: 'COMPLEXO DREAMS',
    image:
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 99,99',
    oldPriceDisplay: 'R$ 158,00',
    priceCaption: 'Dreamland Museu de Cera — Inteira',
    options: [
      {
        id: 'museu-cera',
        label: 'Dreamland Museu de Cera — Inteira',
        display: 'R$ 99,99',
        brlPrice: 99.99
      },
      {
        id: 'passaporte-5',
        label: 'Passaporte 5 Atrações + Magic Show Incluso',
        display: 'R$ 199,90',
        brlPrice: 199.9
      },
      {
        id: 'ice-bar',
        label: 'Dreams Ice Bar — Inteira',
        display: 'R$ 99,99',
        brlPrice: 99.99
      }
    ]
  },
  {
    id: 'ing-macuco-safari',
    country: 'BRASIL',
    title: 'MACUCO SAFARI',
    subtitle: 'PARQUE NACIONAL DO IGUAÇU',
    image:
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 386,00',
    priceCaption: 'Ingresso',
    options: [
      {
        id: 'inteira',
        label: 'Macuco Safari Tradicional — Inteira',
        display: 'R$ 386,00',
        brlPrice: 386
      },
      {
        id: 'meia',
        label: 'Macuco Safari — Meia-entrada',
        display: 'R$ 192,00', // CONFIRMAR: se também passou para R$ 193,00
        brlPrice: 192
      },
      {
        id: 'selva',
        label: 'Macuco Selva — Inteira',
        display: 'R$ 192,00', // CONFIRMAR: se também passou para R$ 193,00
        brlPrice: 192
      }
    ]
  },
  {
    id: 'ing-kattamaram-2',
    country: 'BRASIL',
    title: 'KATTAMARAM II',
    subtitle: '',
    image:
      'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 300,00',
    priceCaption: 'Kattamaram — Com almoço — Inteira',
    options: [
      {
        id: 'almoco-inteira',
        label: 'Kattamaram — Com almoço — Inteira',
        display: 'R$ 300,00',
        brlPrice: 300
      },
      {
        id: 'jantar-inteira',
        label: 'Kattamaram — Pôr do Sol com jantar — Inteira',
        display: 'R$ 300,00',
        brlPrice: 300
      },
      {
        id: 'meia',
        label: 'Kattamaram — Meia-entrada',
        display: 'R$ 150,00',
        brlPrice: 150
      }
    ]
  },
  {
    id: 'ing-museu-foz-cars',
    country: 'BRASIL',
    title: 'MUSEU FOZ CARS',
    subtitle: '',
    image:
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 99,00',
    priceCaption: 'Inteira',
    options: [
      {
        id: 'inteira',
        label: 'Ingresso — Inteira',
        display: 'R$ 99,00',
        brlPrice: 99
      },
      {
        id: 'meia',
        label: 'Ingresso — Meia-entrada',
        display: 'R$ 69,00',
        brlPrice: 69
      }
    ]
  },
  {
    id: 'ing-wonder-park',
    country: 'BRASIL',
    title: 'WONDER PARK',
    subtitle: '',
    image:
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 199,00',
    priceCaption: 'Passaporte Wonder (5 atrações) — Inteira',
    options: [
      {
        id: 'passaporte-wonder',
        label: 'Passaporte Wonder (5 atrações) — Inteira',
        display: 'R$ 199,00',
        brlPrice: 199
      },
      {
        id: 'movie-show-aguas',
        label: 'Movie Cars + Show das Águas — Inteira',
        display: 'R$ 149,00',
        brlPrice: 149
      }
    ]
  },

  // ==========================================================================
  // ARGENTINA — Pesos argentinos (ARS)
  // ==========================================================================
  {
    id: 'ing-cataratas-argentinas',
    country: 'ARGENTINA',
    title: 'CATARATAS ARGENTINAS',
    subtitle: 'PARQUE NACIONAL IGUAZÚ',
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'AR$ 60.000',
    approxBrlDisplay: '≈ R$ 193',
    priceCaption: 'Cataratas — Internacional',
    options: [
      {
        id: 'internacional',
        label: 'Cataratas — Internacional',
        display: 'AR$ 60.000 (≈ R$ 193)',
        brlPrice: 193
      },
      {
        id: 'mercosul',
        label: 'Cataratas — Mercosul',
        display: 'AR$ 45.000 (≈ R$ 145)',
        brlPrice: 145
      },
      {
        id: 'crianca',
        label: 'Criança até 5 anos',
        display: 'Grátis',
        brlPrice: 0,
        free: true
      }
    ]
  },
  {
    id: 'ing-iguazu-jungle',
    country: 'ARGENTINA',
    title: 'IGUAZÚ JUNGLE',
    subtitle: 'PARQUE NACIONAL IGUAZÚ',
    image:
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'AR$ 100.000',
    approxBrlDisplay: '≈ R$ 321',
    priceCaption: 'Gran Aventura',
    options: [
      {
        id: 'gran-aventura',
        label: 'Gran Aventura',
        display: 'AR$ 100.000 (≈ R$ 321)',
        brlPrice: 321
      },
      {
        id: 'paseo-ecologico',
        label: 'Paseo Ecológico',
        display: 'AR$ 45.000 (≈ R$ 145)',
        brlPrice: 145
      }
    ]
  },
  {
    id: 'ing-la-aripuca',
    country: 'ARGENTINA',
    title: 'LA ARIPUCA',
    subtitle: 'IGUAZÚ | ARGENTINA',
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'AR$ 10.000',
    approxBrlDisplay: '≈ R$ 32',
    priceCaption: 'Ingresso',
    options: [
      {
        id: 'adulto',
        label: 'Ingresso — Adulto',
        display: 'AR$ 10.000 (≈ R$ 32)',
        brlPrice: 32
      }
    ]
  },
  {
    id: 'ing-ice-bar-iguazu',
    country: 'ARGENTINA',
    title: 'ICE BAR IGUAZÚ',
    subtitle: '',
    image:
      'https://images.unsplash.com/photo-1517299321609-52687d1bc55a?auto=format&fit=crop&w=1000&q=80',
    consultPrice: true,
    priceDisplay: '',
    priceCaption: '',
    options: [
      {
        id: 'open-bar',
        label: 'Ingresso Open Bar (45 min) — Sob consulta',
        display: 'Sob consulta',
        brlPrice: 0,
        consult: true
      }
    ]
  },
  {
    id: 'ing-minas-de-wanda',
    country: 'ARGENTINA',
    title: 'MINAS DE WANDA',
    subtitle: '',
    image:
      'https://images.unsplash.com/photo-1551122087-f99a40461414?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'aprox. R$ 35,00',
    priceCaption: 'Inteira',
    options: [
      {
        id: 'inteira',
        label: 'Inteira',
        display: 'aprox. R$ 35,00',
        brlPrice: 35
      }
    ]
  },
  {
    id: 'ing-ruinas-san-ignacio',
    country: 'ARGENTINA',
    title: 'RUÍNAS DE SAN IGNACIO',
    subtitle: '',
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'aprox. R$ 85,00',
    priceCaption: 'Ingresso',
    options: [
      {
        id: 'ingresso',
        label: 'Ingresso',
        display: 'aprox. R$ 85,00',
        brlPrice: 85
      }
    ]
  },
  {
    id: 'ing-argentine-experience',
    country: 'ARGENTINA',
    title: 'THE ARGENTINE EXPERIENCE',
    subtitle: '',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'US$ 33',
    approxBrlDisplay: '≈ R$ 192',
    priceCaption: 'Degustação de vinhos (Wine Tasting)',
    options: [
      {
        id: 'wine-tasting',
        label: 'Degustação de vinhos (Wine Tasting)',
        display: 'US$ 33 (≈ R$ 192)',
        brlPrice: 192
      },
      {
        id: 'jantar-completo',
        label: 'Jantar Completo',
        display: 'US$ 125 (≈ R$ 725)',
        brlPrice: 725
      }
    ]
  },
  {
    id: 'ing-madero-tango',
    country: 'ARGENTINA',
    title: 'MADERO TANGO',
    subtitle: '',
    image:
      'https://images.unsplash.com/photo-1504609813442-a8924e83f76e?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 310,00',
    priceCaption: 'Madero Tango — Premium',
    options: [
      {
        id: 'premium',
        label: 'Madero Tango — Premium',
        display: 'R$ 310,00',
        brlPrice: 310
      },
      {
        id: 'vip',
        label: 'Madero Tango — VIP',
        display: 'R$ 420,00',
        brlPrice: 420
      }
    ]
  },

  // ==========================================================================
  // PARAGUAI — Dólares americanos (US$) / Guaranis (Gs)
  // ==========================================================================
  {
    id: 'ing-parque-aventura-monday',
    country: 'PARAGUAI',
    title: 'PARQUE AVENTURA MONDAY',
    subtitle: '',
    image:
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'US$ 9',
    approxBrlDisplay: '≈ R$ 52',
    priceCaption: 'Adulto Mercosul',
    options: [
      {
        id: 'adulto-mercosul',
        label: 'Adulto Mercosul',
        display: 'US$ 9 (≈ R$ 52)',
        brlPrice: 52
      },
      {
        id: 'estrangeiro',
        label: 'Estrangeiro',
        display: 'US$ 12 (≈ R$ 70)',
        brlPrice: 70
      }
    ]
  },
  {
    id: 'ing-aqua-saltos-monday',
    country: 'PARAGUAI',
    title: 'AQUA SALTOS MONDAY',
    subtitle: '',
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
    consultPrice: true,
    priceDisplay: '',
    priceCaption: '',
    options: [
      {
        id: 'ingresso-consulta',
        label: 'Ingresso / Aventura — Sob consulta',
        display: 'Sob consulta',
        brlPrice: 0,
        consult: true
      }
    ]
  },
  {
    id: 'ing-kattamaram-paraguai',
    country: 'PARAGUAI',
    title: 'KATTAMARAM PARAGUAI',
    subtitle: 'PUERTO KATTAMARAM',
    image:
      'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'Gs 260.000',
    approxBrlDisplay: '≈ R$ 242',
    priceCaption: 'Passeio noturno — Turista',
    options: [
      {
        id: 'noturno-turista',
        label: 'Passeio noturno — Turista',
        display: 'Gs 260.000 (≈ R$ 242)',
        brlPrice: 242
      },
      {
        id: 'diurno-turista',
        label: 'Passeio diurno — Turista',
        display: 'Gs 200.000 (≈ R$ 186)',
        brlPrice: 186
      }
    ]
  }
];
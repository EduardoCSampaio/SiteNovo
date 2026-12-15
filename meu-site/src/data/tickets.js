export const TICKET_ATTRACTIONS = [
  // ==========================================================================
  // BRASIL — Reais (R$)
  // ==========================================================================
  {
    id: 'ing-cataratas-iguacu',
    country: 'BRASIL',
    title: 'CATARATAS DO IGUAÇU',
    image:
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 134,00',
    i18n: {
      PT: {
        subtitle: 'PARQUE NACIONAL DO IGUAÇU',
        priceCaption: 'Cataratas — Brasileiro/Mercosul',
        options: [
          { id: 'br-mercosul', label: 'Cataratas — Brasileiro/Mercosul (Inteira)', display: 'R$ 134,00', brlPrice: 134 },
          { id: 'estrangeiro', label: 'Cataratas — Estrangeiro (Não-Mercosul)', display: 'R$ 149,00', brlPrice: 149 },
          { id: 'amanhecer', label: 'Amanhecer nas Cataratas', display: 'R$ 295,00', brlPrice: 295 },
          { id: 'por-do-sol', label: 'Pôr do Sol nas Cataratas', display: 'R$ 245,00', brlPrice: 245 },
          { id: 'crianca', label: 'Criança até 6 anos', display: 'Grátis', brlPrice: 0, free: true }
        ]
      },
      ES: {
        subtitle: 'PARQUE NACIONAL DO IGUAÇU',
        priceCaption: 'Cataratas — Brasileño/Mercosur',
        options: [
          { id: 'br-mercosul', label: 'Cataratas — Brasileño/Mercosur (General)', display: 'R$ 134,00', brlPrice: 134 },
          { id: 'estrangeiro', label: 'Cataratas — Extranjero (No Mercosur)', display: 'R$ 149,00', brlPrice: 149 },
          { id: 'amanhecer', label: 'Amanecer en las Cataratas', display: 'R$ 295,00', brlPrice: 295 },
          { id: 'por-do-sol', label: 'Atardecer en las Cataratas', display: 'R$ 245,00', brlPrice: 245 },
          { id: 'crianca', label: 'Niños hasta 6 años', display: 'Gratis', brlPrice: 0, free: true }
        ]
      },
      EN: {
        subtitle: 'IGUAÇU NATIONAL PARK',
        priceCaption: 'Falls — Brazilian/Mercosur',
        options: [
          { id: 'br-mercosul', label: 'Falls — Brazilian/Mercosur (General)', display: 'R$ 134.00', brlPrice: 134 },
          { id: 'estrangeiro', label: 'Falls — Foreign Visitor (Non-Mercosur)', display: 'R$ 149.00', brlPrice: 149 },
          { id: 'amanhecer', label: 'Sunrise at the Falls', display: 'R$ 295.00', brlPrice: 295 },
          { id: 'por-do-sol', label: 'Sunset at the Falls', display: 'R$ 245.00', brlPrice: 245 },
          { id: 'crianca', label: 'Children up to 6 years', display: 'Free', brlPrice: 0, free: true }
        ]
      }
    }
  },
  {
    id: 'ing-helisul',
    country: 'BRASIL',
    title: 'HELISUL — VOO PANORÂMICO',
    image:
      'https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=1000&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80'
    ],
    priceDisplay: 'R$ 735,00',
    i18n: {
      PT: {
        subtitle: '',
        priceCaption: 'Helisul — Voo panorâmico 10 minutos',
        options: [
          { id: 'voo-10min', label: 'Helisul — Voo panorâmico 10 minutos (Por assento)', display: 'R$ 735,00', brlPrice: 735 }
        ]
      },
      ES: {
        subtitle: '',
        priceCaption: 'Helisul — Vuelo panorámico 10 minutos',
        options: [
          { id: 'voo-10min', label: 'Helisul — Vuelo panorámico 10 minutos (Por asiento)', display: 'R$ 735,00', brlPrice: 735 }
        ]
      },
      EN: {
        subtitle: '',
        priceCaption: 'Helisul — 10-minute scenic flight',
        options: [
          { id: 'voo-10min', label: 'Helisul — 10-minute scenic helicopter flight (Per seat)', display: 'R$ 735.00', brlPrice: 735 }
        ]
      }
    }
  },
  {
    id: 'ing-aquafoz',
    country: 'BRASIL',
    title: 'AQUAFOZ',
    image:
      'https://images.unsplash.com/photo-1524704654690-b56c05c78a00?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 150,00',
    i18n: {
      PT: {
        subtitle: '',
        priceCaption: 'Ingresso',
        options: [
          { id: 'inteira', label: 'Ingresso — Inteira', display: 'R$ 150,00', brlPrice: 150 },
          { id: 'meia', label: 'Ingresso — Meia-entrada (Estudante / 60+ / PcD)', display: 'R$ 75,00', brlPrice: 75 }
        ]
      },
      ES: {
        subtitle: '',
        priceCaption: 'Entrada',
        options: [
          { id: 'inteira', label: 'Entrada — General', display: 'R$ 150,00', brlPrice: 150 },
          { id: 'meia', label: 'Entrada — Tarifa reducida (Estudiante / 60+ / PcD)', display: 'R$ 75,00', brlPrice: 75 }
        ]
      },
      EN: {
        subtitle: '',
        priceCaption: 'Ticket',
        options: [
          { id: 'inteira', label: 'Ticket — General Admission', display: 'R$ 150.00', brlPrice: 150 },
          { id: 'meia', label: 'Ticket — Reduced (Student / 60+ / PwD)', display: 'R$ 75.00', brlPrice: 75 }
        ]
      }
    }
  },
  {
    id: 'ing-parque-das-aves',
    country: 'BRASIL',
    title: 'PARQUE DAS AVES',
    image:
      'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 120,00',
    i18n: {
      PT: {
        subtitle: '',
        priceCaption: 'Ingresso',
        options: [
          { id: 'inteira', label: 'Ingresso — Inteira', display: 'R$ 120,00', brlPrice: 120 },
          { id: 'meia', label: 'Ingresso — Meia-entrada (Estudante / 60+ / PcD)', display: 'R$ 60,00', brlPrice: 60 },
          { id: 'crianca', label: 'Criança até 8 anos', display: 'Grátis', brlPrice: 0, free: true }
        ]
      },
      ES: {
        subtitle: '',
        priceCaption: 'Entrada',
        options: [
          { id: 'inteira', label: 'Entrada — General', display: 'R$ 120,00', brlPrice: 120 },
          { id: 'meia', label: 'Entrada — Tarifa reducida (Estudiante / 60+ / PcD)', display: 'R$ 60,00', brlPrice: 60 },
          { id: 'crianca', label: 'Niños hasta 8 años', display: 'Gratis', brlPrice: 0, free: true }
        ]
      },
      EN: {
        subtitle: '',
        priceCaption: 'Ticket',
        options: [
          { id: 'inteira', label: 'Ticket — General Admission', display: 'R$ 120.00', brlPrice: 120 },
          { id: 'meia', label: 'Ticket — Reduced (Student / 60+ / PwD)', display: 'R$ 60.00', brlPrice: 60 },
          { id: 'crianca', label: 'Children up to 8 years', display: 'Free', brlPrice: 0, free: true }
        ]
      }
    }
  },
  {
    id: 'ing-marco-tres-fronteiras',
    country: 'BRASIL',
    title: 'MARCO DAS TRÊS FRONTEIRAS',
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 73,50',
    i18n: {
      PT: {
        subtitle: '',
        priceCaption: 'Ingresso',
        options: [
          { id: 'inteira', label: 'Ingresso — Inteira', display: 'R$ 73,50', brlPrice: 73.5 },
          { id: 'meia', label: 'Ingresso — Meia-entrada', display: 'R$ 36,75', brlPrice: 36.75 }
        ]
      },
      ES: {
        subtitle: '',
        priceCaption: 'Entrada',
        options: [
          { id: 'inteira', label: 'Entrada — General', display: 'R$ 73,50', brlPrice: 73.5 },
          { id: 'meia', label: 'Entrada — Tarifa reducida', display: 'R$ 36,75', brlPrice: 36.75 }
        ]
      },
      EN: {
        subtitle: '',
        priceCaption: 'Ticket',
        options: [
          { id: 'inteira', label: 'Ticket — General Admission', display: 'R$ 73.50', brlPrice: 73.5 },
          { id: 'meia', label: 'Ticket — Reduced', display: 'R$ 36.75', brlPrice: 36.75 }
        ]
      }
    }
  },
  {
    id: 'ing-yup-star',
    country: 'BRASIL',
    title: 'YUP STAR — RODA-GIGANTE',
    image:
      'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 79,90',
    i18n: {
      PT: {
        subtitle: '',
        priceCaption: 'Ingresso',
        options: [
          { id: 'inteira', label: 'Ingresso — Inteira', display: 'R$ 79,90', brlPrice: 79.9 },
          { id: 'meia', label: 'Ingresso — Meia-entrada', display: 'R$ 39,95', brlPrice: 39.95 }
        ]
      },
      ES: {
        subtitle: '',
        priceCaption: 'Entrada',
        options: [
          { id: 'inteira', label: 'Entrada — General', display: 'R$ 79,90', brlPrice: 79.9 },
          { id: 'meia', label: 'Entrada — Tarifa reducida', display: 'R$ 39,95', brlPrice: 39.95 }
        ]
      },
      EN: {
        subtitle: '',
        priceCaption: 'Ticket',
        options: [
          { id: 'inteira', label: 'Ticket — General Admission', display: 'R$ 79.90', brlPrice: 79.9 },
          { id: 'meia', label: 'Ticket — Reduced', display: 'R$ 39.95', brlPrice: 39.95 }
        ]
      }
    }
  },
  {
    id: 'ing-blue-park',
    country: 'BRASIL',
    title: 'BLUE PARK',
    image:
      'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?auto=format&fit=crop&w=1000&q=80',
    seasonalRate: true,
    priceDisplay: '',
    i18n: {
      PT: {
        subtitle: '',
        priceCaption: '',
        options: [
          { id: 'day-use', label: 'Day Use Parque Aquático (Conforme temporada)', display: 'Sob consulta', brlPrice: 0, consult: true }
        ]
      },
      ES: {
        subtitle: '',
        priceCaption: '',
        options: [
          { id: 'day-use', label: 'Day Use Parque Acuático (Según temporada)', display: 'A consultar', brlPrice: 0, consult: true }
        ]
      },
      EN: {
        subtitle: '',
        priceCaption: '',
        options: [
          { id: 'day-use', label: 'Water Park Day Use (Seasonal rate)', display: 'On request', brlPrice: 0, consult: true }
        ]
      }
    }
  },
  {
    id: 'ing-secret-falls',
    country: 'BRASIL',
    title: 'SECRET FALLS',
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 260,00',
    i18n: {
      PT: {
        subtitle: '',
        priceCaption: 'Secret Falls — Meio dia',
        options: [
          { id: 'meio-dia', label: 'Secret Falls — Meio dia (Inteira)', display: 'R$ 260,00', brlPrice: 260 },
          { id: 'dia-inteiro', label: 'Secret Falls — Dia inteiro (Inteira)', display: 'R$ 350,00', brlPrice: 350 }
        ]
      },
      ES: {
        subtitle: '',
        priceCaption: 'Secret Falls — Medio día',
        options: [
          { id: 'meio-dia', label: 'Secret Falls — Medio día (General)', display: 'R$ 260,00', brlPrice: 260 },
          { id: 'dia-inteiro', label: 'Secret Falls — Día completo (General)', display: 'R$ 350,00', brlPrice: 350 }
        ]
      },
      EN: {
        subtitle: '',
        priceCaption: 'Secret Falls — Half day',
        options: [
          { id: 'meio-dia', label: 'Secret Falls — Half day (General)', display: 'R$ 260.00', brlPrice: 260 },
          { id: 'dia-inteiro', label: 'Secret Falls — Full day (General)', display: 'R$ 350.00', brlPrice: 350 }
        ]
      }
    }
  },
  {
    id: 'ing-itaipu-binacional',
    country: 'BRASIL',
    title: 'ITAIPU BINACIONAL',
    image:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 66,00',
    i18n: {
      PT: {
        subtitle: '',
        priceCaption: 'Itaipu Panorâmica — Inteira',
        options: [
          { id: 'panoramica-inteira', label: 'Itaipu Panorâmica — Inteira', display: 'R$ 66,00', brlPrice: 66 },
          { id: 'panoramica-meia', label: 'Itaipu Panorâmica — Meia-entrada', display: 'R$ 33,00', brlPrice: 33 },
          { id: 'especial', label: 'Itaipu Especial — Inteira', display: 'R$ 175,00', brlPrice: 175 },
          { id: 'refugio', label: 'Itaipu Refúgio Biológico — Inteira', display: 'R$ 50,00', brlPrice: 50 }
        ]
      },
      ES: {
        subtitle: '',
        priceCaption: 'Itaipú Panorámica — General',
        options: [
          { id: 'panoramica-inteira', label: 'Itaipú Panorámica — General', display: 'R$ 66,00', brlPrice: 66 },
          { id: 'panoramica-meia', label: 'Itaipú Panorámica — Tarifa reducida', display: 'R$ 33,00', brlPrice: 33 },
          { id: 'especial', label: 'Itaipú Especial — General', display: 'R$ 175,00', brlPrice: 175 },
          { id: 'refugio', label: 'Itaipú Refugio Biológico — General', display: 'R$ 50,00', brlPrice: 50 }
        ]
      },
      EN: {
        subtitle: '',
        priceCaption: 'Itaipu Panoramic — General',
        options: [
          { id: 'panoramica-inteira', label: 'Itaipu Panoramic — General', display: 'R$ 66.00', brlPrice: 66 },
          { id: 'panoramica-meia', label: 'Itaipu Panoramic — Reduced', display: 'R$ 33.00', brlPrice: 33 },
          { id: 'especial', label: 'Itaipu Special Circuit — General', display: 'R$ 175.00', brlPrice: 175 },
          { id: 'refugio', label: 'Itaipu Biological Refuge — General', display: 'R$ 50.00', brlPrice: 50 }
        ]
      }
    }
  },
  {
    id: 'ing-mesquita-arabe',
    country: 'BRASIL',
    title: 'MESQUITA ÁRABE',
    image:
      'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 40,00',
    i18n: {
      PT: {
        subtitle: '',
        priceCaption: 'Ingresso',
        options: [
          { id: 'inteira', label: 'Ingresso — Visita guiada (Inteira)', display: 'R$ 40,00', brlPrice: 40 },
          { id: 'meia', label: 'Ingresso — Meia-entrada', display: 'R$ 20,00', brlPrice: 20 }
        ]
      },
      ES: {
        subtitle: '',
        priceCaption: 'Entrada',
        options: [
          { id: 'inteira', label: 'Entrada — Visita guiada (General)', display: 'R$ 40,00', brlPrice: 40 },
          { id: 'meia', label: 'Entrada — Tarifa reducida', display: 'R$ 20,00', brlPrice: 20 }
        ]
      },
      EN: {
        subtitle: '',
        priceCaption: 'Ticket',
        options: [
          { id: 'inteira', label: 'Ticket — Guided Visit (General)', display: 'R$ 40.00', brlPrice: 40 },
          { id: 'meia', label: 'Ticket — Reduced', display: 'R$ 20.00', brlPrice: 20 }
        ]
      }
    }
  },
  {
    id: 'ing-dreams-park-show',
    country: 'BRASIL',
    title: 'DREAMS PARK SHOW',
    image:
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 99,99',
    oldPriceDisplay: 'R$ 158,00',
    i18n: {
      PT: {
        subtitle: 'COMPLEXO DREAMS',
        priceCaption: 'Dreamland Museu de Cera — Inteira',
        options: [
          { id: 'museu-cera', label: 'Dreamland Museu de Cera — Inteira', display: 'R$ 99,99', brlPrice: 99.99 },
          { id: 'passaporte-5', label: 'Passaporte 5 Atrações + Magic Show Incluso', display: 'R$ 199,90', brlPrice: 199.9 },
          { id: 'ice-bar', label: 'Dreams Ice Bar — Inteira', display: 'R$ 99,99', brlPrice: 99.99 }
        ]
      },
      ES: {
        subtitle: 'COMPLEJO DREAMS',
        priceCaption: 'Dreamland Museo de Cera — General',
        options: [
          { id: 'museu-cera', label: 'Dreamland Museo de Cera — General', display: 'R$ 99,99', brlPrice: 99.99 },
          { id: 'passaporte-5', label: 'Pasaporte 5 Atracciones + Magic Show Incluido', display: 'R$ 199,90', brlPrice: 199.9 },
          { id: 'ice-bar', label: 'Dreams Ice Bar — General', display: 'R$ 99,99', brlPrice: 99.99 }
        ]
      },
      EN: {
        subtitle: 'DREAMS COMPLEX',
        priceCaption: 'Dreamland Wax Museum — General',
        options: [
          { id: 'museu-cera', label: 'Dreamland Wax Museum — General', display: 'R$ 99.99', brlPrice: 99.99 },
          { id: 'passaporte-5', label: '5-Attraction Pass + Magic Show Included', display: 'R$ 199.90', brlPrice: 199.9 },
          { id: 'ice-bar', label: 'Dreams Ice Bar — General', display: 'R$ 99.99', brlPrice: 99.99 }
        ]
      }
    }
  },
  {
    id: 'ing-macuco-safari',
    country: 'BRASIL',
    title: 'MACUCO SAFARI',
    image:
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 384,00',
    i18n: {
      PT: {
        subtitle: 'PARQUE NACIONAL DO IGUAÇU',
        priceCaption: 'Ingresso',
        options: [
          { id: 'inteira', label: 'Macuco Safari Tradicional — Inteira', display: 'R$ 384,00', brlPrice: 384 },
          { id: 'meia', label: 'Macuco Safari — Meia-entrada (Estudante / 60+ / PcD / 7-11 anos)', display: 'R$ 192,00', brlPrice: 192 },
          { id: 'selva', label: 'Macuco Selva — Inteira', display: 'R$ 192,00', brlPrice: 192 }
        ]
      },
      ES: {
        subtitle: 'PARQUE NACIONAL DO IGUAÇU',
        priceCaption: 'Entrada',
        options: [
          { id: 'inteira', label: 'Macuco Safari Tradicional — General', display: 'R$ 384,00', brlPrice: 384 },
          { id: 'meia', label: 'Macuco Safari — Tarifa reducida (Estudiante / 60+ / PcD / 7-11 años)', display: 'R$ 192,00', brlPrice: 192 },
          { id: 'selva', label: 'Macuco Selva — General', display: 'R$ 192,00', brlPrice: 192 }
        ]
      },
      EN: {
        subtitle: 'IGUAÇU NATIONAL PARK',
        priceCaption: 'Ticket',
        options: [
          { id: 'inteira', label: 'Traditional Macuco Safari — General', display: 'R$ 384.00', brlPrice: 384 },
          { id: 'meia', label: 'Macuco Safari — Reduced (Student / 60+ / PwD / Ages 7-11)', display: 'R$ 192.00', brlPrice: 192 },
          { id: 'selva', label: 'Macuco Jungle Trail — General', display: 'R$ 192.00', brlPrice: 192 }
        ]
      }
    }
  },
  {
    id: 'ing-kattamaram-2',
    country: 'BRASIL',
    title: 'KATTAMARAM II',
    image:
      'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 300,00',
    i18n: {
      PT: {
        subtitle: '',
        priceCaption: 'Kattamaram — Com almoço — Inteira',
        options: [
          { id: 'almoco-inteira', label: 'Kattamaram — Com almoço — Inteira', display: 'R$ 300,00', brlPrice: 300 },
          { id: 'jantar-inteira', label: 'Kattamaram — Pôr do Sol com jantar — Inteira', display: 'R$ 300,00', brlPrice: 300 },
          { id: 'meia', label: 'Kattamaram — Meia-entrada (7-11 anos / Estudante / 60+)', display: 'R$ 150,00', brlPrice: 150 }
        ]
      },
      ES: {
        subtitle: '',
        priceCaption: 'Kattamaram — Con almuerzo — General',
        options: [
          { id: 'almoco-inteira', label: 'Kattamaram — Con almuerzo — General', display: 'R$ 300,00', brlPrice: 300 },
          { id: 'jantar-inteira', label: 'Kattamaram — Atardecer con cena — General', display: 'R$ 300,00', brlPrice: 300 },
          { id: 'meia', label: 'Kattamaram — Tarifa reducida (7-11 años / Estudiante / 60+)', display: 'R$ 150,00', brlPrice: 150 }
        ]
      },
      EN: {
        subtitle: '',
        priceCaption: 'Kattamaram — With lunch — General',
        options: [
          { id: 'almoco-inteira', label: 'Kattamaram — With lunch — General', display: 'R$ 300.00', brlPrice: 300 },
          { id: 'jantar-inteira', label: 'Kattamaram — Sunset with dinner — General', display: 'R$ 300.00', brlPrice: 300 },
          { id: 'meia', label: 'Kattamaram — Reduced (Ages 7-11 / Student / 60+)', display: 'R$ 150.00', brlPrice: 150 }
        ]
      }
    }
  },
  {
    id: 'ing-museu-foz-cars',
    country: 'BRASIL',
    title: 'MUSEU FOZ CARS',
    image:
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 99,00',
    i18n: {
      PT: {
        subtitle: '',
        priceCaption: 'Inteira',
        options: [
          { id: 'inteira', label: 'Ingresso — Inteira', display: 'R$ 99,00', brlPrice: 99 },
          { id: 'meia', label: 'Ingresso — Meia-entrada', display: 'R$ 69,00', brlPrice: 69 }
        ]
      },
      ES: {
        subtitle: '',
        priceCaption: 'General',
        options: [
          { id: 'inteira', label: 'Entrada — General', display: 'R$ 99,00', brlPrice: 99 },
          { id: 'meia', label: 'Entrada — Tarifa reducida', display: 'R$ 69,00', brlPrice: 69 }
        ]
      },
      EN: {
        subtitle: '',
        priceCaption: 'General',
        options: [
          { id: 'inteira', label: 'Ticket — General Admission', display: 'R$ 99.00', brlPrice: 99 },
          { id: 'meia', label: 'Ticket — Reduced', display: 'R$ 69.00', brlPrice: 69 }
        ]
      }
    }
  },
  {
    id: 'ing-wonder-park',
    country: 'BRASIL',
    title: 'WONDER PARK',
    image:
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 199,00',
    i18n: {
      PT: {
        subtitle: '',
        priceCaption: 'Passaporte Wonder (5 atrações) — Inteira',
        options: [
          { id: 'passaporte-wonder', label: 'Passaporte Wonder (5 atrações) — Inteira', display: 'R$ 199,00', brlPrice: 199 },
          { id: 'movie-show-aguas', label: 'Movie Cars + Show das Águas — Inteira', display: 'R$ 149,00', brlPrice: 149 }
        ]
      },
      ES: {
        subtitle: '',
        priceCaption: 'Pasaporte Wonder (5 atracciones) — General',
        options: [
          { id: 'passaporte-wonder', label: 'Pasaporte Wonder (5 atracciones) — General', display: 'R$ 199,00', brlPrice: 199 },
          { id: 'movie-show-aguas', label: 'Movie Cars + Show de Aguas — General', display: 'R$ 149,00', brlPrice: 149 }
        ]
      },
      EN: {
        subtitle: '',
        priceCaption: 'Wonder Pass (5 attractions) — General',
        options: [
          { id: 'passaporte-wonder', label: 'Wonder Pass (5 attractions) — General', display: 'R$ 199.00', brlPrice: 199 },
          { id: 'movie-show-aguas', label: 'Movie Cars + Water Show — General', display: 'R$ 149.00', brlPrice: 149 }
        ]
      }
    }
  },

  // ==========================================================================
  // ARGENTINA — Pesos argentinos (ARS)
  // ==========================================================================
  {
    id: 'ing-cataratas-argentinas',
    country: 'ARGENTINA',
    title: 'CATARATAS ARGENTINAS',
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'AR$ 60.000',
    approxBrlDisplay: '≈ R$ 193',
    i18n: {
      PT: {
        subtitle: 'PARQUE NACIONAL IGUAZÚ',
        priceCaption: 'Cataratas — Internacional',
        options: [
          { id: 'internacional', label: 'Cataratas — Internacional (Adulto)', display: 'AR$ 60.000 (≈ R$ 193)', brlPrice: 193 },
          { id: 'mercosul', label: 'Cataratas — Residente Mercosul', display: 'AR$ 45.000 (≈ R$ 145)', brlPrice: 145 },
          { id: 'crianca', label: 'Criança até 5 anos', display: 'Grátis', brlPrice: 0, free: true }
        ]
      },
      ES: {
        subtitle: 'PARQUE NACIONAL IGUAZÚ',
        priceCaption: 'Cataratas — Internacional',
        options: [
          { id: 'internacional', label: 'Cataratas — Internacional (Adulto)', display: 'AR$ 60.000 (≈ R$ 193)', brlPrice: 193 },
          { id: 'mercosul', label: 'Cataratas — Residente Mercosur', display: 'AR$ 45.000 (≈ R$ 145)', brlPrice: 145 },
          { id: 'crianca', label: 'Niños hasta 5 años', display: 'Gratis', brlPrice: 0, free: true }
        ]
      },
      EN: {
        subtitle: 'IGUAZÚ NATIONAL PARK',
        priceCaption: 'Falls — International',
        options: [
          { id: 'internacional', label: 'Falls — International (Adult)', display: 'AR$ 60,000 (≈ R$ 193)', brlPrice: 193 },
          { id: 'mercosul', label: 'Falls — Mercosur Resident', display: 'AR$ 45,000 (≈ R$ 145)', brlPrice: 145 },
          { id: 'crianca', label: 'Children up to 5 years', display: 'Free', brlPrice: 0, free: true }
        ]
      }
    }
  },
  {
    id: 'ing-iguazu-jungle',
    country: 'ARGENTINA',
    title: 'IGUAZÚ JUNGLE',
    image:
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'AR$ 100.000',
    approxBrlDisplay: '≈ R$ 321',
    i18n: {
      PT: {
        subtitle: 'PARQUE NACIONAL IGUAZÚ',
        priceCaption: 'Gran Aventura',
        options: [
          { id: 'gran-aventura', label: 'Gran Aventura (Selva + Bote nas Quedas)', display: 'AR$ 100.000 (≈ R$ 321)', brlPrice: 321 },
          { id: 'paseo-ecologico', label: 'Paseo Ecológico', display: 'AR$ 45.000 (≈ R$ 145)', brlPrice: 145 }
        ]
      },
      ES: {
        subtitle: 'PARQUE NACIONAL IGUAZÚ',
        priceCaption: 'Gran Aventura',
        options: [
          { id: 'gran-aventura', label: 'Gran Aventura (Selva + Lancha en las Cataratas)', display: 'AR$ 100.000 (≈ R$ 321)', brlPrice: 321 },
          { id: 'paseo-ecologico', label: 'Paseo Ecológico', display: 'AR$ 45.000 (≈ R$ 145)', brlPrice: 145 }
        ]
      },
      EN: {
        subtitle: 'IGUAZÚ NATIONAL PARK',
        priceCaption: 'Gran Aventura',
        options: [
          { id: 'gran-aventura', label: 'Gran Aventura (Jungle + Waterfall Boat Ride)', display: 'AR$ 100,000 (≈ R$ 321)', brlPrice: 321 },
          { id: 'paseo-ecologico', label: 'Ecological Boat Ride', display: 'AR$ 45,000 (≈ R$ 145)', brlPrice: 145 }
        ]
      }
    }
  },
  {
    id: 'ing-la-aripuca',
    country: 'ARGENTINA',
    title: 'LA ARIPUCA',
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'AR$ 10.000',
    approxBrlDisplay: '≈ R$ 32',
    i18n: {
      PT: {
        subtitle: 'IGUAZÚ | ARGENTINA',
        priceCaption: 'Ingresso',
        options: [
          { id: 'adulto', label: 'Ingresso — Adulto', display: 'AR$ 10.000 (≈ R$ 32)', brlPrice: 32 }
        ]
      },
      ES: {
        subtitle: 'IGUAZÚ | ARGENTINA',
        priceCaption: 'Entrada',
        options: [
          { id: 'adulto', label: 'Entrada — Adulto', display: 'AR$ 10.000 (≈ R$ 32)', brlPrice: 32 }
        ]
      },
      EN: {
        subtitle: 'IGUAZÚ | ARGENTINA',
        priceCaption: 'Ticket',
        options: [
          { id: 'adulto', label: 'Ticket — Adult', display: 'AR$ 10,000 (≈ R$ 32)', brlPrice: 32 }
        ]
      }
    }
  },
  {
    id: 'ing-ice-bar-iguazu',
    country: 'ARGENTINA',
    title: 'ICE BAR IGUAZÚ',
    image:
      'https://images.unsplash.com/photo-1517299321609-52687d1bc55a?auto=format&fit=crop&w=1000&q=80',
    consultPrice: true,
    priceDisplay: '',
    i18n: {
      PT: {
        subtitle: '',
        priceCaption: '',
        options: [
          { id: 'open-bar', label: 'Ingresso Open Bar (45 min) — Sob consulta', display: 'Sob consulta', brlPrice: 0, consult: true }
        ]
      },
      ES: {
        subtitle: '',
        priceCaption: '',
        options: [
          { id: 'open-bar', label: 'Entrada Open Bar (45 min) — A consultar', display: 'A consultar', brlPrice: 0, consult: true }
        ]
      },
      EN: {
        subtitle: '',
        priceCaption: '',
        options: [
          { id: 'open-bar', label: 'Open Bar Ticket (45 min) — On request', display: 'On request', brlPrice: 0, consult: true }
        ]
      }
    }
  },
  {
    id: 'ing-minas-de-wanda',
    country: 'ARGENTINA',
    title: 'MINAS DE WANDA',
    image:
      'https://images.unsplash.com/photo-1551122087-f99a40461414?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'aprox. R$ 35,00',
    i18n: {
      PT: {
        subtitle: '',
        priceCaption: 'Inteira',
        options: [
          { id: 'inteira', label: 'Inteira — Visita guiada às minas', display: 'aprox. R$ 35,00', brlPrice: 35 }
        ]
      },
      ES: {
        subtitle: '',
        priceCaption: 'General',
        options: [
          { id: 'inteira', label: 'General — Visita guiada a las minas', display: 'aprox. R$ 35,00', brlPrice: 35 }
        ]
      },
      EN: {
        subtitle: '',
        priceCaption: 'General',
        options: [
          { id: 'inteira', label: 'General — Guided gemstone mine tour', display: 'approx. R$ 35.00', brlPrice: 35 }
        ]
      }
    }
  },
  {
    id: 'ing-ruinas-san-ignacio',
    country: 'ARGENTINA',
    title: 'RUÍNAS DE SAN IGNACIO',
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'aprox. R$ 85,00',
    i18n: {
      PT: {
        subtitle: '',
        priceCaption: 'Ingresso',
        options: [
          { id: 'ingresso', label: 'Ingresso — Missões Jesuíticas', display: 'aprox. R$ 85,00', brlPrice: 85 }
        ]
      },
      ES: {
        subtitle: '',
        priceCaption: 'Entrada',
        options: [
          { id: 'ingresso', label: 'Entrada — Misiones Jesuíticas', display: 'aprox. R$ 85,00', brlPrice: 85 }
        ]
      },
      EN: {
        subtitle: '',
        priceCaption: 'Ticket',
        options: [
          { id: 'ingresso', label: 'Ticket — Jesuit Missions', display: 'approx. R$ 85.00', brlPrice: 85 }
        ]
      }
    }
  },
  {
    id: 'ing-argentine-experience',
    country: 'ARGENTINA',
    title: 'THE ARGENTINE EXPERIENCE',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'US$ 33',
    approxBrlDisplay: '≈ R$ 192',
    i18n: {
      PT: {
        subtitle: '',
        priceCaption: 'Degustação de vinhos (Wine Tasting)',
        options: [
          { id: 'wine-tasting', label: 'Degustação de vinhos (Wine Tasting)', display: 'US$ 33 (≈ R$ 192)', brlPrice: 192 },
          { id: 'jantar-completo', label: 'Jantar Interativo Completo', display: 'US$ 125 (≈ R$ 725)', brlPrice: 725 }
        ]
      },
      ES: {
        subtitle: '',
        priceCaption: 'Degustación de vinos (Wine Tasting)',
        options: [
          { id: 'wine-tasting', label: 'Degustación de vinos (Wine Tasting)', display: 'US$ 33 (≈ R$ 192)', brlPrice: 192 },
          { id: 'jantar-completo', label: 'Cena Interactiva Completa', display: 'US$ 125 (≈ R$ 725)', brlPrice: 725 }
        ]
      },
      EN: {
        subtitle: '',
        priceCaption: 'Wine Tasting',
        options: [
          { id: 'wine-tasting', label: 'Argentine Wine Tasting', display: 'US$ 33 (≈ R$ 192)', brlPrice: 192 },
          { id: 'jantar-completo', label: 'Full Interactive Dinner Experience', display: 'US$ 125 (≈ R$ 725)', brlPrice: 725 }
        ]
      }
    }
  },
  {
    id: 'ing-madero-tango',
    country: 'ARGENTINA',
    title: 'MADERO TANGO',
    image:
      'https://images.unsplash.com/photo-1504609813442-a8924e83f76e?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'R$ 310,00',
    i18n: {
      PT: {
        subtitle: '',
        priceCaption: 'Madero Tango — Premium',
        options: [
          { id: 'premium', label: 'Madero Tango — Premium (Show + Jantar + Bebidas)', display: 'R$ 310,00', brlPrice: 310 },
          { id: 'vip', label: 'Madero Tango — VIP', display: 'R$ 420,00', brlPrice: 420 }
        ]
      },
      ES: {
        subtitle: '',
        priceCaption: 'Madero Tango — Premium',
        options: [
          { id: 'premium', label: 'Madero Tango — Premium (Show + Cena + Bebidas)', display: 'R$ 310,00', brlPrice: 310 },
          { id: 'vip', label: 'Madero Tango — VIP', display: 'R$ 420,00', brlPrice: 420 }
        ]
      },
      EN: {
        subtitle: '',
        priceCaption: 'Madero Tango — Premium',
        options: [
          { id: 'premium', label: 'Madero Tango — Premium (Show + Dinner + Drinks)', display: 'R$ 310.00', brlPrice: 310 },
          { id: 'vip', label: 'Madero Tango — VIP', display: 'R$ 420.00', brlPrice: 420 }
        ]
      }
    }
  },

  // ==========================================================================
  // PARAGUAI — Dólares americanos (US$) / Guaranis (Gs)
  // ==========================================================================
  {
    id: 'ing-parque-aventura-monday',
    country: 'PARAGUAI',
    title: 'PARQUE AVENTURA MONDAY',
    image:
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'US$ 9',
    approxBrlDisplay: '≈ R$ 52',
    i18n: {
      PT: {
        subtitle: '',
        priceCaption: 'Adulto Mercosul',
        options: [
          { id: 'adulto-mercosul', label: 'Adulto Mercosul (Saltos del Monday)', display: 'US$ 9 (≈ R$ 52)', brlPrice: 52 },
          { id: 'estrangeiro', label: 'Estrangeiro (Não-Mercosul)', display: 'US$ 12 (≈ R$ 70)', brlPrice: 70 }
        ]
      },
      ES: {
        subtitle: '',
        priceCaption: 'Adulto Mercosur',
        options: [
          { id: 'adulto-mercosul', label: 'Adulto Mercosur (Saltos del Monday)', display: 'US$ 9 (≈ R$ 52)', brlPrice: 52 },
          { id: 'estrangeiro', label: 'Extranjero (No Mercosur)', display: 'US$ 12 (≈ R$ 70)', brlPrice: 70 }
        ]
      },
      EN: {
        subtitle: '',
        priceCaption: 'Mercosur Adult',
        options: [
          { id: 'adulto-mercosul', label: 'Mercosur Adult (Monday Falls)', display: 'US$ 9 (≈ R$ 52)', brlPrice: 52 },
          { id: 'estrangeiro', label: 'Foreign Visitor (Non-Mercosur)', display: 'US$ 12 (≈ R$ 70)', brlPrice: 70 }
        ]
      }
    }
  },
  {
    id: 'ing-aqua-saltos-monday',
    country: 'PARAGUAI',
    title: 'AQUA SALTOS MONDAY',
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
    consultPrice: true,
    priceDisplay: '',
    i18n: {
      PT: {
        subtitle: '',
        priceCaption: '',
        options: [
          { id: 'ingresso-consulta', label: 'Ingresso / Aventura — Sob consulta', display: 'Sob consulta', brlPrice: 0, consult: true }
        ]
      },
      ES: {
        subtitle: '',
        priceCaption: '',
        options: [
          { id: 'ingresso-consulta', label: 'Entrada / Aventura — A consultar', display: 'A consultar', brlPrice: 0, consult: true }
        ]
      },
      EN: {
        subtitle: '',
        priceCaption: '',
        options: [
          { id: 'ingresso-consulta', label: 'Ticket / Adventure — On request', display: 'On request', brlPrice: 0, consult: true }
        ]
      }
    }
  },
  {
    id: 'ing-kattamaram-paraguai',
    country: 'PARAGUAI',
    title: 'KATTAMARAM PARAGUAI',
    image:
      'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1000&q=80',
    priceDisplay: 'Gs 260.000',
    approxBrlDisplay: '≈ R$ 242',
    i18n: {
      PT: {
        subtitle: 'PUERTO KATTAMARAM',
        priceCaption: 'Passeio noturno — Turista',
        options: [
          { id: 'noturno-turista', label: 'Passeio noturno — Turista', display: 'Gs 260.000 (≈ R$ 242)', brlPrice: 242 },
          { id: 'diurno-turista', label: 'Passeio diurno — Turista', display: 'Gs 200.000 (≈ R$ 186)', brlPrice: 186 }
        ]
      },
      ES: {
        subtitle: 'PUERTO KATTAMARAM',
        priceCaption: 'Paseo nocturno — Turista',
        options: [
          { id: 'noturno-turista', label: 'Paseo nocturno — Turista', display: 'Gs 260.000 (≈ R$ 242)', brlPrice: 242 },
          { id: 'diurno-turista', label: 'Paseo diurno — Turista', display: 'Gs 200.000 (≈ R$ 186)', brlPrice: 186 }
        ]
      },
      EN: {
        subtitle: 'PUERTO KATTAMARAM',
        priceCaption: 'Night cruise — Tourist',
        options: [
          { id: 'noturno-turista', label: 'Night Cruise — Tourist', display: 'Gs 260,000 (≈ R$ 242)', brlPrice: 242 },
          { id: 'diurno-turista', label: 'Day Cruise — Tourist', display: 'Gs 200,000 (≈ R$ 186)', brlPrice: 186 }
        ]
      }
    }
  }
];
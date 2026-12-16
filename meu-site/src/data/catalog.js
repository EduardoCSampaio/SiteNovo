export const CATALOG_ITEMS = [
  {
    id: 'cataratas-brasileiras',
    categories: ['passeios'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    image:
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80'
    ],
    originalPriceCar: 699.99,
    priceCar: 449.99,
    priceVan: null,
    perPerson: false,
    consultPrice: false,
    i18n: {
      PT: {
        tag: 'MAIS PEDIDO',
        title: 'Cataratas Brasileiras',
        duration: 'Aprox. 4h a 5h',
        shortDesc:
          'Uma das 7 maravilhas da natureza, com vistas panorâmicas inesquecíveis das quedas pelo Parque Nacional do Iguaçu.',
        highlights: [
          'Transporte privativo ida e volta do seu hotel em Foz do Iguaçu',
          'Horário flexível no ritmo do seu grupo',
          'Valor fechado por veículo (até 6 passageiros na Spin)'
        ],
        notes: 'Ingressos do Parque Nacional não inclusos.'
      },
      ES: {
        tag: 'MÁS PEDIDO',
        title: 'Cataratas Brasileñas',
        duration: 'Aprox. 4h a 5h',
        shortDesc:
          'Una de las 7 maravillas de la naturaleza, con vistas panorámicas inolvidables desde el Parque Nacional do Iguaçu.',
        highlights: [
          'Transporte privado ida y vuelta desde tu hotel en Foz do Iguaçu',
          'Horario flexible al ritmo de tu grupo',
          'Tarifa cerrada por vehículo (hasta 6 pasajeros en Spin)'
        ],
        notes: 'Entradas al Parque Nacional no incluidas.'
      },
      EN: {
        tag: 'MOST POPULAR',
        title: 'Brazilian Iguazu Falls',
        duration: 'Approx. 4h to 5h',
        shortDesc:
          'One of the 7 Wonders of Nature, offering sweeping panoramic views of the waterfalls inside Iguaçu National Park.',
        highlights: [
          'Round-trip private transfer from your hotel in Foz do Iguaçu',
          'Flexible schedule at your group’s pace',
          'Flat rate per vehicle (up to 6 passengers in Spin)'
        ],
        notes: 'National Park admission tickets not included.'
      }
    }
  },
  {
    id: 'cataratas-brasileiras-com-guia',
    categories: ['passeios'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=80'
    ],
    originalPriceCar: null,
    priceCar: 500.0,
    priceVan: null,
    perPerson: false,
    consultPrice: false,
    i18n: {
      PT: {
        tag: 'COM GUIA',
        title: 'Cataratas Brasileira com Guia',
        duration: 'Aprox. 4h a 5h',
        shortDesc:
          'Passeio privativo pelas Cataratas do Iguaçu (lado brasileiro) com acompanhamento de guia credenciado para até 6 passageiros.',
        highlights: [
          'Transporte privativo + acompanhamento de guia especializado',
          'Preço fechado para até 6 passageiros',
          'Busca e retorno no hotel em Foz do Iguaçu'
        ],
        notes: 'Ingressos do parque não inclusos.'
      },
      ES: {
        tag: 'CON GUÍA',
        title: 'Cataratas Brasileñas con Guía',
        duration: 'Aprox. 4h a 5h',
        shortDesc:
          'Paseo privado por las Cataratas del Iguazú (lado brasileño) con acompañamiento de guía habilitado para hasta 6 pasajeros.',
        highlights: [
          'Transporte privado + acompañamiento de guía especializado',
          'Tarifa cerrada para hasta 6 pasajeros',
          'Recogida y regreso en hotel de Foz do Iguaçu'
        ],
        notes: 'Entradas al parque no incluidas.'
      },
      EN: {
        tag: 'GUIDED TOUR',
        title: 'Brazilian Falls with Guide',
        duration: 'Approx. 4h to 5h',
        shortDesc:
          'Private tour of the Brazilian side of Iguazu Falls accompanied by a licensed tour guide for up to 6 passengers.',
        highlights: [
          'Private vehicle + licensed tour guide',
          'Flat rate for up to 6 passengers',
          'Door-to-door pickup and drop-off in Foz do Iguaçu'
        ],
        notes: 'Park tickets not included.'
      }
    }
  },
  {
    id: 'cataratas-argentinas',
    categories: ['passeios'],
    country: 'ARGENTINA',
    countryFlag: '🇦🇷',
    image:
      'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1200&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=80'
    ],
    originalPriceCar: 900.0,
    priceCar: 600.0,
    priceVan: null,
    perPerson: false,
    consultPrice: false,
    docWarning: {
      PT: 'Obrigatório documento físico original com foto dentro da validade (RG, Passaporte ou CNH). Menores de 18 anos sem ambos os pais precisam de autorização.',
      ES: 'Obligatorio documento físico original con foto vigente (DNI/RG, Pasaporte o CNH). Menores de 18 años sin ambos padres requieren autorización.',
      EN: 'Valid original physical photo ID required (RG/DNI, Passport, or valid CNH). Minors under 18 without both parents require authorization.'
    },
    i18n: {
      PT: {
        tag: 'LADO ARGENTINO',
        title: 'Cataratas Argentinas',
        duration: 'Dia inteiro (aprox. 7h a 8h)',
        shortDesc:
          'Vista impressionante da Garganta do Diabo e trilhas Superior e Inferior no Parque Nacional Iguazú.',
        highlights: [
          'Transporte privativo com apoio nos trâmites de aduana',
          'Tempo livre para percorrer os circuitos e o Trem Ecológico',
          'Valor fechado por veículo (até 6 passageiros na Spin)'
        ],
        notes: 'Ingressos do Parque Nacional Iguazú não inclusos.'
      },
      ES: {
        tag: 'LADO ARGENTINO',
        title: 'Cataratas Argentinas',
        duration: 'Día completo (aprox. 7h a 8h)',
        shortDesc:
          'Vista impresionante de la Garganta del Diablo y circuitos Superior e Inferior en el Parque Nacional Iguazú.',
        highlights: [
          'Transporte privado con asistencia en trámites de aduana',
          'Tiempo libre para recorrer los senderos y el Tren Ecológico',
          'Tarifa cerrada por vehículo (hasta 6 pasajeros en Spin)'
        ],
        notes: 'Entradas al Parque Nacional Iguazú no incluidas.'
      },
      EN: {
        tag: 'ARGENTINE SIDE',
        title: 'Argentine Iguazu Falls',
        duration: 'Full day (approx. 7h to 8h)',
        shortDesc:
          'Breathtaking view of the Devil’s Throat plus Upper and Lower trails inside Iguazú National Park.',
        highlights: [
          'Private transfer with border-crossing assistance',
          'Free time to explore the circuits and Ecological Train',
          'Flat rate per vehicle (up to 6 passengers in Spin)'
        ],
        notes: 'Iguazú National Park admission tickets not included.'
      }
    }
  },
  {
    id: 'cataratas-argentina-jantar-comercio',
    categories: ['passeios', 'gastronomia'],
    country: 'ARGENTINA',
    countryFlag: '🇦🇷',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1200&q=80'
    ],
    originalPriceCar: 1000.0,
    priceCar: 700.0,
    priceVan: null,
    perPerson: false,
    consultPrice: false,
    docWarning: {
      PT: 'Obrigatório documento físico original com foto dentro da validade (RG, Passaporte ou CNH).',
      ES: 'Obligatorio documento físico original con foto vigente (DNI/RG, Pasaporte o CNH).',
      EN: 'Valid original physical photo ID required (RG/DNI, Passport, or valid CNH).'
    },
    i18n: {
      PT: {
        tag: 'COMBO ARGENTINA',
        title: 'Transporte Cataratas Argentina, Jantar e Comércio',
        duration: 'Dia inteiro + noite',
        shortDesc:
          'Passeio completo pelas Cataratas Argentinas com extensão para compras na Feirinha e jantar em Puerto Iguazú sem precisar voltar ao hotel antes.',
        highlights: [
          'Cataratas do lado argentino + parada no comércio/Feirinha + jantar',
          'Conforto total sem deslocamentos extras de fronteira',
          'Valor fechado por veículo (até 6 passageiros)'
        ],
        notes: 'Ingressos, refeições e compras não inclusos.'
      },
      ES: {
        tag: 'COMBO ARGENTINA',
        title: 'Transporte Cataratas Argentina, Cena y Comercio',
        duration: 'Día completo + noche',
        shortDesc:
          'Recorrido completo por las Cataratas Argentinas con extensión para compras en la Feirinha y cena en Puerto Iguazú.',
        highlights: [
          'Cataratas lado argentino + comercio/Feirinha + cena',
          'Comodidad total sin cruces adicionales de frontera',
          'Tarifa cerrada por vehículo (hasta 6 pasajeros)'
        ],
        notes: 'Entradas, comidas y compras no incluidas.'
      },
      EN: {
        tag: 'ARGENTINA COMBO',
        title: 'Argentine Falls, Dinner & Shopping Transfer',
        duration: 'Full day + evening',
        shortDesc:
          'Full day at the Argentine Falls extended with local shopping at La Feirinha and dinner in Puerto Iguazú.',
        highlights: [
          'Argentine Falls + Puerto Iguazú shopping + dinner stop',
          'Door-to-door convenience without extra border trips',
          'Flat rate per vehicle (up to 6 passengers)'
        ],
        notes: 'Tickets, meals, and shopping not included.'
      }
    }
  },
  {
    id: 'city-tour-foz',
    categories: ['passeios'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    image:
      'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1200&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80'
    ],
    originalPriceCar: null,
    priceCar: 349.99,
    priceVan: null,
    perPerson: false,
    consultPrice: false,
    i18n: {
      PT: {
        tag: 'CULTURA & HISTÓRIA',
        title: 'City Tour Foz do Iguaçu',
        duration: 'Aprox. 4h',
        shortDesc:
          'Conheça os principais pontos culturais e históricos de Foz do Iguaçu, incluindo Templo Budista, Mesquita Omar Ibn Al-Khattab e pontos panorâmicos.',
        highlights: [
          'Roteiro privativo pelos cartões-postais da cidade',
          'Paradas para fotos no seu ritmo',
          'Valor fechado por veículo (até 6 passageiros)'
        ],
        notes: 'Consulte horários de abertura do Templo Budista e da Mesquita.'
      },
      ES: {
        tag: 'CULTURA E HISTORIA',
        title: 'City Tour Foz do Iguaçu',
        duration: 'Aprox. 4h',
        shortDesc:
          'Conoce los principales puntos culturales e históricos de Foz do Iguaçu, incluyendo el Templo Budista y la Mezquita.',
        highlights: [
          'Recorrido privado por los puntos más emblemáticos',
          'Paradas para fotos a tu ritmo',
          'Tarifa cerrada por vehículo (hasta 6 pasajeros)'
        ],
        notes: 'Consulta horarios de apertura del Templo Budista y la Mezquita.'
      },
      EN: {
        tag: 'CULTURE & HISTORY',
        title: 'Foz do Iguaçu City Tour',
        duration: 'Approx. 4h',
        shortDesc:
          'Discover the top cultural landmarks of Foz do Iguaçu, including the Buddhist Temple and Omar Ibn Al-Khattab Mosque.',
        highlights: [
          'Private city sightseeing tour',
          'Photo stops at your own pace',
          'Flat rate per vehicle (up to 6 passengers)'
        ],
        notes: 'Check opening hours for the Buddhist Temple and Mosque.'
      }
    }
  },
  {
    id: 'city-tour-paraguai',
    categories: ['passeios'],
    country: 'PARAGUAI',
    countryFlag: '🇵🇾',
    image:
      'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1200&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80'
    ],
    originalPriceCar: 550.0,
    priceCar: 450.0,
    priceVan: null,
    perPerson: false,
    consultPrice: false,
    docWarning: {
      PT: 'Leve documento físico original com foto (RG ou Passaporte). Verifique a cota de isenção alfandegária da Receita Federal.',
      ES: 'Lleva documento físico original con foto (DNI/RG o Pasaporte). Verifica la franquicia aduanera vigente.',
      EN: 'Bring valid original physical photo ID (Passport or Mercosur ID). Check customs duty-free allowance.'
    },
    i18n: {
      PT: {
        tag: 'COMPRAS & PASSEIO',
        title: 'City Tour Paraguai',
        duration: 'Aprox. 5h a 6h',
        shortDesc:
          'Traslado privativo para compras nas principais lojas de Ciudad del Este e pontos turísticos da região com total segurança.',
        highlights: [
          'Embarque e desembarque direto nas lojas escolhidas',
          'Apoio para guardar suas compras no veículo com segurança',
          'Valor fechado por veículo (até 6 passageiros)'
        ],
        notes: 'Horários de saída flexíveis pela manhã.'
      },
      ES: {
        tag: 'COMPRAS Y PASEO',
        title: 'City Tour Paraguay',
        duration: 'Aprox. 5h a 6h',
        shortDesc:
          'Traslado privado para compras en las principales tiendas de Ciudad del Este y puntos turísticos con total seguridad.',
        highlights: [
          'Recogida y regreso directo en las tiendas elegidas',
          'Resguardo seguro de tus compras en el vehículo',
          'Tarifa cerrada por vehículo (hasta 6 pasajeros)'
        ],
        notes: 'Salidas flexibles por la mañana.'
      },
      EN: {
        tag: 'SHOPPING & TOUR',
        title: 'Paraguay City & Shopping Tour',
        duration: 'Approx. 5h to 6h',
        shortDesc:
          'Private transfer for shopping in Ciudad del Este’s top stores and local landmarks with full safety and convenience.',
        highlights: [
          'Door-to-door drop-off at your chosen stores',
          'Safe storage for your bags inside the vehicle',
          'Flat rate per vehicle (up to 6 passengers)'
        ],
        notes: 'Flexible morning departure times.'
      }
    }
  },
  {
    id: 'itaipu-panoramico',
    categories: ['passeios'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    image:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80'
    ],
    originalPriceCar: 380.0,
    priceCar: 250.0,
    priceVan: null,
    perPerson: false,
    consultPrice: false,
    i18n: {
      PT: {
        tag: 'ENGENHARIA',
        title: 'Itaipu Binacional (Panorâmico)',
        duration: 'Aprox. 3h',
        shortDesc:
          'Transporte privativo até a Usina Hidrelétrica de Itaipu para conhecer uma das maiores geradoras de energia limpa do mundo.',
        highlights: [
          'Transporte ida e volta com espera no centro de visitantes',
          'Ideal para combinar com o Templo Budista',
          'Valor fechado por veículo (até 6 passageiros)'
        ],
        notes: 'Ingresso do passeio interno da Itaipu não incluso.'
      },
      ES: {
        tag: 'INGENIERÍA',
        title: 'Itaipú Binacional (Panorámico)',
        duration: 'Aprox. 3h',
        shortDesc:
          'Transporte privado hasta la Represa Hidroeléctrica de Itaipú, una de las mayores generadoras de energía limpia del mundo.',
        highlights: [
          'Traslado ida y vuelta con espera en el centro de visitantes',
          'Ideal para combinar con el Templo Budista',
          'Tarifa cerrada por vehículo (hasta 6 pasajeros)'
        ],
        notes: 'Entrada al recorrido interno de Itaipú no incluida.'
      },
      EN: {
        tag: 'ENGINEERING',
        title: 'Itaipu Dam (Panoramic)',
        duration: 'Approx. 3h',
        shortDesc:
          'Private transfer to Itaipu Hydroelectric Dam, one of the world’s largest clean-energy generators.',
        highlights: [
          'Round-trip transfer with waiting time at the visitor center',
          'Easy to combine with the Buddhist Temple',
          'Flat rate per vehicle (up to 6 passengers)'
        ],
        notes: 'Itaipu internal tour ticket not included.'
      }
    }
  },
  {
    id: 'marco-tres-fronteiras',
    categories: ['passeios'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    image:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80'
    ],
    originalPriceCar: 380.0,
    priceCar: 250.0,
    priceVan: null,
    perPerson: false,
    consultPrice: false,
    i18n: {
      PT: {
        tag: 'PÔR DO SOL & SHOW',
        title: 'Marco das Três Fronteiras',
        duration: 'Aprox. 3h',
        shortDesc:
          'Pôr do sol e apresentações culturais no encontro dos rios Iguaçu e Paraná, onde Brasil, Argentina e Paraguai se encontram.',
        highlights: [
          'Transporte privativo com busca e retorno no hotel',
          'Horário ideal para assistir ao pôr do sol e ao show noturno',
          'Valor fechado por veículo (até 6 passageiros)'
        ],
        notes: 'Ingresso do Marco das Três Fronteiras não incluso.'
      },
      ES: {
        tag: 'ATARDECER Y SHOW',
        title: 'Hito de las Tres Fronteras',
        duration: 'Aprox. 3h',
        shortDesc:
          'Atardecer y espectáculos culturales en el encuentro de los ríos Iguazú y Paraná, donde se unen Brasil, Argentina y Paraguay.',
        highlights: [
          'Transporte privado con recogida y regreso al hotel',
          'Horario ideal para ver el atardecer y el show nocturno',
          'Tarifa cerrada por vehículo (hasta 6 pasajeros)'
        ],
        notes: 'Entrada al Hito de las Tres Fronteras no incluida.'
      },
      EN: {
        tag: 'SUNSET & SHOW',
        title: 'Three Borders Landmark',
        duration: 'Approx. 3h',
        shortDesc:
          'Sunset views and cultural performances where the Iguaçu and Paraná rivers meet between Brazil, Argentina, and Paraguay.',
        highlights: [
          'Private hotel pickup and drop-off',
          'Timed for sunset and the evening cultural show',
          'Flat rate per vehicle (up to 6 passengers)'
        ],
        notes: 'Landmark admission ticket not included.'
      }
    }
  },
  {
    id: 'parque-das-aves',
    categories: ['passeios'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    image:
      'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=1200&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80'
    ],
    originalPriceCar: 350.0,
    priceCar: 250.0,
    priceVan: null,
    perPerson: false,
    consultPrice: false,
    i18n: {
      PT: {
        tag: 'NATUREZA',
        title: 'Parque das Aves',
        duration: 'Aprox. 2h30',
        shortDesc:
          'Contato direto com a natureza e aves exóticas da Mata Atlântica em viveiros de imersão ao lado das Cataratas.',
        highlights: [
          'Transporte privativo ida e volta do hotel',
          'Pode ser combinado facilmente com as Cataratas Brasileiras',
          'Valor fechado por veículo (até 6 passageiros)'
        ],
        notes: 'Ingresso do Parque das Aves não incluso.'
      },
      ES: {
        tag: 'NATURALEZA',
        title: 'Parque das Aves',
        duration: 'Aprox. 2h30',
        shortDesc:
          'Contacto directo con la naturaleza y aves exóticas de la Mata Atlántica en aviarios de inmersión junto a las Cataratas.',
        highlights: [
          'Transporte privado ida y vuelta desde el hotel',
          'Fácil de combinar con las Cataratas Brasileñas',
          'Tarifa cerrada por vehículo (hasta 6 pasajeros)'
        ],
        notes: 'Entrada al Parque das Aves no incluida.'
      },
      EN: {
        tag: 'NATURE',
        title: 'Bird Park (Parque das Aves)',
        duration: 'Approx. 2.5h',
        shortDesc:
          'Up-close immersion with Atlantic Rainforest birds in walk-through aviaries right next to Iguazu Falls.',
        highlights: [
          'Private round-trip hotel transfer',
          'Easily paired with the Brazilian Falls',
          'Flat rate per vehicle (up to 6 passengers)'
        ],
        notes: 'Bird Park ticket not included.'
      }
    }
  },
  {
    id: 'dreams-park-show',
    categories: ['passeios'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    image:
      'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?auto=format&fit=crop&w=1200&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80'
    ],
    originalPriceCar: 350.0,
    priceCar: 250.0,
    priceVan: null,
    perPerson: false,
    consultPrice: false,
    i18n: {
      PT: {
        tag: 'FAMÍLIA',
        title: 'Dreams Park Show',
        duration: 'Aprox. 3h',
        shortDesc:
          'Transporte privativo para o complexo de lazer com Museu de Cera, Vale dos Dinossauros, Maravilhas do Mundo e Dreams Ice Bar.',
        highlights: [
          'Transporte ida e volta para o complexo Dreams Park Show',
          'Conforto total para famílias com crianças',
          'Valor fechado por veículo (até 6 passageiros)'
        ],
        notes: 'Ingressos das atrações do complexo não inclusos.'
      },
      ES: {
        tag: 'FAMILIA',
        title: 'Dreams Park Show',
        duration: 'Aprox. 3h',
        shortDesc:
          'Transporte privado al complejo con Museo de Cera, Valle de los Dinosaurios, Maravillas del Mundo y Dreams Ice Bar.',
        highlights: [
          'Traslado ida y vuelta al complejo Dreams Park Show',
          'Comodidad total para familias con niños',
          'Tarifa cerrada por vehículo (hasta 6 pasajeros)'
        ],
        notes: 'Entradas a las atracciones no incluidas.'
      },
      EN: {
        tag: 'FAMILY FUN',
        title: 'Dreams Park Show',
        duration: 'Approx. 3h',
        shortDesc:
          'Private transfer to the entertainment complex featuring Wax Museum, Dinosaur Valley, Wonders of the World, and Ice Bar.',
        highlights: [
          'Round-trip transfer to Dreams Park Show complex',
          'Ideal comfort for families with kids',
          'Flat rate per vehicle (up to 6 passengers)'
        ],
        notes: 'Complex attraction tickets not included.'
      }
    }
  },
  {
    id: 'movie-cars',
    categories: ['passeios'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    image:
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80'
    ],
    originalPriceCar: 350.0,
    priceCar: 250.0,
    priceVan: null,
    perPerson: false,
    consultPrice: false,
    i18n: {
      PT: {
        tag: 'CINEMA & TEMÁTICO',
        title: 'Movie Cars Entertainment',
        duration: 'Aprox. 2h30',
        shortDesc:
          'Transporte privativo até o parque temático com mais de 40 veículos icônicos do cinema, séries e música em cenários imersivos.',
        highlights: [
          'Transporte ida e volta até o Movie Cars Foz do Iguaçu',
          'Pode ser combinado com as Cataratas ou Parque das Aves',
          'Valor fechado por veículo (até 6 passageiros)'
        ],
        notes: 'Ingresso do Movie Cars não incluso.'
      },
      ES: {
        tag: 'CINE Y TEMÁTICO',
        title: 'Movie Cars Entertainment',
        duration: 'Aprox. 2h30',
        shortDesc:
          'Transporte privado al parque temático con más de 40 vehículos icónicos del cine, series y música en escenarios inmersivos.',
        highlights: [
          'Traslado ida y vuelta hasta Movie Cars Foz do Iguaçu',
          'Se puede combinar con Cataratas o Parque das Aves',
          'Tarifa cerrada por vehículo (hasta 6 pasajeros)'
        ],
        notes: 'Entrada a Movie Cars no incluida.'
      },
      EN: {
        tag: 'MOVIES & THEME PARK',
        title: 'Movie Cars Entertainment',
        duration: 'Approx. 2.5h',
        shortDesc:
          'Private transfer to the themed park showcasing over 40 iconic vehicles from movies, TV shows, and music.',
        highlights: [
          'Round-trip transfer to Movie Cars Foz do Iguaçu',
          'Easy to combine with Falls or Bird Park',
          'Flat rate per vehicle (up to 6 passengers)'
        ],
        notes: 'Movie Cars admission ticket not included.'
      }
    }
  },
  {
    id: 'macuco-safari',
    categories: ['passeios'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    image:
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=80'
    ],
    originalPriceCar: null,
    priceCar: 386.0,
    priceVan: null,
    perPerson: true,
    consultPrice: false,
    i18n: {
      PT: {
        tag: 'AVENTURA',
        title: 'Macuco Safári Cataratas',
        duration: 'Aprox. 2h',
        shortDesc:
          'Passeio de barco bimotor até bem próximo das quedas das Cataratas do Iguaçu, com trilha na mata em veículo elétrico.',
        highlights: [
          'Passeio de barco emocionante dentro do Parque Nacional',
          'Opção molhado ou seco conforme disponibilidade',
          'Valor por pessoa (adulto)'
        ],
        notes: 'Necessário ingresso de acesso ao Parque Nacional do Iguaçu.'
      },
      ES: {
        tag: 'AVENTURA',
        title: 'Macuco Safari Cataratas',
        duration: 'Aprox. 2h',
        shortDesc:
          'Paseo en lancha bimotor hasta muy cerca de los saltos de las Cataratas del Iguazú, con sendero en vehículo eléctrico.',
        highlights: [
          'Emocionante paseo en lancha dentro del Parque Nacional',
          'Opción mojado o seco según disponibilidad',
          'Tarifa por persona (adulto)'
        ],
        notes: 'Requiere entrada de acceso al Parque Nacional do Iguaçu.'
      },
      EN: {
        tag: 'ADVENTURE',
        title: 'Macuco Safari Falls Boat Tour',
        duration: 'Approx. 2h',
        shortDesc:
          'Twin-engine boat ride right up to the Iguazu Falls cascades, preceded by an electric-vehicle jungle trail.',
        highlights: [
          'Thrilling boat excursion inside the National Park',
          'Wet or dry boat options subject to availability',
          'Per-person rate (adult)'
        ],
        notes: 'Requires Iguaçu National Park admission ticket.'
      }
    }
  },
  {
    id: 'by-night-argentina',
    categories: ['passeios', 'gastronomia'],
    country: 'ARGENTINA',
    countryFlag: '🇦🇷',
    image:
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80'
    ],
    originalPriceCar: null,
    priceCar: 300.0, // CONFIRMAR: o valor deste item ficou cortado no print
    priceVan: null,
    perPerson: false,
    consultPrice: false,
    docWarning: {
      PT: 'Obrigatório documento físico original com foto dentro da validade (RG, Passaporte ou CNH).',
      ES: 'Obligatorio documento físico original con foto vigente (DNI/RG, Pasaporte o CNH).',
      EN: 'Valid original physical photo ID required (RG/DNI, Passport, or valid CNH).'
    },
    i18n: {
      PT: {
        tag: 'NOITE & GASTRONOMIA',
        title: 'By Night na Argentina',
        duration: 'Aprox. 4h a 5h (noturno)',
        shortDesc:
          'Duty Free Shop Puerto Iguazú, Feirinha com vinhos, azeites e alfajores, além de jantar nos melhores restaurantes argentinos.',
        highlights: [
          'Transporte privativo noturno com espera nos pontos combinados',
          'Roteiro flexível entre Duty Free, Feirinha e restaurantes',
          'Valor fechado por veículo (até 6 passageiros)'
        ],
        notes: 'Consumo e compras não inclusos.'
      },
      ES: {
        tag: 'NOCHE Y GASTRONOMÍA',
        title: 'By Night en Argentina',
        duration: 'Aprox. 4h a 5h (nocturno)',
        shortDesc:
          'Duty Free Shop Puerto Iguazú, Feirinha con vinos, aceites y alfajores, además de cena en restaurantes argentinos.',
        highlights: [
          'Transporte privado nocturno con espera en puntos acordados',
          'Itinerario flexible entre Duty Free, Feirinha y restaurantes',
          'Tarifa cerrada por vehículo (hasta 6 pasajeros)'
        ],
        notes: 'Consumos y compras no incluidos.'
      },
      EN: {
        tag: 'NIGHTLIFE & DINING',
        title: 'Argentina By Night',
        duration: 'Approx. 4h to 5h (evening)',
        shortDesc:
          'Puerto Iguazú Duty Free Shop, La Feirinha market for wines and olive oils, plus dinner at top Argentine restaurants.',
        highlights: [
          'Private evening transfer with waiting time',
          'Flexible stops across Duty Free, La Feirinha, and dining',
          'Flat rate per vehicle (up to 6 passengers)'
        ],
        notes: 'Food, drinks, and shopping not included.'
      }
    }
  },
  {
    id: 'transfer-aeroporto-hotel',
    categories: ['transfers'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    image:
      'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80'
    ],
    originalPriceCar: null,
    priceCar: 0,
    priceVan: null,
    perPerson: false,
    consultPrice: true,
    i18n: {
      PT: {
        tag: 'TRANSFER PRIVATIVO',
        title: 'Transfer Aeroporto ↔ Hotel',
        duration: 'Conforme voo e hotel',
        shortDesc:
          'Conforto e pontualidade desde a sua chegada em Foz do Iguaçu (IGU), Puerto Iguazú (IGR) ou Ciudad del Este (AGT) até o seu hotel.',
        highlights: [
          'Recepção personalizada no desembarque com placa',
          'Veículo exclusivo para seu grupo e bagagens (Spin ou Van)',
          'Cotação rápida pelo WhatsApp conforme aeroporto e hotel'
        ],
        notes: 'Informe o número do voo, data e hotel para cotação imediata.'
      },
      ES: {
        tag: 'TRANSFER PRIVADO',
        title: 'Transfer Aeropuerto ↔ Hotel',
        duration: 'Según vuelo y hotel',
        shortDesc:
          'Comodidad y puntualidad desde tu llegada a Foz do Iguaçu (IGU), Puerto Iguazú (IGR) o Ciudad del Este (AGT) hasta tu hotel.',
        highlights: [
          'Recepción personalizada en arribos con cartel',
          'Vehículo exclusivo para tu grupo y equipaje (Spin o Van)',
          'Cotización rápida por WhatsApp según aeropuerto y hotel'
        ],
        notes: 'Indica número de vuelo, fecha y hotel para cotizar.'
      },
      EN: {
        tag: 'PRIVATE TRANSFER',
        title: 'Airport ↔ Hotel Transfer',
        duration: 'Based on flight & hotel',
        shortDesc:
          'Comfort and punctuality from arrival at Foz do Iguaçu (IGU), Puerto Iguazú (IGR), or Ciudad del Este (AGT) straight to your hotel.',
        highlights: [
          'Meet-and-greet at arrivals with name sign',
          'Exclusive vehicle for your group and luggage (Spin or Van)',
          'Instant WhatsApp quote based on airport and hotel'
        ],
        notes: 'Share your flight number, date, and hotel for a quick quote.'
      }
    }
  }
];
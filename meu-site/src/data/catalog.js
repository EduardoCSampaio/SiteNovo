export const CATALOG_ITEMS = [
  {
    id: 'cataratas-brasileiras-com-guia',
    categories: ['passeios'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    image: '/fotos/cataratas-br-guia.jpg',
    fallbackImages: ['/fotos/cataratas-ar.jpg'],
    originalPriceCar: null,
    priceCar: 500.0,
    priceVan: 750.0,
    perPerson: false,
    consultPrice: false,
    i18n: {
      PT: {
        tag: 'COM GUIA · MAIS PEDIDO',
        title: 'Cataratas Brasileiras com Guia',
        duration: 'Aprox. 4h a 5h',
        shortDesc:
          'Passeio privativo pelas Cataratas do Iguaçu (lado brasileiro) com acompanhamento de guia credenciado.',
        highlights: [
          'Transporte privativo + acompanhamento de guia especializado',
          'Busca e retorno no hotel em Foz do Iguaçu',
          'Valor fechado por veículo (Spin até 6 ou Van até 10 passageiros)'
        ],
        notes: 'Ingressos do Parque Nacional não inclusos.'
      },
      ES: {
        tag: 'CON GUÍA · MÁS PEDIDO',
        title: 'Cataratas Brasileñas con Guía',
        duration: 'Aprox. 4h a 5h',
        shortDesc:
          'Paseo privado por las Cataratas del Iguazú (lado brasileño) con acompañamiento de guía habilitado.',
        highlights: [
          'Transporte privado + acompañamiento de guía especializado',
          'Recogida y regreso en hotel de Foz do Iguaçu',
          'Tarifa cerrada por vehículo (Spin hasta 6 o Van hasta 10 pasajeros)'
        ],
        notes: 'Entradas al Parque Nacional no incluidas.'
      },
      EN: {
        tag: 'GUIDED · MOST POPULAR',
        title: 'Brazilian Iguazu Falls with Guide',
        duration: 'Approx. 4h to 5h',
        shortDesc:
          'Private tour of the Brazilian side of Iguazu Falls accompanied by a licensed tour guide.',
        highlights: [
          'Private vehicle + licensed tour guide',
          'Door-to-door pickup and drop-off in Foz do Iguaçu',
          'Flat rate per vehicle (Spin up to 6 or Van up to 10 passengers)'
        ],
        notes: 'National Park admission tickets not included.'
      }
    }
  },
  {
    id: 'cataratas-argentinas',
    categories: ['passeios'],
    country: 'ARGENTINA',
    countryFlag: '🇦🇷',
    image: '/fotos/cataratas-ar.jpg',
    fallbackImages: ['/fotos/cataratas-br-guia.jpg'],
    originalPriceCar: 900.0,
    priceCar: 600.0,
    priceVan: 800.0,
    perPerson: false,
    consultPrice: false,
    closureWarning: {
      PT: 'A passarela da Garganta del Diablo está temporariamente fechada por segurança, sem data oficial de reabertura. O passeio contempla os Circuitos Superior e Inferior.',
      ES: 'La pasarela de la Garganta del Diablo está temporalmente cerrada por seguridad, sin fecha oficial de reapertura. El paseo contempla los Circuitos Superior e Inferior.',
      EN: 'The Devil’s Throat (Garganta del Diablo) walkway is temporarily closed for safety, with no official reopening date. The tour covers the Upper and Lower Circuits.'
    },
    docWarning: {
      PT: 'Obrigatório documento físico original com foto dentro da validade: RG, passaporte ou CNH dentro da validade. Menores de 18 anos desacompanhados de um dos pais precisam de autorização da parte ausente.',
      ES: 'Obligatorio documento físico original con foto vigente: DNI/RG, pasaporte o CNH vigente. Menores de 18 años que viajen sin uno de sus padres necesitan autorización del padre/madre ausente.',
      EN: 'Valid original physical photo ID required: RG/DNI, passport, or valid CNH. Minors under 18 traveling without one parent require authorization from the absent parent.'
    },
    i18n: {
      PT: {
        tag: 'LADO ARGENTINO',
        title: 'Cataratas Argentinas (Circuitos Superior e Inferior)',
        duration: 'Dia inteiro (aprox. 7h a 8h)',
        shortDesc:
          'Circuitos Superior e Inferior, com vistas incríveis das quedas pelo lado argentino.',
        highlights: [
          'Transporte privativo com apoio nos trâmites de aduana',
          'Circuitos Superior e Inferior no Parque Nacional Iguazú',
          'Valor fechado por veículo (Spin até 6 ou Van até 10 passageiros)'
        ],
        notes: 'Ingressos do Parque Nacional Iguazú não inclusos.'
      },
      ES: {
        tag: 'LADO ARGENTINO',
        title: 'Cataratas Argentinas (Circuitos Superior e Inferior)',
        duration: 'Día completo (aprox. 7h a 8h)',
        shortDesc:
          'Circuitos Superior e Inferior, con vistas increíbles de los saltos desde el lado argentino.',
        highlights: [
          'Transporte privado con asistencia en trámites de aduana',
          'Circuitos Superior e Inferior en el Parque Nacional Iguazú',
          'Tarifa cerrada por vehículo (Spin hasta 6 o Van hasta 10 pasajeros)'
        ],
        notes: 'Entradas al Parque Nacional Iguazú no incluidas.'
      },
      EN: {
        tag: 'ARGENTINE SIDE',
        title: 'Argentine Falls (Upper & Lower Circuits)',
        duration: 'Full day (approx. 7h to 8h)',
        shortDesc:
          'Upper and Lower Circuits, with breathtaking views of the waterfalls from the Argentine side.',
        highlights: [
          'Private transfer with border-crossing assistance',
          'Upper and Lower Circuits inside Iguazú National Park',
          'Flat rate per vehicle (Spin up to 6 or Van up to 10 passengers)'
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
    fallbackImages: ['/fotos/cataratas-ar.jpg'],
    originalPriceCar: 1000.0,
    priceCar: 700.0,
    priceVan: 1000.0,
    perPerson: false,
    consultPrice: false,
    docWarning: {
      PT: 'Obrigatório documento físico original com foto dentro da validade: RG, passaporte ou CNH dentro da validade. Menores de 18 anos desacompanhados de um dos pais precisam de autorização da parte ausente.',
      ES: 'Obligatorio documento físico original con foto vigente: DNI/RG, pasaporte o CNH vigente. Menores de 18 años que viajen sin uno de sus padres necesitan autorización del padre/madre ausente.',
      EN: 'Valid original physical photo ID required: RG/DNI, passport, or valid CNH. Minors under 18 traveling without one parent require authorization from the absent parent.'
    },
    i18n: {
      PT: {
        tag: 'COMBO ARGENTINA',
        title: 'Argentina + Jantar + Comércio',
        duration: 'Dia inteiro + noite',
        shortDesc:
          'Passeio completo pela Argentina com parada no comércio/Feirinha e jantar em Puerto Iguazú sem precisar voltar ao hotel antes.',
        highlights: [
          'Circuitos das Cataratas Argentinas + comércio/Feirinha + jantar',
          'Conforto total sem deslocamentos extras de fronteira',
          'Valor fechado por veículo (Spin até 6 ou Van até 10 passageiros)'
        ],
        notes: 'Ingressos, refeições e compras não inclusos.'
      },
      ES: {
        tag: 'COMBO ARGENTINA',
        title: 'Argentina + Cena + Comercio',
        duration: 'Día completo + noche',
        shortDesc:
          'Recorrido completo por Argentina con parada en el comercio/Feirinha y cena en Puerto Iguazú sin regresar antes al hotel.',
        highlights: [
          'Cataratas Argentinas + comercio/Feirinha + cena',
          'Comodidad total sin cruces adicionales de frontera',
          'Tarifa cerrada por vehículo (Spin hasta 6 o Van hasta 10 pasajeros)'
        ],
        notes: 'Entradas, comidas y compras no incluidas.'
      },
      EN: {
        tag: 'ARGENTINA COMBO',
        title: 'Argentina + Dinner + Shopping',
        duration: 'Full day + evening',
        shortDesc:
          'Full Argentine itinerary with local shopping at La Feirinha and dinner in Puerto Iguazú without extra hotel stops.',
        highlights: [
          'Argentine Falls + Puerto Iguazú shopping + dinner stop',
          'Door-to-door convenience without extra border trips',
          'Flat rate per vehicle (Spin up to 6 or Van up to 10 passengers)'
        ],
        notes: 'Tickets, meals, and shopping not included.'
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
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
      '/fotos/cataratas-ar.jpg'
    ],
    originalPriceCar: null,
    priceCar: 399.99,
    priceVan: 650.0,
    perPerson: false,
    consultPrice: false,
    docWarning: {
      PT: 'Obrigatório documento físico original com foto dentro da validade: RG, passaporte ou CNH dentro da validade. Menores de 18 anos desacompanhados de um dos pais precisam de autorização da parte ausente.',
      ES: 'Obligatorio documento físico original con foto vigente: DNI/RG, pasaporte o CNH vigente. Menores de 18 años que viajen sin uno de sus padres necesitan autorización del padre/madre ausente.',
      EN: 'Valid original physical photo ID required: RG/DNI, passport, or valid CNH. Minors under 18 traveling without one parent require authorization from the absent parent.'
    },
    i18n: {
      PT: {
        tag: 'SAÍDA 15H30 · NOTURNO',
        title: 'By Night na Argentina',
        duration: 'Saída de Foz às 15h30',
        shortDesc:
          'Saída de Foz às 15h30 com roteiro privativo por feirinha, cassino, Marco das Três Fronteiras e Duty Free Shop Puerto Iguazú.',
        highlights: [
          'Saída de Foz do Iguaçu às 15h30',
          'Inclui paradas em: Feirinha, Cassino, Marco das Três Fronteiras e Duty Free',
          'Somente veículo fechado (Spin até 6 ou Van até 10 passageiros) — sem opção compartilhada por pessoa'
        ],
        notes: 'Consumo, compras e ingressos não inclusos.'
      },
      ES: {
        tag: 'SALIDA 15:30 · NOCTURNO',
        title: 'By Night en Argentina',
        duration: 'Salida desde Foz a las 15:30',
        shortDesc:
          'Salida de Foz a las 15:30 con recorrido privado por Feirinha, casino, Hito de las Tres Fronteras y Duty Free Shop Puerto Iguazú.',
        highlights: [
          'Salida desde Foz do Iguaçu a las 15:30',
          'Incluye paradas en: Feirinha, Casino, Hito de las Tres Fronteras y Duty Free',
          'Solo vehículo privado (Spin hasta 6 o Van hasta 10 pasajeros) — sin opción compartida por persona'
        ],
        notes: 'Consumos, compras y entradas no incluidas.'
      },
      EN: {
        tag: '3:30 PM DEPARTURE · NIGHT',
        title: 'Argentina By Night',
        duration: 'Departs Foz at 3:30 PM',
        shortDesc:
          'Departs Foz at 3:30 PM for a private evening circuit visiting La Feirinha, Casino, Three Borders Landmark, and Duty Free Shop.',
        highlights: [
          'Departure from Foz do Iguaçu at 3:30 PM',
          'Includes stops at La Feirinha, Casino, Three Borders Landmark, and Duty Free',
          'Private vehicle only (Spin up to 6 or Van up to 10 passengers) — no shared per-person option'
        ],
        notes: 'Food, drinks, shopping, and tickets not included.'
      }
    }
  },
  {
    id: 'compras-paraguai',
    categories: ['passeios'],
    country: 'PARAGUAI',
    countryFlag: '🇵🇾',
    image:
      'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1200&q=80',
    fallbackImages: ['/fotos/cataratas-br-guia.jpg'],
    originalPriceCar: 550.0,
    priceCar: 400.0,
    priceVan: 600.0,
    perPerson: false,
    consultPrice: false,
    docWarning: {
      PT: 'Obrigatório RG ou passaporte (documento físico original com foto). Verifique a cota de isenção alfandegária da Receita Federal.',
      ES: 'Obligatorio RG/DNI o pasaporte (documento físico original con foto). Verifica la franquicia aduanera vigente.',
      EN: 'Valid original physical RG/Mercosur ID or passport required. Check customs duty-free allowance.'
    },
    i18n: {
      PT: {
        tag: 'COMPRAS & PASSEIO',
        title: 'Compras Paraguai',
        duration: 'Aprox. 5h a 6h',
        shortDesc:
          'Traslado privativo para compras nas principais lojas de Ciudad del Este com apoio e segurança para suas sacolas.',
        highlights: [
          'Embarque e desembarque direto nas lojas escolhidas',
          'Apoio para guardar suas compras no veículo com segurança',
          'Valor fechado por veículo (Spin até 6 ou Van até 10 passageiros)'
        ],
        notes: 'Ingressos, refeições e compras não inclusos. Saídas flexíveis pela manhã.'
      },
      ES: {
        tag: 'COMPRAS Y PASEO',
        title: 'Compras Paraguay',
        duration: 'Aprox. 5h a 6h',
        shortDesc:
          'Traslado privado para compras en las principales tiendas de Ciudad del Este con total seguridad.',
        highlights: [
          'Recogida y regreso directo en las tiendas elegidas',
          'Resguardo seguro de tus compras en el vehículo',
          'Tarifa cerrada por vehículo (Spin hasta 6 o Van hasta 10 pasajeros)'
        ],
        notes: 'Entradas, comidas y compras no incluidas. Salidas flexibles por la mañana.'
      },
      EN: {
        tag: 'SHOPPING',
        title: 'Paraguay Shopping',
        duration: 'Approx. 5h to 6h',
        shortDesc:
          'Private transfer for shopping in Ciudad del Este’s top stores with safe storage for your bags inside the vehicle.',
        highlights: [
          'Door-to-door drop-off at your chosen stores',
          'Safe storage for your bags inside the vehicle',
          'Flat rate per vehicle (Spin up to 6 or Van up to 10 passengers)'
        ],
        notes: 'Tickets, meals, and purchases not included. Flexible morning departures.'
      }
    }
  },
  {
    id: 'city-tour-cultura-e-fe',
    categories: ['passeios'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    image: '/fotos/templo-budista.jpg',
    fallbackImages: ['/fotos/cataratas-br-guia.jpg'],
    originalPriceCar: null,
    priceCar: 400.0,
    priceVan: 550.0,
    perPerson: false,
    consultPrice: false,
    i18n: {
      PT: {
        tag: 'CULTURA & FÉ',
        title: 'City Tour Cultura e Fé',
        duration: 'Aprox. 4h a 5h',
        shortDesc:
          'Roteiro privativo pelos marcos religiosos e culturais de Foz do Iguaçu, incluindo Templo Budista Chen Tien, Mesquita Omar Ibn Al-Khattab e catedral.',
        highlights: [
          'Transporte privativo com paradas nos principais templos e monumentos',
          'Tempo tranquilo para fotos e visitação no ritmo do seu grupo',
          'Valor fechado por veículo (Spin até 6 ou Van até 10 passageiros)'
        ],
        notes: 'Ingressos não inclusos. Consulte dias e horários de visitação dos templos.'
      },
      ES: {
        tag: 'CULTURA Y FE',
        title: 'City Tour Cultura y Fe',
        duration: 'Aprox. 4h a 5h',
        shortDesc:
          'Recorrido privado por los principales templos y monumentos culturales de Foz do Iguaçu, incluyendo el Templo Budista Chen Tien y la Mezquita.',
        highlights: [
          'Transporte privado con paradas en los principales sitios culturales y religiosos',
          'Tiempo cómodo para fotos y visita a tu ritmo',
          'Tarifa cerrada por vehículo (Spin hasta 6 o Van hasta 10 pasajeros)'
        ],
        notes: 'Entradas no incluidas. Consulta días y horarios de visita.'
      },
      EN: {
        tag: 'CULTURE & FAITH',
        title: 'Culture & Faith City Tour',
        duration: 'Approx. 4h to 5h',
        shortDesc:
          'Private sightseeing tour of Foz do Iguaçu’s cultural and spiritual landmarks, including Chen Tien Buddhist Temple and Omar Ibn Al-Khattab Mosque.',
        highlights: [
          'Private vehicle with stops at key religious and cultural sites',
          'Relaxed pace for photos and sightseeing',
          'Flat rate per vehicle (Spin up to 6 or Van up to 10 passengers)'
        ],
        notes: 'Admission tickets not included. Check temple opening hours.'
      }
    }
  },
  {
    id: 'city-tour-foz',
    categories: ['passeios'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    image: '/fotos/cataratas-br.jpg',
    fallbackImages: ['/fotos/templo-budista.jpg', '/fotos/cataratas-br-guia.jpg'],
    originalPriceCar: null,
    priceCar: 349.99,
    priceVan: 500.0,
    perPerson: false,
    consultPrice: false,
    i18n: {
      PT: {
        tag: 'CULTURA & HISTÓRIA',
        title: 'City Tour Foz do Iguaçu',
        duration: 'Aprox. 4h',
        shortDesc:
          'Conheça os principais pontos culturais e históricos de Foz do Iguaçu com transporte privativo e paradas panorâmicas.',
        highlights: [
          'Roteiro privativo pelos cartões-postais da cidade',
          'Paradas para fotos no seu ritmo',
          'Valor fechado por veículo (Spin até 6 ou Van até 10 passageiros)'
        ],
        notes: 'Ingressos não inclusos. Consulte horários de abertura dos atrativos.'
      },
      ES: {
        tag: 'CULTURA E HISTORIA',
        title: 'City Tour Foz do Iguaçu',
        duration: 'Aprox. 4h',
        shortDesc:
          'Conoce los principales puntos culturales e históricos de Foz do Iguaçu con transporte privado y paradas panorámicas.',
        highlights: [
          'Recorrido privado por los puntos más emblemáticos',
          'Paradas para fotos a tu ritmo',
          'Tarifa cerrada por vehículo (Spin hasta 6 o Van hasta 10 pasajeros)'
        ],
        notes: 'Entradas no incluidas. Consulta horarios de apertura.'
      },
      EN: {
        tag: 'CULTURE & HISTORY',
        title: 'Foz do Iguaçu City Tour',
        duration: 'Approx. 4h',
        shortDesc:
          'Discover the top cultural and historic landmarks of Foz do Iguaçu with private transportation and scenic stops.',
        highlights: [
          'Private city sightseeing tour',
          'Photo stops at your own pace',
          'Flat rate per vehicle (Spin up to 6 or Van up to 10 passengers)'
        ],
        notes: 'Admission tickets not included. Check attraction opening hours.'
      }
    }
  },
  {
    id: 'parque-das-aves',
    categories: ['passeios'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    image: '/fotos/parque-das-aves.jpg',
    fallbackImages: [
      'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=1200&q=80'
    ],
    originalPriceCar: 350.0,
    priceCar: 250.0,
    priceVan: 300.0,
    perPerson: false,
    consultPrice: false,
    i18n: {
      PT: {
        tag: 'NATUREZA',
        title: 'Parque das Aves',
        duration: 'Aprox. 2h30',
        shortDesc:
          'Contato direto com a natureza e aves da Mata Atlântica em viveiros de imersão ao lado das Cataratas.',
        highlights: [
          'Transporte privativo ida e volta do hotel',
          'Pode ser combinado facilmente com as Cataratas Brasileiras com Guia',
          'Valor fechado por veículo (Spin até 6 ou Van até 10 passageiros)'
        ],
        notes: 'Ingresso do Parque das Aves não incluso.'
      },
      ES: {
        tag: 'NATURALEZA',
        title: 'Parque das Aves',
        duration: 'Aprox. 2h30',
        shortDesc:
          'Contacto directo con la naturaleza y aves de la Mata Atlántica en aviarios de inmersión junto a las Cataratas.',
        highlights: [
          'Transporte privado ida y vuelta desde el hotel',
          'Fácil de combinar con las Cataratas Brasileñas con Guía',
          'Tarifa cerrada por vehículo (Spin hasta 6 o Van hasta 10 pasajeros)'
        ],
        notes: 'Entrada al Parque das Aves no incluida.'
      },
      EN: {
        tag: 'NATURE',
        title: 'Parque das Aves (Bird Park)',
        duration: 'Approx. 2.5h',
        shortDesc:
          'Up-close immersion with Atlantic Rainforest birds in walk-through aviaries right next to Iguazu Falls.',
        highlights: [
          'Private round-trip hotel transfer',
          'Easily paired with the Brazilian Falls with Guide',
          'Flat rate per vehicle (Spin up to 6 or Van up to 10 passengers)'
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
    fallbackImages: ['/fotos/cataratas-br-guia.jpg'],
    originalPriceCar: 350.0,
    priceCar: 250.0,
    priceVan: 300.0,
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
          'Valor fechado por veículo (Spin até 6 ou Van até 10 passageiros)'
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
          'Tarifa cerrada por vehículo (Spin hasta 6 o Van hasta 10 pasajeros)'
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
          'Flat rate per vehicle (Spin up to 6 or Van up to 10 passengers)'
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
    fallbackImages: ['/fotos/cataratas-br-guia.jpg'],
    originalPriceCar: 350.0,
    priceCar: 250.0,
    priceVan: 300.99,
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
          'Valor fechado por veículo (Spin até 6 ou Van até 10 passageiros)'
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
          'Tarifa cerrada por vehículo (Spin hasta 6 o Van hasta 10 pasajeros)'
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
          'Flat rate per vehicle (Spin up to 6 or Van up to 10 passengers)'
        ],
        notes: 'Movie Cars admission ticket not included.'
      }
    }
  },
  {
    id: 'itaipu-panoramico',
    categories: ['passeios'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    image: '/fotos/itaipu.jpg',
    fallbackImages: ['/fotos/cataratas-br-guia.jpg'],
    originalPriceCar: 380.0,
    priceCar: 250.0,
    priceVan: 380.0,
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
          'Valor fechado por veículo (Spin até 6 ou Van até 10 passageiros)'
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
          'Tarifa cerrada por vehículo (Spin hasta 6 o Van hasta 10 pasajeros)'
        ],
        notes: 'Entrada al recorrido interno de Itaipú no incluida.'
      },
      EN: {
        tag: 'ENGINEERING',
        title: 'Itaipu Binacional (Panoramic)',
        duration: 'Approx. 3h',
        shortDesc:
          'Private transfer to Itaipu Hydroelectric Dam, one of the world’s largest clean-energy generators.',
        highlights: [
          'Round-trip transfer with waiting time at the visitor center',
          'Easy to combine with the Buddhist Temple',
          'Flat rate per vehicle (Spin up to 6 or Van up to 10 passengers)'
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
    image: '/fotos/marco-tres-fronteiras.jpg',
    fallbackImages: ['/fotos/cataratas-br-guia.jpg'],
    originalPriceCar: 380.0,
    priceCar: 250.0,
    priceVan: 380.0,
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
          'Valor fechado por veículo (Spin até 6 ou Van até 10 passageiros)'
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
          'Tarifa cerrada por vehículo (Spin hasta 6 o Van hasta 10 pasajeros)'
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
          'Flat rate per vehicle (Spin up to 6 or Van up to 10 passengers)'
        ],
        notes: 'Landmark admission ticket not included.'
      }
    }
  },
  {
    id: 'macuco-safari',
    categories: ['passeios'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    image: '/fotos/macuco-safari.jpg',
    fallbackImages: ['/fotos/cataratas-br-guia.jpg'],
    originalPriceCar: null,
    priceCar: 386.0,
    priceVan: null,
    perPerson: true,
    consultPrice: false,
    i18n: {
      PT: {
        tag: 'VALOR POR PESSOA',
        title: 'Macuco Safári Cataratas',
        duration: 'Aprox. 2h',
        shortDesc:
          'Passeio avulso de barco bimotor até próximo das quedas das Cataratas do Iguaçu, com trilha na mata em veículo elétrico. Ingresso do Parque Nacional é à parte.',
        highlights: [
          'Valor por pessoa (adulto) — produto avulso',
          'Passeio de barco dentro do Parque Nacional (opção molhado ou seco)',
          'Ingresso do Parque Nacional do Iguaçu é à parte (não incluso)'
        ],
        notes:
          'Ingresso do Parque Nacional do Iguaçu é à parte e deve ser adquirido separadamente. Transporte privativo também à parte.'
      },
      ES: {
        tag: 'VALOR POR PERSONA',
        title: 'Macuco Safari Cataratas',
        duration: 'Aprox. 2h',
        shortDesc:
          'Paseo individual en lancha bimotor cerca de los saltos de las Cataratas del Iguazú, con sendero en vehículo eléctrico. La entrada al Parque Nacional se paga aparte.',
        highlights: [
          'Valor por persona (adulto) — producto individual',
          'Paseo en lancha dentro del Parque Nacional (opción mojado o seco)',
          'La entrada al Parque Nacional do Iguaçu es aparte (no incluida)'
        ],
        notes:
          'La entrada al Parque Nacional do Iguaçu se abona aparte. Transporte privado también aparte.'
      },
      EN: {
        tag: 'PER PERSON RATE',
        title: 'Macuco Safari Falls Boat Tour',
        duration: 'Approx. 2h',
        shortDesc:
          'Standalone twin-engine boat ride near the Iguazu Falls cascades, preceded by an electric-vehicle jungle trail. National Park admission ticket is separate.',
        highlights: [
          'Per-person rate (adult) — standalone activity',
          'Boat ride inside the National Park (wet or dry option)',
          'Iguaçu National Park admission ticket is separate (not included)'
        ],
        notes:
          'Iguaçu National Park admission ticket is separate and must be purchased separately. Private transfer is also separate.'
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
          'Veículo exclusivo para seu grupo e bagagens (Spin até 6 ou Van até 10)',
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
          'Vehículo exclusivo para tu grupo y equipaje (Spin hasta 6 o Van hasta 10)',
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
          'Exclusive vehicle for your group and luggage (Spin up to 6 or Van up to 10)',
          'Instant WhatsApp quote based on airport and hotel'
        ],
        notes: 'Share your flight number, date, and hotel for a quick quote.'
      }
    }
  }
];

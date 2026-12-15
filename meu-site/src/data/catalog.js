import { ARGENTINA_DOC_WARNING } from '../config/brand';

export const CATALOG_ITEMS = [
  {
    id: 'cataratas-brasileiras',
    categories: ['passeios', 'transfers'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 449.99,
    priceVan: 699.99,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80'
    ],
    i18n: {
      PT: {
        tag: 'COMBO · ATÉ 10X',
        title: 'CATARATAS BRASILEIRAS, PARQUE DAS AVES E HELICÓPTERO',
        duration: 'Aprox. 7 horas (hora adicional R$ 80,00)',
        shortDesc:
          'Cataratas do Iguaçu – Lado Brasileiro, Parque das Aves e Helicóptero! Transporte ida e volta e orientação local (sem guia). Não cobramos por pessoa!',
        highlights: [
          'Valor fechado do veículo (não cobramos por pessoa): R$ 449,99 até 6 passageiros | R$ 699,99 até 10 passageiros',
          'Transporte privativo para Cataratas BR, Parque das Aves e Helicóptero com orientação local (sem guia)',
          'Aproximadamente 7 horas de passeio (após 7h, taxa de R$ 80,00 por hora adicional)',
          'Opção de parcelamento em até 10x'
        ],
        notes: 'Ingressos e despesas pessoais não inclusos. Parcelamento em até 10x.'
      },
      ES: {
        tag: 'COMBO · HASTA 10X',
        title: 'CATARATAS BRASILEÑAS, PARQUE DE LAS AVES Y HELICÓPTERO',
        duration: 'Aprox. 7 horas (hora adicional R$ 80,00)',
        shortDesc:
          '¡Cataratas del Iguazú – Lado Brasileño, Parque de las Aves y Helicóptero! Traslado ida y vuelta y orientación local (sin guía). ¡No cobramos por persona!',
        highlights: [
          'Tarifa cerrada del vehículo (no cobramos por persona): R$ 449,99 hasta 6 pasajeros | R$ 699,99 hasta 10 pasajeros',
          'Transporte privado para Cataratas BR, Parque de las Aves y Helicóptero con orientación local (sin guía)',
          'Aproximadamente 7 horas de paseo (pasadas las 7h, tarifa de R$ 80,00 por hora adicional)',
          'Opción de pago en hasta 10 cuotas'
        ],
        notes: 'Entradas y gastos personales no incluidos. Pago en hasta 10 cuotas.'
      },
      EN: {
        tag: 'COMBO · UP TO 10X',
        title: 'BRAZILIAN FALLS, BIRD PARK & HELICOPTER',
        duration: 'Approx. 7 hours (extra hour R$ 80.00)',
        shortDesc:
          'Iguazu Falls – Brazilian Side, Bird Park, and Helicopter! Round-trip transport and local orientation (without guide). No per-person charge!',
        highlights: [
          'Flat vehicle rate (no per-person charge): R$ 449.99 up to 6 passengers | R$ 699.99 up to 10 passengers',
          'Private transport for Brazilian Falls, Bird Park, and Helicopter with local orientation (no guide)',
          'Approx. 7 hours tour duration (after 7h, R$ 80.00 per additional hour)',
          'Up to 10x installment payment option'
        ],
        notes:
          'Admission tickets and personal expenses not included. Up to 10x installments.'
      }
    }
  },
  {
    id: 'cataratas-brasileiras-com-guia',
    categories: ['passeios'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 500.0,
    priceVan: null,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80'
    ],
    i18n: {
      PT: {
        tag: 'COM GUIA · ENTRADA PRIVATIVA',
        title: 'CATARATAS BRASILEIRA COM GUIA',
        duration: 'Horário a combinar · Até 6 passageiros',
        shortDesc:
          'Transporte guiado nas Cataratas Brasileiras com entrada privativa com veículo, sem a necessidade de utilizar o ônibus interno do parque!',
        highlights: [
          'Preço fechado de R$ 500,00 para até 6 passageiros (não cobramos por pessoa)',
          'Transporte Guiado acompanhado por guia credenciado',
          'Entrada privativa com veículo dentro do parque, sem a necessidade de fila/ônibus do parque',
          'Conforto total porta a porta a partir do seu hotel ou Airbnb'
        ],
        notes:
          'Ingressos do parque não inclusos. Para grupos maiores (van), consulte pelo WhatsApp.'
      },
      ES: {
        tag: 'CON GUÍA · ENTRADA PRIVADA',
        title: 'CATARATAS BRASILEÑAS CON GUÍA',
        duration: 'Horario a convenir · Hasta 6 pasajeros',
        shortDesc:
          '¡Transporte guiado en las Cataratas Brasileñas con entrada privada en vehículo, sin necesidad de usar el autobús interno del parque!',
        highlights: [
          'Tarifa cerrada de R$ 500,00 para hasta 6 pasajeros (no cobramos por persona)',
          'Transporte Guiado acompañado por guía acreditado',
          'Entrada privada con vehículo dentro del parque, sin necesidad del autobús interno',
          'Comodidad total puerta a puerta desde tu hotel o Airbnb'
        ],
        notes:
          'Entradas al parque no incluidas. Para grupos más grandes (van), consulta por WhatsApp.'
      },
      EN: {
        tag: 'GUIDED · PRIVATE PARK ACCESS',
        title: 'BRAZILIAN FALLS WITH GUIDE',
        duration: 'Flexible schedule · Up to 6 passengers',
        shortDesc:
          'Guided tour at the Brazilian Falls featuring private vehicle entry inside the park — no need to wait for or ride the park shuttle buses!',
        highlights: [
          'Flat rate of R$ 500.00 for up to 6 passengers (no per-person charge)',
          'Guided Transport accompanied by a licensed tour guide',
          'Private vehicle entry inside the park without needing the park buses',
          'Door-to-door comfort from your hotel or Airbnb'
        ],
        notes:
          'Park admission tickets not included. For larger groups (van), contact us on WhatsApp.'
      }
    }
  },
  {
    id: 'cataratas-argentinas',
    categories: ['passeios'],
    country: 'ARGENTINA',
    countryFlag: '🇦🇷',
    priceCar: 600.0,
    priceVan: 800.0,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80'
    ],
    docWarning: ARGENTINA_DOC_WARNING,
    i18n: {
      PT: {
        tag: 'COM GUIA · ATÉ 10X',
        title: 'CATARATAS ARGENTINAS – VISTA DA GARGANTA DO DIABO',
        duration: 'Aprox. 6 horas (hora adicional R$ 80,00)',
        shortDesc:
          'Cataratas do Iguaçu – Lado Argentino com guia! Trilhas, passarelas e vista da Garganta do Diabo. Não cobramos por pessoa.',
        highlights: [
          'Valor fechado com guia: R$ 600,00 para até 6 passageiros | R$ 800,00 para até 10 passageiros (não cobramos por pessoa)',
          'Transporte e apoio completo com guia durante o passeio e na aduana Brasil / Argentina',
          'Aproximadamente 6 horas de passeio (após 6h, taxa de R$ 80,00 por hora adicional)',
          'Ingresso do parque (60 mil pesos inteira; crianças até 5 anos não pagam) NÃO incluso'
        ],
        notes: 'Ingressos não inclusos. Opção de parcelamento em até 10x.'
      },
      ES: {
        tag: 'CON GUÍA · HASTA 10X',
        title: 'CATARATAS ARGENTINAS – VISTA DE LA GARGANTA DEL DIABLO',
        duration: 'Aprox. 6 horas (hora adicional R$ 80,00)',
        shortDesc:
          '¡Cataratas del Iguazú – Lado Argentino con guía! Senderos, pasarelas y vista de la Garganta del Diablo. No cobramos por persona.',
        highlights: [
          'Tarifa cerrada con guía: R$ 600,00 hasta 6 pasajeros | R$ 800,00 hasta 10 pasajeros (no cobramos por persona)',
          'Transporte y asistencia completa con guía durante el paseo y en la aduana Brasil / Argentina',
          'Aproximadamente 6 horas de paseo (pasadas las 6h, tarifa de R$ 80,00 por hora adicional)',
          'Entrada al parque (60 mil pesos general; niños hasta 5 años gratis) NO incluida'
        ],
        notes: 'Entradas no incluidas. Opción de pago en hasta 10 cuotas.'
      },
      EN: {
        tag: 'WITH GUIDE · UP TO 10X',
        title: 'ARGENTINE FALLS – DEVIL’S THROAT VIEWPOINT',
        duration: 'Approx. 6 hours (extra hour R$ 80.00)',
        shortDesc:
          'Iguazu Falls – Argentine Side with guide! Jungle trails, walkways, and Devil’s Throat viewpoint. No per-person charge.',
        highlights: [
          'Flat rate with guide: R$ 600.00 up to 6 passengers | R$ 800.00 up to 10 passengers (no per-person charge)',
          'Private transport and full support with guide during the tour and Brazil / Argentina customs',
          'Approx. 6 hours tour duration (after 6h, R$ 80.00 per additional hour)',
          'Park ticket (60,000 ARS general admission; children up to 5 enter free) NOT included'
        ],
        notes: 'Park tickets not included. Up to 10x installments available.'
      }
    }
  },
  {
    id: 'transporte-cataratas-ar-jantar-comercio',
    categories: ['passeios', 'gastronomia'],
    country: 'ARGENTINA',
    countryFlag: '🇦🇷',
    priceCar: 700.0,
    priceVan: 1000.0,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80'
    ],
    docWarning: ARGENTINA_DOC_WARNING,
    i18n: {
      PT: {
        tag: 'COMBO 8H · ATÉ 10X',
        title: 'TRANSPORTE CATARATAS ARGENTINA, JANTAR E COMÉRCIO',
        duration: 'Aprox. 8 horas (hora adicional R$ 80,00)',
        shortDesc:
          'Transporte privativo para Cataratas Argentinas + Jantar em Puerto Iguazú + Comércio (feirinha, vinhoteca ou mercado). Não cobramos por pessoa.',
        highlights: [
          'Transporte privativo completo: Cataratas Argentinas + Jantar em Puerto Iguazú + Comércio',
          'Parada na tradicional Feirinha de Puerto Iguazú, vinhoteca ou mercado local',
          'Duração aproximada de 8 horas (após 8h, taxa de R$ 80,00 por hora adicional)',
          'Ingresso do parque NÃO incluso (60.000 pesos inteira + 2.000 pesos taxa turística; crianças até 5 anos não pagam)'
        ],
        notes:
          'Valor fechado do veículo (R$ 700 até 6 pessoas | R$ 1.000 até 10 pessoas). Parcelamento em até 10x.'
      },
      ES: {
        tag: 'COMBO 8H · HASTA 10X',
        title: 'TRASLADO CATARATAS ARGENTINA, CENA Y COMERCIO',
        duration: 'Aprox. 8 horas (hora adicional R$ 80,00)',
        shortDesc:
          'Transporte privado a Cataratas Argentinas + Cena en Puerto Iguazú + Comercio (feria local, vinoteca o mercado). No cobramos por persona.',
        highlights: [
          'Transporte privado completo: Cataratas Argentinas + Cena en Puerto Iguazú + Comercio',
          'Parada en la tradicional Feria de Puerto Iguazú, vinoteca o mercado local',
          'Duración aproximada de 8 horas (pasadas las 8h, tarifa de R$ 80,00 por hora adicional)',
          'Entrada al parque NO incluida (60.000 pesos general + 2.000 pesos tasa turística; niños hasta 5 años gratis)'
        ],
        notes:
          'Tarifa cerrada del vehículo (R$ 700 hasta 6 personas | R$ 1.000 hasta 10 personas). Pago en hasta 10 cuotas.'
      },
      EN: {
        tag: '8H COMBO · UP TO 10X',
        title: 'ARGENTINE FALLS, DINNER & SHOPPING TRANSFER',
        duration: 'Approx. 8 hours (extra hour R$ 80.00)',
        shortDesc:
          'Private transport to Argentine Falls + Dinner in Puerto Iguazú + Shopping (street market, wine shop, or local market). No per-person charge.',
        highlights: [
          'Complete private transfer: Argentine Falls + Dinner in Puerto Iguazú + Shopping',
          'Stop at the traditional Puerto Iguazú Market (Feirinha), wine shop, or local grocery',
          'Approx. 8 hours duration (after 8h, R$ 80.00 per additional hour)',
          'Park admission NOT included (60,000 ARS general + 2,000 ARS tourist tax; children up to 5 free)'
        ],
        notes:
          'Flat vehicle rate (R$ 700 up to 6 people | R$ 1,000 up to 10 people). Up to 10x installments.'
      }
    }
  },
  {
    id: 'by-night-argentina',
    categories: ['passeios', 'gastronomia'],
    country: 'ARGENTINA',
    countryFlag: '🇦🇷',
    priceCar: 399.99,
    priceVan: 650.0,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=80',
    docWarning: ARGENTINA_DOC_WARNING,
    i18n: {
      PT: {
        tag: 'NOTURNO · ATÉ 10X',
        title: 'BY NIGHT NA ARGENTINA',
        duration: 'Saídas a partir das 14:30 · 5h30 de passeio',
        shortDesc:
          'Duty Free Argentina + Feirinha de Puerto Iguazú + gastronomia argentina! Transporte confortável ida e volta com paradas combinadas.',
        highlights: [
          'Saídas a partir das 14:30 com 5 horas e meia de duração (taxa de R$ 80,00 por hora adicional)',
          'Visite o Duty Free Shop Puerto Iguazú, Feirinha e os melhores restaurantes argentinos',
          'As paradas são combinadas antecipadamente com o motorista para criar um roteiro bem legal',
          'Valor fechado do carro: R$ 399,99 até 6 pessoas | R$ 650,00 até 10 pessoas (não cobramos por pessoa)'
        ],
        notes:
          'Parcelamento em até 10x. Consuma vinhos, alfajores e gastronomia local com retorno seguro.'
      },
      ES: {
        tag: 'NOCTURNO · HASTA 10X',
        title: 'BY NIGHT EN ARGENTINA',
        duration: 'Salidas desde las 14:30 · 5h30 de paseo',
        shortDesc:
          '¡Duty Free Argentina + Feria de Puerto Iguazú + gastronomía argentina! Traslado cómodo de ida y vuelta con paradas acordadas.',
        highlights: [
          'Salidas a partir de las 14:30 con 5 horas y media de duración (tarifa de R$ 80,00 por hora adicional)',
          'Visita el Duty Free Shop Puerto Iguazú, la Feria y los mejores restaurantes argentinos',
          'Las paradas se acuerdan previamente con el conductor para armar un itinerario a tu medida',
          'Tarifa cerrada del vehículo: R$ 399,99 hasta 6 personas | R$ 650,00 hasta 10 personas (no cobramos por persona)'
        ],
        notes:
          'Pago en hasta 10 cuotas. Disfruta vinos, alfajores y gastronomía local con regreso seguro.'
      },
      EN: {
        tag: 'EVENING · UP TO 10X',
        title: 'ARGENTINA BY NIGHT',
        duration: 'Departures from 2:30 PM · 5h30 tour',
        shortDesc:
          'Argentina Duty Free + Puerto Iguazú Market + Argentine dining! Comfortable round-trip transport with tailored stops.',
        highlights: [
          'Departures from 2:30 PM lasting 5.5 hours (R$ 80.00 fee per additional hour)',
          'Visit Duty Free Shop Puerto Iguazú, the local street market, and top Argentine restaurants',
          'Stops are arranged in advance with your driver to create a great custom evening itinerary',
          'Flat vehicle rate: R$ 399.99 up to 6 people | R$ 650.00 up to 10 people (no per-person charge)'
        ],
        notes:
          'Up to 10x installments. Enjoy Argentine wines, alfajores, and steaks with a safe return.'
      }
    }
  },
  {
    id: 'city-tour-paraguai-compras',
    categories: ['passeios'],
    country: 'PARAGUAI',
    countryFlag: '🇵🇾',
    priceCar: 400.0,
    priceVan: 600.0,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'COMPRAS · ATÉ 10X',
        title: 'CITY TOUR PARAGUAI (COMPRAS)',
        duration: 'Saída 07:00 · 5h de compras no Paraguai',
        shortDesc:
          'Tour de compras em Ciudad del Este com segurança e comodidade! Carro à disposição para guardar compras e deslocar entre os shoppings.',
        highlights: [
          'Saída do hotel às 07:00 com 5 horas de compras a partir da chegada no Paraguai (após 5h, R$ 80,00/hora adicional)',
          '1ª Parada (parte de cima): acesso direto à Inter Shop, Cellshop, Nissei, Atacado Games, Monalisa e outras',
          '2ª Parada (parte de baixo - ponto de encontro Shopping Paris): Shopping China, Matrix Importados, Casa Americana, Petisqueira, Macedônia, iPlace e outras',
          'O carro fica à disposição para guardar suas compras com segurança e fazer o deslocamento da Cellshop ao Shopping Paris'
        ],
        notes:
          'Obrigatório documento oficial físico com foto (RG < 10 anos, CNH válida ou Passaporte). Parcelamento em até 10x.'
      },
      ES: {
        tag: 'COMPRAS · HASTA 10X',
        title: 'CITY TOUR PARAGUAY (COMPRAS)',
        duration: 'Salida 07:00 · 5h de compras en Paraguay',
        shortDesc:
          '¡Tour de compras en Ciudad del Este con seguridad y comodidad! Vehículo a disposición para guardar compras y moverse entre shoppings.',
        highlights: [
          'Salida del hotel a las 07:00 con 5 horas de compras desde la llegada a Paraguay (pasadas las 5h, R$ 80,00/hora adicional)',
          '1ª Parada (zona alta): acceso directo a Inter Shop, Cellshop, Nissei, Atacado Games, Monalisa y más',
          '2ª Parada (zona baja - punto de encuentro Shopping Paris): Shopping China, Matrix Importados, Casa Americana, Petisqueira, Macedônia, iPlace y más',
          'El vehículo queda a disposición para guardar tus compras con seguridad y trasladarte desde Cellshop hasta Shopping Paris'
        ],
        notes:
          'Obligatorio documento oficial físico con foto (documento vigente o Pasaporte). Pago en hasta 10 cuotas.'
      },
      EN: {
        tag: 'SHOPPING · UP TO 10X',
        title: 'PARAGUAY SHOPPING CITY TOUR',
        duration: '7:00 AM departure · 5h shopping in Paraguay',
        shortDesc:
          'Shopping tour in Ciudad del Este with safety and convenience! Vehicle at your disposal to safely store purchases and transfer between malls.',
        highlights: [
          'Hotel pickup at 7:00 AM with 5 hours of shopping upon arrival in Paraguay (after 5h, R$ 80.00/extra hour)',
          '1st Stop (upper area): direct access to Inter Shop, Cellshop, Nissei, Atacado Games, Monalisa, and more',
          '2nd Stop (lower area - meeting point Shopping Paris): Shopping China, Matrix Importados, Casa Americana, Petisqueira, Macedônia, iPlace, and more',
          'Vehicle remains available to safely store your shopping bags and transfer you from Cellshop to Shopping Paris'
        ],
        notes:
          'Physical official photo ID required (valid Passport or Mercosur ID). Up to 10x installments.'
      }
    }
  },
  {
    id: 'roteiro-city-tour-cultura-fe',
    categories: ['passeios'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 400.0,
    priceVan: null,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1000&q=80'
    ],
    i18n: {
      PT: {
        tag: 'ROTEIRO COMPLETO',
        title: 'ROTEIRO CITY TOUR: CULTURA E FÉ',
        duration: '06 a 07 horas · Início às 08:30',
        shortDesc:
          'Roteiro completo de 06 a 07 horas passando pelo Templo Budista, Mesquita Árabe, Catedral de Guadalupe, Itaipu Panorâmica e Rua Pedro Basso.',
        highlights: [
          '08:30 – Templo Budista Chen Tien (Manhã: Espiritualidade e Contemplação)',
          '10:00 – Mesquita Árabe Omar Ibn Al-Khattab (imersão na cultura islâmica)',
          '11:30 – Almoço na região central (Sabor Local) · 13:30 – Catedral Nossa Senhora de Guadalupe',
          '15:00 – Itaipu Binacional (Visita Panorâmica) · 17:00 – Rua Pedro Basso ("a rua mais bonita da cidade")'
        ],
        notes:
          'Para grupos acima de 6 pessoas (van), consulte valores pelo WhatsApp. Ingressos e almoço não inclusos.'
      },
      ES: {
        tag: 'ITINERARIO COMPLETO',
        title: 'CITY TOUR: CULTURA Y FE',
        duration: '06 a 07 horas · Inicio a las 08:30',
        shortDesc:
          'Itinerario completo de 6 a 7 horas pasando por el Templo Budista, Mezquita Árabe, Catedral de Guadalupe, Itaipú Panorámica y Calle Pedro Basso.',
        highlights: [
          '08:30 – Templo Budista Chen Tien (Mañana: Espiritualidad y Contemplación)',
          '10:00 – Mezquita Árabe Omar Ibn Al-Khattab (inmersión en la cultura islámica)',
          '11:30 – Almuerzo en la zona céntrica (Sabor Local) · 13:30 – Catedral Nuestra Señora de Guadalupe',
          '15:00 – Itaipú Binacional (Visita Panorámica) · 17:00 – Calle Pedro Basso ("la calle más bonita de la ciudad")'
        ],
        notes:
          'Para grupos de más de 6 personas (van), consulta tarifas por WhatsApp. Entradas y almuerzo no incluidos.'
      },
      EN: {
        tag: 'FULL ITINERARY',
        title: 'CULTURE & FAITH CITY TOUR',
        duration: '6 to 7 hours · Starts at 8:30 AM',
        shortDesc:
          'Full 6-to-7-hour itinerary visiting the Buddhist Temple, Arab Mosque, Guadalupe Cathedral, Itaipu Panoramic View, and Pedro Basso Street.',
        highlights: [
          '08:30 AM – Chen Tien Buddhist Temple (Morning: Spirituality & Contemplation)',
          '10:00 AM – Omar Ibn Al-Khattab Arab Mosque (immersion in Islamic culture)',
          '11:30 AM – Lunch in the central area (Local Flavor) · 01:30 PM – Our Lady of Guadalupe Cathedral',
          '03:00 PM – Itaipu Binational Dam (Panoramic Visit) · 05:00 PM – Pedro Basso Street ("the prettiest street in town")'
        ],
        notes:
          'For groups larger than 6 people (van), message us on WhatsApp for rates. Admission tickets and lunch not included.'
      }
    }
  },
  {
    id: 'city-tour-foz-iguacu',
    categories: ['passeios'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 349.99,
    priceVan: null,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'PRIVATIVO',
        title: 'CITY TOUR FOZ DO IGUAÇU',
        duration: '4h a 5h · Horário a combinar',
        shortDesc:
          'Conheça as belezas da região trinacional com a 2R Turismo em um roteiro privativo pelos principais pontos turísticos de Foz.',
        highlights: [
          'Roteiro privativo adaptado ao ritmo da sua família ou grupo',
          'Busca e retorno no hotel ou Airbnb em Foz do Iguaçu',
          'Veículo climatizado credenciado COOP-IGU & Cadastur',
          'Dicas exclusivas da equipe local para fotos, compras e gastronomia'
        ],
        notes:
          'Valor referente ao veículo privativo até 6 pessoas. Ingressos nos atrativos pagos à parte.'
      },
      ES: {
        tag: 'PRIVADO',
        title: 'CITY TOUR FOZ DO IGUAÇU',
        duration: '4h a 5h · Horario a convenir',
        shortDesc:
          'Conoce las bellezas de la región trinacional con 2R Turismo en un recorrido privado por los principales puntos turísticos de Foz.',
        highlights: [
          'Itinerario privado adaptado al ritmo de tu familia o grupo',
          'Recogida y regreso en hotel o Airbnb en Foz do Iguaçu',
          'Vehículo con aire acondicionado acreditado COOP-IGU y Cadastur',
          'Consejos exclusivos del equipo local para fotos, compras y gastronomía'
        ],
        notes:
          'Tarifa correspondiente al vehículo privado hasta 6 personas. Entradas a atracciones se abonan aparte.'
      },
      EN: {
        tag: 'PRIVATE',
        title: 'FOZ DO IGUAÇU CITY TOUR',
        duration: '4h to 5h · Flexible schedule',
        shortDesc:
          'Discover the highlights of the tri-border region with 2R Turismo on a private tour of Foz do Iguaçu’s main landmarks.',
        highlights: [
          'Private itinerary tailored to your family or group’s pace',
          'Pickup and drop-off at your hotel or Airbnb in Foz do Iguaçu',
          'Air-conditioned vehicle licensed by COOP-IGU & Cadastur',
          'Insider tips from our local team for photos, shopping, and dining'
        ],
        notes:
          'Rate covers private vehicle for up to 6 people. Attraction tickets paid separately.'
      }
    }
  },
  {
    id: 'parque-das-aves',
    categories: ['passeios', 'transfers'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 200.0,
    priceVan: 300.0,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'PRIVATIVO · ATÉ 10X',
        title: 'PARQUE DAS AVES – CONTATO DIRETO COM A NATUREZA',
        duration: '2h a 3h · Horário a combinar',
        shortDesc:
          'Um verdadeiro paraíso natural! Visite um dos maiores viveiros de aves da América Latina com transporte ida e volta + tempo livre.',
        highlights: [
          'Transporte privativo ida e volta + tempo livre para explorar o parque',
          'Valor fechado do veículo: R$ 200 até 6 pessoas | R$ 300 até 10 pessoas',
          'Contato direto com aves exóticas e viveiros de imersão da Mata Atlântica',
          'Opções de parcelamento em até 10x'
        ],
        notes: 'Valor não inclui ingressos do parque.'
      },
      ES: {
        tag: 'PRIVADO · HASTA 10X',
        title: 'PARQUE DE LAS AVES – CONTACTO DIRECTO CON LA NATURALEZA',
        duration: '2h a 3h · Horario a convenir',
        shortDesc:
          '¡Un verdadero paraíso natural! Visita uno de los mayores aviarios de América Latina con traslado de ida y vuelta + tiempo libre.',
        highlights: [
          'Transporte privado de ida y vuelta + tiempo libre para recorrer el parque',
          'Tarifa cerrada del vehículo: R$ 200 hasta 6 personas | R$ 300 hasta 10 personas',
          'Contacto directo con aves exóticas y aviarios de inmersión de la Mata Atlántica',
          'Opciones de pago en hasta 10 cuotas'
        ],
        notes: 'La tarifa no incluye las entradas al parque.'
      },
      EN: {
        tag: 'PRIVATE · UP TO 10X',
        title: 'BIRD PARK (PARQUE DAS AVES) – NATURE IMMERSION',
        duration: '2h to 3h · Flexible schedule',
        shortDesc:
          'A true natural paradise! Visit one of Latin America’s largest bird parks with round-trip private transport + free time.',
        highlights: [
          'Round-trip private transport + free time to explore the park at your pace',
          'Flat vehicle rate: R$ 200 up to 6 people | R$ 300 up to 10 people',
          'Up-close encounters with exotic birds and Atlantic Rainforest walk-in aviaries',
          'Up to 10x installment payment options'
        ],
        notes: 'Rate does not include park admission tickets.'
      }
    }
  },
  {
    id: 'dreams-park-show',
    categories: ['passeios', 'transfers'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 200.0,
    priceVan: 300.0,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?auto=format&fit=crop&w=1000&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1000&q=80'
    ],
    i18n: {
      PT: {
        tag: 'PRIVATIVO · ATÉ 10X',
        title: 'DREAMS PARK SHOW – DIVERSÃO PARA TODA A FAMÍLIA',
        duration: 'Horário a combinar',
        shortDesc:
          'Transporte privativo para o Complexo Dreams: Museu de Cera, Maravilhas do Mundo, Vale dos Dinossauros e mais! Não cobramos por pessoa.',
        highlights: [
          'Complexo de atrações imperdíveis: Museu de Cera, Maravilhas do Mundo, Vale dos Dinossauros e mais',
          'Valor fechado do veículo: R$ 200 até 6 pessoas | R$ 300 até 10 pessoas (não cobramos por pessoa)',
          'Horário a combinar com total flexibilidade para sua família',
          'Opções de parcelamento em até 10x'
        ],
        notes: 'Ingressos das atrações do Complexo Dreams não inclusos.'
      },
      ES: {
        tag: 'PRIVADO · HASTA 10X',
        title: 'DREAMS PARK SHOW – DIVERSIÓN PARA TODA LA FAMILIA',
        duration: 'Horario a convenir',
        shortDesc:
          'Transporte privado al Complejo Dreams: Museo de Cera, Maravillas del Mundo, Valle de los Dinosaurios y más. ¡No cobramos por persona!',
        highlights: [
          'Complejo de atracciones imperdibles: Museo de Cera, Maravillas del Mundo, Valle de los Dinosaurios y más',
          'Tarifa cerrada del vehículo: R$ 200 hasta 6 personas | R$ 300 hasta 10 personas (no cobramos por persona)',
          'Horario a convenir con total flexibilidad para tu familia',
          'Opciones de pago en hasta 10 cuotas'
        ],
        notes: 'Entradas a las atracciones del Complejo Dreams no incluidas.'
      },
      EN: {
        tag: 'PRIVATE · UP TO 10X',
        title: 'DREAMS PARK SHOW – FUN FOR THE WHOLE FAMILY',
        duration: 'Flexible schedule',
        shortDesc:
          'Private transport to the Dreams Complex: Wax Museum, Wonders of the World, Dinosaur Valley, and more! No per-person charge.',
        highlights: [
          'Must-see attraction complex: Wax Museum, Wonders of the World, Dinosaur Valley, and more',
          'Flat vehicle rate: R$ 200 up to 6 people | R$ 300 up to 10 people (no per-person charge)',
          'Flexible schedule tailored to your family',
          'Up to 10x installment payment options'
        ],
        notes: 'Dreams Complex attraction tickets not included.'
      }
    }
  },
  {
    id: 'movie-cars-entertainment',
    categories: ['passeios', 'transfers'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 200.99,
    priceVan: 300.99,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'PRIVATIVO · ATÉ 10X',
        title: 'MOVIE CARS ENTERTAINMENT – CARROS DE FILMES',
        duration: 'Horário a combinar',
        shortDesc:
          'Museu temático com carros de filmes e séries famosas! Transporte ida e volta + tempo livre para fotos e passeio. Não cobramos por pessoa.',
        highlights: [
          'Transporte privativo até o Movie Cars Foz do Iguaçu + tempo livre para fotos e passeio',
          'Valor fechado do veículo: R$ 200,99 até 6 pessoas | R$ 300,99 até 10 pessoas (não cobramos por pessoa)',
          'Diversão garantida para todas as idades em cenários cinematográficos',
          'Horário a combinar'
        ],
        notes: 'Ingressos do parque temático não inclusos.'
      },
      ES: {
        tag: 'PRIVADO · HASTA 10X',
        title: 'MOVIE CARS ENTERTAINMENT – AUTOS DE PELÍCULAS',
        duration: 'Horario a convenir',
        shortDesc:
          '¡Museo temático con autos de películas y series famosas! Traslado ida y vuelta + tiempo libre para fotos y recorrido. No cobramos por persona.',
        highlights: [
          'Transporte privado hasta Movie Cars Foz do Iguaçu + tiempo libre para fotos y paseo',
          'Tarifa cerrada del vehículo: R$ 200,99 hasta 6 personas | R$ 300,99 hasta 10 personas (no cobramos por persona)',
          'Diversión garantizada para todas las edades en escenarios cinematográficos',
          'Horario a convenir'
        ],
        notes: 'Entradas al parque temático no incluidas.'
      },
      EN: {
        tag: 'PRIVATE · UP TO 10X',
        title: 'MOVIE CARS ENTERTAINMENT – FAMOUS FILM CARS',
        duration: 'Flexible schedule',
        shortDesc:
          'Themed museum featuring iconic cars from movies and TV shows! Round-trip transport + free time for photos and touring. No per-person charge.',
        highlights: [
          'Private transport to Movie Cars Foz do Iguaçu + free time for photos and touring',
          'Flat vehicle rate: R$ 200.99 up to 6 people | R$ 300.99 up to 10 people (no per-person charge)',
          'Guaranteed fun for all ages across cinematic movie sets',
          'Flexible schedule'
        ],
        notes: 'Theme park admission tickets not included.'
      }
    }
  },
  {
    id: 'itaipu-binacional-panoramico',
    categories: ['passeios', 'transfers'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 250.0,
    priceVan: 380.0,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1000&q=80'
    ],
    i18n: {
      PT: {
        tag: 'PRIVATIVO · ATÉ 10X',
        title: 'ITAIPU BINACIONAL (PANORÂMICO)',
        duration: 'Horário a combinar',
        shortDesc:
          'Conheça uma das maiores hidrelétricas do mundo! Tour panorâmico com vistas incríveis da barragem e do lago. Não cobramos por pessoa.',
        highlights: [
          'Transporte ida e volta até a Usina Hidrelétrica de Itaipu com conforto e segurança',
          'Valor fechado do veículo: R$ 250,00 até 6 pessoas | R$ 380,00 até 10 pessoas (não cobramos por pessoa)',
          'Tour panorâmico com vistas incríveis da barragem e do reservatório',
          'Horário a combinar'
        ],
        notes: 'Ingressos da Itaipu Binacional não inclusos.'
      },
      ES: {
        tag: 'PRIVADO · HASTA 10X',
        title: 'ITAIPÚ BINACIONAL (PANORÁMICO)',
        duration: 'Horario a convenir',
        shortDesc:
          '¡Conoce una de las centrales hidroeléctricas más grandes del mundo! Tour panorámico con vistas increíbles de la represa y el lago. No cobramos por persona.',
        highlights: [
          'Transporte ida y vuelta hasta la Represa Hidroeléctrica de Itaipú con comodidad y seguridad',
          'Tarifa cerrada del vehículo: R$ 250,00 hasta 6 personas | R$ 380,00 hasta 10 personas (no cobramos por persona)',
          'Tour panorámico con vistas increíbles de la represa y el embalse',
          'Horario a convenir'
        ],
        notes: 'Entradas a Itaipú Binacional no incluidas.'
      },
      EN: {
        tag: 'PRIVATE · UP TO 10X',
        title: 'ITAIPU BINATIONAL DAM (PANORAMIC TOUR)',
        duration: 'Flexible schedule',
        shortDesc:
          'Visit one of the world’s largest hydroelectric dams! Panoramic tour with breathtaking views of the dam and reservoir. No per-person charge.',
        highlights: [
          'Round-trip transport to the Itaipu Hydroelectric Power Plant in comfort and safety',
          'Flat vehicle rate: R$ 250.00 up to 6 people | R$ 380.00 up to 10 people (no per-person charge)',
          'Panoramic tour with sweeping views of the dam structure and lake',
          'Flexible schedule'
        ],
        notes: 'Itaipu Binational admission tickets not included.'
      }
    }
  },
  {
    id: 'marco-tres-fronteiras',
    categories: ['passeios', 'transfers'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 250.0,
    priceVan: 380.0,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'PÔR DO SOL & SHOW',
        title: 'MARCO DAS TRÊS FRONTEIRAS – PÔR DO SOL E SHOW',
        duration: 'Aprox. 03 horas de passeio',
        shortDesc:
          'Show cultural, pôr do sol e vista do encontro de Brasil, Paraguai e Argentina! Transporte com horário flexível para o passeio noturno.',
        highlights: [
          'Transporte com horário flexível para curtir o pôr do sol e os shows culturais à noite',
          'Valor fechado do veículo: R$ 250,00 até 6 pessoas | R$ 380,00 até 10 pessoas',
          'Duração aproximada de 03 horas de passeio',
          'Hora adicional: R$ 50,00 na Spin | R$ 80,00 na Van'
        ],
        notes: 'Ingresso de entrada no Marco das Três Fronteiras não incluso.'
      },
      ES: {
        tag: 'ATARDECER Y SHOW',
        title: 'HITO TRES FRONTERAS – ATARDECER Y SHOW',
        duration: 'Aprox. 03 horas de paseo',
        shortDesc:
          '¡Show cultural, atardecer y vista del encuentro de Brasil, Paraguay y Argentina! Transporte con horario flexible para el paseo nocturno.',
        highlights: [
          'Transporte con horario flexible para disfrutar del atardecer y los shows culturales por la noche',
          'Tarifa cerrada del vehículo: R$ 250,00 hasta 6 personas | R$ 380,00 hasta 10 personas',
          'Duración aproximada de 3 horas de paseo',
          'Hora adicional: R$ 50,00 en Spin | R$ 80,00 en Van'
        ],
        notes: 'Entrada al Hito Tres Fronteras no incluida.'
      },
      EN: {
        tag: 'SUNSET & SHOW',
        title: 'THREE BORDERS LANDMARK – SUNSET & SHOW',
        duration: 'Approx. 3-hour tour',
        shortDesc:
          'Cultural show, sunset, and views where Brazil, Paraguay, and Argentina meet! Flexible-schedule transport for the evening experience.',
        highlights: [
          'Flexible-schedule transport to enjoy the sunset and evening cultural performances',
          'Flat vehicle rate: R$ 250.00 up to 6 people | R$ 380.00 up to 10 people',
          'Approx. 3 hours tour duration',
          'Additional hour: R$ 50.00 in Spin | R$ 80.00 in Van'
        ],
        notes: 'Three Borders Landmark admission ticket not included.'
      }
    }
  },
  {
    id: 'transfer-aeroporto-hotel',
    categories: ['transfers'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 0,
    priceVan: 0,
    consultPrice: true,
    image:
      'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: '6 E 10 PASSAGEIROS',
        title: 'TRANSFER AEROPORTO ⇄ HOTEL – CONFORTO E PONTUALIDADE',
        duration: 'Recepção no desembarque',
        shortDesc:
          'Serviço de transfer privativo com conforto, segurança e pontualidade. Recepção no aeroporto e transporte até o hotel (ou vice-versa).',
        highlights: [
          'Valor do carro fechado (não cobramos por pessoa) — veículos para 6 e 10 passageiros',
          'Recepção personalizada no desembarque do aeroporto e transporte até o hotel (ou vice-versa)',
          'Ideal para famílias, casais e grupos com bagagens',
          'Consulte valores conforme aeroporto (Foz IGU ou Puerto Iguazú IGR) e hotel'
        ],
        notes: 'Consulte valores pelo WhatsApp informando voo, hotel e número de passageiros.'
      },
      ES: {
        tag: '6 Y 10 PASAJEROS',
        title: 'TRASLADO AEROPUERTO ⇄ HOTEL – COMODIDAD Y PUNTUALIDAD',
        duration: 'Recepción en desembarque',
        shortDesc:
          'Servicio de traslado privado con comodidad, seguridad y puntualidad. Recepción en el aeropuerto y traslado hasta el hotel (o viceversa).',
        highlights: [
          'Tarifa cerrada del vehículo (no cobramos por persona) — vehículos para 6 y 10 pasajeros',
          'Recepción personalizada en el desembarque del aeropuerto y traslado hasta tu hotel (o viceversa)',
          'Ideal para familias, parejas y grupos con equipaje',
          'Consulta tarifas según aeropuerto (Foz IGU o Puerto Iguazú IGR) y hotel'
        ],
        notes: 'Consulta tarifas por WhatsApp indicando vuelo, hotel y número de pasajeros.'
      },
      EN: {
        tag: '6 & 10 PASSENGERS',
        title: 'AIRPORT ⇄ HOTEL TRANSFER – COMFORT & PUNCTUALITY',
        duration: 'Meet & greet at arrivals',
        shortDesc:
          'Private airport transfer service with comfort, safety, and punctuality. Airport arrivals greeting and transfer to your hotel (or vice versa).',
        highlights: [
          'Flat vehicle rate (no per-person charge) — vehicles for 6 and 10 passengers',
          'Personalized greeting at airport arrivals and direct transfer to your hotel (or vice versa)',
          'Ideal for families, couples, and groups traveling with luggage',
          'Request a quote based on airport (Foz IGU or Puerto Iguazú IGR) and hotel location'
        ],
        notes: 'Message us on WhatsApp with your flight details, hotel, and group size for a quote.'
      }
    }
  }
];
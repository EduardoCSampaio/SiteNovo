const formatCurrentFxDate = (lang = 'PT') => {
  try {
    const now = new Date();
    const locale = lang === 'EN' ? 'en-US' : lang === 'ES' ? 'es-AR' : 'pt-BR';
    return new Intl.DateTimeFormat(locale, {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(now);
  } catch {
    return 'hoje';
  }
};

export const UI_TRANSLATIONS = {
  PT: {
    pageTitle: '2R Turismo Foz | Passeios e Transfer Privativo em Foz do Iguaçu',
    tagline: 'AGÊNCIA DE TURISMO',
    subtitleTitle: 'Tríplice Fronteira',
    subtitleRole: 'RECEPTIVO & PASSEIOS PRIVATIVOS',
    shareBtn: 'COMPARTILHAR',
    langAria: 'Idioma',
    langChanged: (code) => `Idioma alterado para ${code}`,
    shareDefaultTitle: '2R Turismo Foz | Passeios Privativos em Foz do Iguaçu',
    shareDefaultText:
      'Confira os passeios privativos no Brasil, Argentina e Paraguai com a 2R Turismo Foz!',
    shareTicketsTitle: 'Ingressos e Atrativos · 2R Turismo Foz',
    shareTicketsText:
      'Confira os valores de referência dos ingressos de Foz do Iguaçu, Puerto Iguazú e Ciudad del Este com a 2R Turismo Foz!',
    shareCardText:
      'Salve o contato da 2R Turismo Foz para seus passeios privativos em Foz do Iguaçu!',
    shareCopiedToast: 'Link copiado para a área de transferência!',
    shareReadyToast: 'Pronto para compartilhar!',
    addedToCartToast: (title) => `"${title}" adicionado ao roteiro!`,
    cookieToast: 'Preferências de cookies salvas.',
    nav: {
      passeios: 'Passeios',
      ingressos: 'Ingressos',
      transfers: 'Transfers',
      gastronomia: 'Gastronomia',
      frota: 'Nossa Frota',
      carrinho: 'Carrinho'
    },
    hero: {
      alt: 'Cataratas do Iguaçu - Foz do Iguaçu',
      eyebrow: 'DESCUBRA COM A 2R TURISMO FOZ',
      title: 'Passeios privativos em Foz do Iguaçu e Tríplice Fronteira',
      subtitle: 'Brasil, Argentina e Paraguai no seu ritmo',
      lead: 'Valor fechado por veículo: Spin até 6 passageiros ou Van até 10 passageiros — ingressos não inclusos.',
      installmentsBadge: 'Em até 10x com juros da máquina',
      ctaTours: 'Explorar Passeios',
      ctaFleet: 'Veículos 6 e 10 Lugares'
    },
    tickets: {
      title: 'Ingressos e atrativos',
      subtitleLine1:
        'Valores de referência dos atrativos de Foz do Iguaçu, Puerto Iguazú e Ciudad del Este.',
      subtitleLine2:
        'Monte sua lista, escolha o transporte e peça o orçamento pelo WhatsApp.',
      shareBtn: 'Compartilhar ingressos',
      fxNote: `Valores em R$ (≈) atualizados em ${formatCurrentFxDate('PT')} — valores aproximados, confirme no WhatsApp.`,
      searchLabel: 'Buscar atrativo ou ingresso',
      searchPlaceholder:
        'Ex: Cataratas, Parque das Aves, Itaipu, Macuco, Tango...',
      filterAll: 'Todos',
      filterBrazil: 'Brasil',
      filterArgentina: 'Argentina',
      filterParaguay: 'Paraguai',
      countryHeaders: {
        BRASIL: { name: 'BRASIL', currency: 'Reais (R$)' },
        ARGENTINA: { name: 'ARGENTINA', currency: 'Pesos argentinos (ARS)' },
        PARAGUAI: { name: 'PARAGUAI', currency: 'Dólares americanos (US$)' }
      },
      startingFrom: 'a partir de',
      ofPrice: 'de',
      shareCardBtn: 'Compartilhar',
      viewPricesBtn: 'Ver valores e escolher ingresso',
      hidePricesBtn: 'Ocultar opções de ingresso',
      selectOptionHint:
        'Escolha a categoria do ingresso para adicionar ao roteiro:',
      addOptionBtn: 'Adicionar',
      quoteWhatsappBtn: 'Cotar no WhatsApp',
      freeLabel: 'Grátis',
      consultLabel: 'Sob consulta',
      seasonalLabel: 'Conforme temporada',
      emptyText: 'Nenhum atrativo ou ingresso encontrado para essa busca.',
      clearFilters: 'Mostrar todos os ingressos'
    },
    catalog: {
      eyebrow: 'VEÍCULO FECHADO · INGRESSOS NÃO INCLUSOS',
      titles: {
        passeios: 'NOSSOS PASSEIOS',
        ingressos: 'INGRESSOS & EXPERIÊNCIAS',
        transfers: 'TRANSFERS PRIVATIVOS',
        gastronomia: 'EXPERIÊNCIAS GASTRONÔMICAS'
      },
      descBeforeCar: 'Escolha o porte do seu grupo diretamente no card: ',
      descCarBold: 'Spin até 6 passageiros',
      descBetween: ' ou ',
      descVanBold: 'Van até 10 passageiros',
      descAfterVan: ', com pagamento ',
      descInstallmentsBold: 'em até 10x com juros da máquina',
      countries: {
        TODOS: 'TODOS',
        BRASIL: 'BRASIL',
        ARGENTINA: 'ARGENTINA',
        PARAGUAI: 'PARAGUAI'
      },
      searchPlaceholder: 'Buscar experiência...',
      emptyText: 'Nenhuma experiência encontrada para esse filtro.',
      clearFilters: 'Limpar filtros',
      detailsBtn: 'DETALHES',
      carPill: 'Spin (até 6)',
      vanPill: 'Van (até 10)',
      vehicleRateLabel: 'VALOR DO VEÍCULO',
      consultPrice: 'Sob consulta',
      ticketPerPersonLabel: 'VALOR POR PESSOA',
      vanUpTo10Label: 'VAN ATÉ 10 PASSAGEIROS',
      carUpTo6Label: 'SPIN ATÉ 6 PASSAGEIROS',
      seats6or10: '6 ou 10 lugares',
      noPerPersonCharge: 'veículo fechado',
      ticketIncluded: 'ingresso do Parque à parte',
      parkHoursShort: 'produto avulso',
      vehicleFlatNote: 'veículo fechado',
      upTo10xShort: 'em até 10x com juros da máquina',
      shareTourTitle: 'Compartilhar passeio',
      consultValuesBtn: 'CONSULTAR VALORES',
      bookWhatsappBtn: 'RESERVAR NO WHATSAPP',
      addToCartBtn: 'ADICIONAR AO CARRINHO',
      bannerBold: 'Não cobramos por pessoa (exceto Macuco Safári avulso):',
      bannerText:
        ' valores referentes ao veículo fechado (Spin até 6 ou Van até 10 passageiros). Ingressos não inclusos — consulte também a aba Ingressos.',
      bannerInstallments: '💳 Em até 10x no cartão com juros da máquina'
    },
    fleet: {
      eyebrow: 'SPIN ATÉ 6 E VAN ATÉ 10 PASSAGEIROS · CADASTUR & COOP-IGU',
      title: 'NOSSA FROTA PRIVATIVA',
      desc: 'Empresa autorizada com registro turístico (Cadastur 62.246.417/0001-96). Clique nos pontos numerados sobre as fotos para conhecer nossos veículos.',
      zoomTitle: 'Ampliar foto',
      missingPhotoHint: 'Verifique se a foto está em',
      photoLabel: 'Foto',
      simulatorLabel: 'Simulador de Grupo (até 10p)',
      personSingular: 'pessoa',
      personPlural: 'pessoas',
      sliderMid: '6 (Spin · a partir de R$ 250)',
      sliderMax: '10 (Van · a partir de R$ 300)',
      spinDisabledNote: 'Acima de 6 passageiros, utilize a Van (até 10).',
      estimatedSplit: (priceStr) =>
        `Rateio estimado por pessoa (a partir de ${priceStr}):`,
      quoteBtn: (vehicleName, count) =>
        `COTAR ${vehicleName.toUpperCase()} PARA ${count} ${
          count === 1 ? 'PESSOA' : 'PESSOAS'
        }`
    },
    customService: {
      eyebrow: 'ATENDIMENTO PERSONALIZADO · WHATSAPP (45) 92000-5513',
      title: 'VAMOS PLANEJAR SUA PRÓXIMA EXPERIÊNCIA?',
      desc: 'Conte as datas e quantas pessoas viajam. Nossa equipe ajuda você a escolher o passeio ideal, organizar os horários das fronteiras e aproveitar cada minuto com pagamento em até 10x no cartão de crédito, com juros da máquina.',
      shareCardBtn: 'COMPARTILHAR CARTÃO'
    },
    footer: {
      googleEyebrow: 'SOMOS 5 ESTRELAS NO GOOGLE',
      googleHeadline: 'Quem viaja com a 2R Turismo recomenda',
      ratingValue: '5,0',
      reviewsCount: '18 avaliações',
      agencyLabel: '· Agência de turismo',
      googleBody:
        'Sua viagem termina aqui, mas sua experiência pode ajudar outros viajantes a escolher um receptivo de confiança em Foz do Iguaçu e na Tríplice Fronteira.',
      rateGoogleBtn: '★ AVALIAR NO GOOGLE',
      viewReviewsBtn: 'VER AVALIAÇÕES',
      checkCadastur: 'Consultar no Cadastur',
      location: 'Foz do Iguaçu e Tríplice Fronteira',
      cookiePrefs: 'Preferências de cookies'
    },
    tourModal: {
      detailsHeading: 'Detalhes e Roteiro da Experiência:',
      docHeading: 'Documentação Obrigatória (Aduana Argentina)',
      docHeadingArgentina: 'Documentação Obrigatória (Aduana Argentina)',
      docHeadingParaguay: 'Documentação Obrigatória (Aduana Paraguaia)',
      selectVehicleHeading: 'Selecione o veículo fechado (ingressos não inclusos):',
      carOption: 'Spin (até 6 passageiros)',
      vanOption: 'Van (até 10 passageiros)',
      addToCart: '+ Adicionar ao Carrinho',
      bookWhatsapp: 'Reservar no WhatsApp'
    },
    cart: {
      title: 'Meu Roteiro · 2R Turismo Foz',
      emptyTitle: 'Seu roteiro ainda está vazio',
      emptyDesc:
        'Adicione os passeios, ingressos ou transfers desejados para enviar tudo organizado pelo WhatsApp.',
      removeItemTitle: 'Remover item',
      travelDateLabel: 'Data prevista da viagem',
      travelersCountLabel: 'Quantidade de viajantes',
      travelersPlaceholder: 'Ex: 4 adultos e 1 criança',
      defaultTravelers: '4 pessoas',
      estimatedTotal: 'Estimativa Total',
      installmentsNote: 'Em até 10x no cartão com juros da máquina',
      plusConsult: '+ itens sob consulta',
      sendWhatsappBtn: 'ENVIAR ROTEIRO PELO WHATSAPP',
      vehicleLabels: {
        transferConsult: 'Transfer Privativo (Spin até 6 ou Van até 10 · Sob consulta)',
        perPerson: 'Valor por pessoa (ingresso do Parque à parte)',
        vanWithPrice: 'Van (até 10 passageiros)',
        vanConsult: 'Van (até 10 passageiros · Sob consulta)',
        car: 'Spin (até 6 passageiros)'
      }
    },
    reviewsModal: {
      googleBadge: '5,0 no Google · 18 avaliações',
      title: 'Depoimentos de Viajantes'
    },
    whatsapp: {
      headerGreeting:
        'Olá equipe 2R Turismo Foz! Vim pelo site e gostaria de informações sobre passeios privativos em Foz do Iguaçu.',
      planGreeting:
        'Olá equipe 2R Turismo Foz! Gostaria de planejar meu roteiro em Foz do Iguaçu e Tríplice Fronteira.',
      ticketQuote: (attractionTitle, optionLabel, priceDisplay) =>
        `Olá equipe 2R Turismo Foz! Gostaria de cotar/reservar o ingresso *${attractionTitle}* (${optionLabel} — ${priceDisplay}).`,
      quoteFleet: (count, vehicleName) =>
        `Olá equipe 2R Turismo Foz! Somos um grupo de *${count} ${
          count === 1 ? 'pessoa' : 'pessoas'
        }* e gostaríamos de cotar passeios com o veículo *${vehicleName}*.`,
      cardBook: (title, vehicleText) =>
        `Olá equipe 2R Turismo Foz! Gostaria de reservar/cotar *${title}*${vehicleText}.`,
      modalBook: (title, chosenLabel) =>
        `Olá equipe 2R Turismo Foz! Quero reservar/cotar *${title}* na opção *${chosenLabel}*.`,
      cartMessage: ({
        lines,
        travelDate,
        travelersCount,
        totalFormatted,
        hasConsultItems
      }) =>
        `Olá equipe *2R Turismo Foz*! Montei um roteiro pelo site e gostaria de verificar disponibilidade:\n\n` +
        `${lines.join('\n')}\n\n` +
        `📅 *Data prevista:* ${travelDate || 'A definir'}\n` +
        `👥 *Grupo:* ${travelersCount}\n` +
        `💳 *Forma:* Em até 10x no cartão de crédito, com juros da máquina / Pix\n` +
        `💰 *Estimativa parcial:* ${totalFormatted}${
          hasConsultItems ? ' (+ itens sob consulta)' : ''
        }`
    }
  },
  ES: {
    pageTitle: '2R Turismo Foz | Paseos y Transfers Privados en Foz do Iguaçu',
    tagline: 'AGENCIA DE TURISMO',
    subtitleTitle: 'Triple Frontera',
    subtitleRole: 'RECEPTIVO Y PASEOS PRIVADOS',
    shareBtn: 'COMPARTIR',
    langAria: 'Idioma',
    langChanged: (code) => `Idioma cambiado a ${code}`,
    shareDefaultTitle: '2R Turismo Foz | Paseos Privados en Foz do Iguaçu',
    shareDefaultText:
      '¡Descubre los paseos privados en Brasil, Argentina y Paraguay con 2R Turismo Foz!',
    shareTicketsTitle: 'Entradas y Atracciones · 2R Turismo Foz',
    shareTicketsText:
      '¡Consulta los valores de referencia de las entradas en Foz do Iguaçu, Puerto Iguazú y Ciudad del Este con 2R Turismo Foz!',
    shareCardText:
      '¡Guarda el contacto de 2R Turismo Foz para tus paseos privados en Foz do Iguaçu!',
    shareCopiedToast: '¡Enlace copiado al portapapeles!',
    shareReadyToast: '¡Listo para compartir!',
    addedToCartToast: (title) => `¡"${title}" agregado al itinerario!`,
    cookieToast: 'Preferencias de cookies guardadas.',
    nav: {
      passeios: 'Paseos',
      ingressos: 'Entradas',
      transfers: 'Traslados',
      gastronomia: 'Gastronomía',
      frota: 'Nuestra Flota',
      carrinho: 'Carrito'
    },
    hero: {
      alt: 'Cataratas del Iguazú - Foz do Iguaçu',
      eyebrow: 'DESCUBRE CON 2R TURISMO FOZ',
      title: 'Paseos privados en Foz do Iguaçu y la Triple Frontera',
      subtitle: 'Brasil, Argentina y Paraguay a tu ritmo',
      lead: 'Tarifa cerrada por vehículo: Spin hasta 6 pasajeros o Van hasta 10 pasajeros — entradas no incluidas.',
      installmentsBadge: 'Hasta 10 cuotas con intereses de la terminal',
      ctaTours: 'Explorar Paseos',
      ctaFleet: 'Vehículos 6 y 10 Plazas'
    },
    tickets: {
      title: 'Entradas y atractivos',
      subtitleLine1:
        'Valores de referencia de los atractivos de Foz do Iguaçu, Puerto Iguazú y Ciudad del Este.',
      subtitleLine2:
        'Arma tu lista, elige el transporte y pide tu presupuesto por WhatsApp.',
      shareBtn: 'Compartir entradas',
      fxNote: `Valores en R$ (≈) actualizados el ${formatCurrentFxDate('ES')} — valores aproximados, confirme por WhatsApp.`,
      searchLabel: 'Buscar atractivo o entrada',
      searchPlaceholder:
        'Ej: Cataratas, Parque de las Aves, Itaipú, Macuco, Tango...',
      filterAll: 'Todos',
      filterBrazil: 'Brasil',
      filterArgentina: 'Argentina',
      filterParaguay: 'Paraguay',
      countryHeaders: {
        BRASIL: { name: 'BRASIL', currency: 'Reales (R$)' },
        ARGENTINA: { name: 'ARGENTINA', currency: 'Pesos argentinos (ARS)' },
        PARAGUAI: {
          name: 'PARAGUAY',
          currency: 'Dólares estadounidenses (US$)'
        }
      },
      startingFrom: 'a partir de',
      ofPrice: 'de',
      shareCardBtn: 'Compartir',
      viewPricesBtn: 'Ver valores y elegir entrada',
      hidePricesBtn: 'Ocultar opciones de entrada',
      selectOptionHint:
        'Elige la categoría de entrada para agregar al itinerario:',
      addOptionBtn: 'Agregar',
      quoteWhatsappBtn: 'Cotizar en WhatsApp',
      freeLabel: 'Gratis',
      consultLabel: 'A consultar',
      seasonalLabel: 'Según temporada',
      emptyText: 'No se encontraron atractivos o entradas para esta búsqueda.',
      clearFilters: 'Mostrar todas las entradas'
    },
    catalog: {
      eyebrow: 'VEHÍCULO PRIVADO · ENTRADAS NO INCLUIDAS',
      titles: {
        passeios: 'NUESTROS PASEOS',
        ingressos: 'ENTRADAS Y EXPERIENCIAS',
        transfers: 'TRASLADOS PRIVADOS',
        gastronomia: 'EXPERIENCIAS GASTRONÓMICAS'
      },
      descBeforeCar:
        'Elige el tamaño de tu grupo directamente en la tarjeta: ',
      descCarBold: 'Spin hasta 6 pasajeros',
      descBetween: ' o ',
      descVanBold: 'Van hasta 10 pasajeros',
      descAfterVan: ', con pago ',
      descInstallmentsBold: 'en hasta 10 cuotas con intereses de la terminal',
      countries: {
        TODOS: 'TODOS',
        BRASIL: 'BRASIL',
        ARGENTINA: 'ARGENTINA',
        PARAGUAI: 'PARAGUAY'
      },
      searchPlaceholder: 'Buscar experiencia...',
      emptyText: 'No se encontraron experiencias para este filtro.',
      clearFilters: 'Limpiar filtros',
      detailsBtn: 'DETALLES',
      carPill: 'Spin (hasta 6)',
      vanPill: 'Van (hasta 10)',
      vehicleRateLabel: 'TARIFA DEL VEHÍCULO',
      consultPrice: 'A consultar',
      ticketPerPersonLabel: 'VALOR POR PERSONA',
      vanUpTo10Label: 'VAN HASTA 10 PASAJEROS',
      carUpTo6Label: 'SPIN HASTA 6 PASAJEROS',
      seats6or10: '6 o 10 plazas',
      noPerPersonCharge: 'vehículo privado',
      ticketIncluded: 'entrada al Parque aparte',
      parkHoursShort: 'producto individual',
      vehicleFlatNote: 'vehículo privado',
      upTo10xShort: 'hasta 10x con intereses',
      shareTourTitle: 'Compartir paseo',
      consultValuesBtn: 'CONSULTAR TARIFAS',
      bookWhatsappBtn: 'RESERVAR POR WHATSAPP',
      addToCartBtn: 'AGREGAR AL CARRITO',
      bannerBold: 'No cobramos por persona (excepto Macuco Safari individual):',
      bannerText:
        ' tarifas correspondientes al vehículo privado (Spin hasta 6 o Van hasta 10 pasajeros). Entradas no incluidas — consulta también la pestaña Entradas.',
      bannerInstallments: '💳 Hasta 10 cuotas con intereses de la terminal'
    },
    fleet: {
      eyebrow: 'SPIN HASTA 6 Y VAN HASTA 10 PASAJEROS · CADASTUR Y COOP-IGU',
      title: 'NUESTRA FLOTA PRIVADA',
      desc: 'Empresa autorizada con registro turístico (Cadastur 62.246.417/0001-96). Haz clic en los puntos numerados sobre las fotos para conocer nuestros vehículos.',
      zoomTitle: 'Ampliar foto',
      missingPhotoHint: 'Verifica si la foto está en',
      photoLabel: 'Foto',
      simulatorLabel: 'Simulador de Grupo (hasta 10p)',
      personSingular: 'persona',
      personPlural: 'personas',
      sliderMid: '6 (Spin · a partir de R$ 250)',
      sliderMax: '10 (Van · a partir de R$ 300)',
      spinDisabledNote: 'Más de 6 pasajeros: solo disponible en Van (hasta 10).',
      estimatedSplit: (priceStr) =>
        `Costo estimado por persona (a partir de ${priceStr}):`,
      quoteBtn: (vehicleName, count) =>
        `COTIZAR ${vehicleName.toUpperCase()} PARA ${count} ${
          count === 1 ? 'PERSONA' : 'PERSONAS'
        }`
    },
    customService: {
      eyebrow: 'ATENCIÓN PERSONALIZADA · WHATSAPP (45) 92000-5513',
      title: '¿PLANIFICAMOS TU PRÓXIMA EXPERIENCIA?',
      desc: 'Cuéntanos las fechas y cuántas personas viajan. Nuestro equipo te ayuda a elegir el paseo ideal, organizar los horarios de frontera y aprovechar cada minuto con pago en hasta 10 cuotas con intereses de la terminal.',
      shareCardBtn: 'COMPARTIR TARJETA'
    },
    footer: {
      googleEyebrow: 'SOMOS 5 ESTRELLAS EN GOOGLE',
      googleHeadline: 'Quienes viajan con 2R Turismo lo recomiendan',
      ratingValue: '5,0',
      reviewsCount: '18 reseñas',
      agencyLabel: '· Agencia de turismo',
      googleBody:
        'Tu viaje termina aquí, pero tu experiencia puede ayudar a otros viajeros a elegir un receptivo de confianza en Foz do Iguaçu y la Triple Frontera.',
      rateGoogleBtn: '★ CALIFICAR EN GOOGLE',
      viewReviewsBtn: 'VER RESEÑAS',
      checkCadastur: 'Consultar en Cadastur',
      location: 'Foz do Iguaçu y Triple Frontera',
      cookiePrefs: 'Preferencias de cookies'
    },
    tourModal: {
      detailsHeading: 'Detalles e Itinerario de la Experiencia:',
      docHeading: 'Documentación Obligatoria (Aduana Argentina)',
      docHeadingArgentina: 'Documentación Obligatoria (Aduana Argentina)',
      docHeadingParaguay: 'Documentación Obligatoria (Aduana Paraguaya)',
      selectVehicleHeading:
        'Selecciona el vehículo privado (entradas no incluidas):',
      carOption: 'Spin (hasta 6 pasajeros)',
      vanOption: 'Van (hasta 10 pasajeros)',
      addToCart: '+ Agregar al Carrito',
      bookWhatsapp: 'Reservar por WhatsApp'
    },
    cart: {
      title: 'Mi Itinerario · 2R Turismo Foz',
      emptyTitle: 'Tu itinerario aún está vacío',
      emptyDesc:
        'Agrega los paseos, entradas o traslados deseados para enviar todo organizado por WhatsApp.',
      removeItemTitle: 'Eliminar artículo',
      travelDateLabel: 'Fecha estimada del viaje',
      travelersCountLabel: 'Cantidad de viajeros',
      travelersPlaceholder: 'Ej: 4 adultos y 1 niño',
      defaultTravelers: '4 personas',
      estimatedTotal: 'Estimación Total',
      installmentsNote: 'Hasta 10 cuotas con intereses de la terminal',
      plusConsult: '+ artículos a consultar',
      sendWhatsappBtn: 'ENVIAR ITINERARIO POR WHATSAPP',
      vehicleLabels: {
        transferConsult: 'Traslado Privado (Spin hasta 6 o Van hasta 10 · A consultar)',
        perPerson: 'Valor por persona (entrada al Parque aparte)',
        vanWithPrice: 'Van (hasta 10 pasajeros)',
        vanConsult: 'Van (hasta 10 pasajeros · A consultar)',
        car: 'Spin (hasta 6 pasajeros)'
      }
    },
    reviewsModal: {
      googleBadge: '5,0 en Google · 18 reseñas',
      title: 'Testimonios de Viajeros'
    },
    whatsapp: {
      headerGreeting:
        '¡Hola equipo de 2R Turismo Foz! Visité el sitio web y me gustaría recibir información sobre paseos privados en Foz do Iguaçu.',
      planGreeting:
        '¡Hola equipo de 2R Turismo Foz! Me gustaría planificar mi itinerario en Foz do Iguaçu y la Triple Frontera.',
      ticketQuote: (attractionTitle, optionLabel, priceDisplay) =>
        `¡Hola equipo de 2R Turismo Foz! Me gustaría cotizar/reservar la entrada *${attractionTitle}* (${optionLabel} — ${priceDisplay}).`,
      quoteFleet: (count, vehicleName) =>
        `¡Hola equipo de 2R Turismo Foz! Somos un grupo de *${count} ${
          count === 1 ? 'persona' : 'personas'
        }* y nos gustaría cotizar paseos con el vehículo *${vehicleName}*.`,
      cardBook: (title, vehicleText) =>
        `¡Hola equipo de 2R Turismo Foz! Me gustaría reservar/cotar *${title}*${vehicleText}.`,
      modalBook: (title, chosenLabel) =>
        `¡Hola equipo de 2R Turismo Foz! Quiero reservar/cotar *${title}* en la opción *${chosenLabel}*.`,
      cartMessage: ({
        lines,
        travelDate,
        travelersCount,
        totalFormatted,
        hasConsultItems
      }) =>
        `¡Hola equipo de *2R Turismo Foz*! Armé un itinerario en el sitio web y me gustaría verificar disponibilidad:\n\n` +
        `${lines.join('\n')}\n\n` +
        `📅 *Fecha estimada:* ${travelDate || 'Por definir'}\n` +
        `👥 *Grupo:* ${travelersCount}\n` +
        `💳 *Forma de pago:* Hasta 10 cuotas con intereses de la terminal / Pix\n` +
        `💰 *Estimación parcial:* ${totalFormatted}${
          hasConsultItems ? ' (+ artículos a consultar)' : ''
        }`
    }
  },
  EN: {
    pageTitle: '2R Turismo Foz | Private Tours & Transfers in Iguazu Falls',
    tagline: 'TRAVEL AGENCY',
    subtitleTitle: 'Triple Frontier',
    subtitleRole: 'INBOUND & PRIVATE TOURS',
    shareBtn: 'SHARE',
    langAria: 'Language',
    langChanged: (code) => `Language changed to ${code}`,
    shareDefaultTitle: '2R Turismo Foz | Private Tours in Foz do Iguaçu',
    shareDefaultText:
      'Check out private tours in Brazil, Argentina and Paraguay with 2R Turismo Foz!',
    shareTicketsTitle: 'Tickets & Attractions · 2R Turismo Foz',
    shareTicketsText:
      'Check out reference ticket prices for Foz do Iguaçu, Puerto Iguazú, and Ciudad del Este with 2R Turismo Foz!',
    shareCardText:
      'Save 2R Turismo Foz’s contact for your private tours in Foz do Iguaçu!',
    shareCopiedToast: 'Link copied to clipboard!',
    shareReadyToast: 'Ready to share!',
    addedToCartToast: (title) => `"${title}" added to your itinerary!`,
    cookieToast: 'Cookie preferences saved.',
    nav: {
      passeios: 'Tours',
      ingressos: 'Tickets',
      transfers: 'Transfers',
      gastronomia: 'Gastronomy',
      frota: 'Our Fleet',
      carrinho: 'Cart'
    },
    hero: {
      alt: 'Iguazu Falls - Foz do Iguaçu',
      eyebrow: 'DISCOVER WITH 2R TURISMO FOZ',
      title: 'Private tours in Foz do Iguaçu & Triple Frontier',
      subtitle: 'Brazil, Argentina and Paraguay at your own pace',
      lead: 'Flat rate per private vehicle: Spin up to 6 passengers or Van up to 10 passengers — tickets not included.',
      installmentsBadge: 'Up to 10x with card machine interest',
      ctaTours: 'Explore Tours',
      ctaFleet: '6 & 10-Seat Vehicles'
    },
    tickets: {
      title: 'Tickets & attractions',
      subtitleLine1:
        'Reference ticket prices for attractions in Foz do Iguaçu, Puerto Iguazú, and Ciudad del Este.',
      subtitleLine2:
        'Build your list, choose your transport, and request a quote on WhatsApp.',
      shareBtn: 'Share tickets',
      fxNote: `BRL (R$ ≈) values updated ${formatCurrentFxDate('EN')} — approximate rates, confirm on WhatsApp.`,
      searchLabel: 'Search attraction or ticket',
      searchPlaceholder: 'E.g.: Falls, Bird Park, Itaipu, Macuco, Tango...',
      filterAll: 'All',
      filterBrazil: 'Brazil',
      filterArgentina: 'Argentina',
      filterParaguay: 'Paraguay',
      countryHeaders: {
        BRASIL: { name: 'BRAZIL', currency: 'Brazilian Reais (R$)' },
        ARGENTINA: { name: 'ARGENTINA', currency: 'Argentine Pesos (ARS)' },
        PARAGUAI: { name: 'PARAGUAY', currency: 'US Dollars (US$)' }
      },
      startingFrom: 'from',
      ofPrice: 'was',
      shareCardBtn: 'Share',
      viewPricesBtn: 'View prices & choose ticket',
      hidePricesBtn: 'Hide ticket options',
      selectOptionHint: 'Choose a ticket category to add to your itinerary:',
      addOptionBtn: 'Add',
      quoteWhatsappBtn: 'Quote on WhatsApp',
      freeLabel: 'Free',
      consultLabel: 'On request',
      seasonalLabel: 'Seasonal rate',
      emptyText: 'No attractions or tickets found matching your search.',
      clearFilters: 'Show all tickets'
    },
    catalog: {
      eyebrow: 'PRIVATE VEHICLE · TICKETS NOT INCLUDED',
      titles: {
        passeios: 'OUR TOURS',
        ingressos: 'TICKETS & EXPERIENCES',
        transfers: 'PRIVATE TRANSFERS',
        gastronomia: 'GASTRONOMIC EXPERIENCES'
      },
      descBeforeCar: 'Choose your group size directly on the card: ',
      descCarBold: 'Spin up to 6 passengers',
      descBetween: ' or ',
      descVanBold: 'Van up to 10 passengers',
      descAfterVan: ', with credit card installments ',
      descInstallmentsBold: 'up to 10x with card machine interest',
      countries: {
        TODOS: 'ALL',
        BRASIL: 'BRAZIL',
        ARGENTINA: 'ARGENTINA',
        PARAGUAI: 'PARAGUAY'
      },
      searchPlaceholder: 'Search experience...',
      emptyText: 'No experiences found for this filter.',
      clearFilters: 'Clear filters',
      detailsBtn: 'DETAILS',
      carPill: 'Spin (up to 6)',
      vanPill: 'Van (up to 10)',
      vehicleRateLabel: 'VEHICLE RATE',
      consultPrice: 'On request',
      ticketPerPersonLabel: 'PER PERSON RATE',
      vanUpTo10Label: 'VAN UP TO 10 PASSENGERS',
      carUpTo6Label: 'SPIN UP TO 6 PASSENGERS',
      seats6or10: '6 or 10 seats',
      noPerPersonCharge: 'private vehicle',
      ticketIncluded: 'Park ticket separate',
      parkHoursShort: 'standalone activity',
      vehicleFlatNote: 'flat vehicle rate',
      upTo10xShort: 'up to 10x w/ card fees',
      shareTourTitle: 'Share tour',
      consultValuesBtn: 'REQUEST QUOTE',
      bookWhatsappBtn: 'BOOK ON WHATSAPP',
      addToCartBtn: 'ADD TO CART',
      bannerBold: 'Flat per-vehicle rate (except standalone Macuco Safari):',
      bannerText:
        ' rates cover the private vehicle (Spin up to 6 or Van up to 10 passengers). Tickets not included — see the Tickets tab for reference prices.',
      bannerInstallments: '💳 Up to 10x with card machine interest'
    },
    fleet: {
      eyebrow: 'SPIN UP TO 6 & VAN UP TO 10 PASSENGERS · CADASTUR & COOP-IGU',
      title: 'OUR PRIVATE FLEET',
      desc: 'Licensed operator with official tourism registration (Cadastur 62.246.417/0001-96). Click the numbered pins on the photos to explore our vehicles.',
      zoomTitle: 'Enlarge photo',
      missingPhotoHint: 'Check if the photo is located at',
      photoLabel: 'Photo',
      simulatorLabel: 'Group Simulator (up to 10p)',
      personSingular: 'person',
      personPlural: 'people',
      sliderMid: '6 (Spin · from R$ 250)',
      sliderMax: '10 (Van · from R$ 300)',
      spinDisabledNote: 'Above 6 passengers, only the Van (up to 10) is available.',
      estimatedSplit: (priceStr) =>
        `Estimated cost per person (from ${priceStr}):`,
      quoteBtn: (vehicleName, count) =>
        `QUOTE ${vehicleName.toUpperCase()} FOR ${count} ${
          count === 1 ? 'PERSON' : 'PEOPLE'
        }`
    },
    customService: {
      eyebrow: 'PERSONALIZED SERVICE · WHATSAPP (45) 92000-5513',
      title: 'SHALL WE PLAN YOUR NEXT EXPERIENCE?',
      desc: 'Tell us your travel dates and group size. Our team helps you pick the ideal tour, organize border crossing schedules, and pay in up to 10x by credit card with card machine interest.',
      shareCardBtn: 'SHARE CONTACT CARD'
    },
    footer: {
      googleEyebrow: 'WE ARE 5 STARS ON GOOGLE',
      googleHeadline: 'Travelers with 2R Turismo recommend us',
      ratingValue: '5.0',
      reviewsCount: '18 reviews',
      agencyLabel: '· Travel agency',
      googleBody:
        'Your trip ends here, but your experience can help fellow travelers choose a trusted local operator in Foz do Iguaçu and the Triple Frontier.',
      rateGoogleBtn: '★ REVIEW ON GOOGLE',
      viewReviewsBtn: 'VIEW REVIEWS',
      checkCadastur: 'Verify on Cadastur',
      location: 'Foz do Iguaçu & Triple Frontier',
      cookiePrefs: 'Cookie preferences'
    },
    tourModal: {
      detailsHeading: 'Experience Details & Itinerary:',
      docHeading: 'Required Documentation (Argentine Customs)',
      docHeadingArgentina: 'Required Documentation (Argentine Customs)',
      docHeadingParaguay: 'Required Documentation (Paraguayan Customs)',
      selectVehicleHeading: 'Select private vehicle (tickets not included):',
      carOption: 'Spin (up to 6 passengers)',
      vanOption: 'Van (up to 10 passengers)',
      addToCart: '+ Add to Cart',
      bookWhatsapp: 'Book on WhatsApp'
    },
    cart: {
      title: 'My Itinerary · 2R Turismo Foz',
      emptyTitle: 'Your itinerary is still empty',
      emptyDesc:
        'Add your desired tours, tickets, or transfers to send everything neatly organized via WhatsApp.',
      removeItemTitle: 'Remove item',
      travelDateLabel: 'Estimated travel date',
      travelersCountLabel: 'Number of travelers',
      travelersPlaceholder: 'E.g., 4 adults and 1 child',
      defaultTravelers: '4 people',
      estimatedTotal: 'Estimated Total',
      installmentsNote: 'Up to 10x with card machine interest',
      plusConsult: '+ items on request',
      sendWhatsappBtn: 'SEND ITINERARY ON WHATSAPP',
      vehicleLabels: {
        transferConsult: 'Private Transfer (Spin up to 6 or Van up to 10 · On request)',
        perPerson: 'Per person rate (Park ticket separate)',
        vanWithPrice: 'Van (up to 10 passengers)',
        vanConsult: 'Van (up to 10 passengers · On request)',
        car: 'Spin (up to 6 passengers)'
      }
    },
    reviewsModal: {
      googleBadge: '5.0 on Google · 18 reviews',
      title: 'Traveler Reviews'
    },
    whatsapp: {
      headerGreeting:
        'Hello 2R Turismo Foz team! I visited your website and would like information about private tours in Foz do Iguaçu.',
      planGreeting:
        'Hello 2R Turismo Foz team! I would like to plan my itinerary in Foz do Iguaçu and the Triple Frontier.',
      ticketQuote: (attractionTitle, optionLabel, priceDisplay) =>
        `Hello 2R Turismo Foz team! I would like a quote/booking for the ticket *${attractionTitle}* (${optionLabel} — ${priceDisplay}).`,
      quoteFleet: (count, vehicleName) =>
        `Hello 2R Turismo Foz team! We are a group of *${count} ${
          count === 1 ? 'person' : 'people'
        }* and would like a quote for tours with the *${vehicleName}*.`,
      cardBook: (title, vehicleText) =>
        `Hello 2R Turismo Foz team! I would like to book/get a quote for *${title}*${vehicleText}.`,
      modalBook: (title, chosenLabel) =>
        `Hello 2R Turismo Foz team! I would like to book/get a quote for *${title}* with option *${chosenLabel}*.`,
      cartMessage: ({
        lines,
        travelDate,
        travelersCount,
        totalFormatted,
        hasConsultItems
      }) =>
        `Hello *2R Turismo Foz* team! I built an itinerary on your website and would like to check availability:\n\n` +
        `${lines.join('\n')}\n\n` +
        `📅 *Estimated date:* ${travelDate || 'To be decided'}\n` +
        `👥 *Group:* ${travelersCount}\n` +
        `💳 *Payment:* Up to 10x with card machine interest / Pix\n` +
        `💰 *Partial estimate:* ${totalFormatted}${
          hasConsultItems ? ' (+ items on request)' : ''
        }`
    }
  }
};

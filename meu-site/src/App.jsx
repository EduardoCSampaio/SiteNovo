import React, { useState, useEffect, useMemo } from 'react';
import {
  Share2,
  MessageCircle,
  MapPin,
  Ticket,
  Car,
  Utensils,
  ShoppingCart,
  Search,
  Plus,
  Trash2,
  X,
  Check,
  Star,
  Users,
  ShieldCheck,
  Sparkles,
  Snowflake,
  Briefcase,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Globe,
  Calendar,
  Info,
  BadgeCheck,
  Clock,
  CreditCard,
  AlertTriangle,
  HelpCircle,
  ChevronDown,
  Phone
} from 'lucide-react';

// Ícone SVG do Instagram
function InstagramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

// ============================================================================
// CONFIGURAÇÃO OFICIAL DA MARCA 2R TURISMO & CONTATOS
// ============================================================================
const BRAND_CONFIG = {
  name: '2R Turismo',
  logoPath: '/fotos/logo-2r.jpg',
  whatsappNumber: '5545920005513',
  whatsappDisplay: '(45) 92000-5513',
  phoneNumber: '+5521965261777',
  phoneDisplay: '(21) 96526-1777',
  cadastur: '62.246.417/0001-96',
  instagramHandle: '@2rturismo_foz',
  instagramUrl: 'https://www.instagram.com/2rturismo_foz',
  googleReviewUrl: 'https://g.page/r/CWtsZFBW1-oSEBE/review'
};

// ============================================================================
// DICIONÁRIO COMPLETO DE TRADUÇÕES (PT · ES · EN)
// ============================================================================
const UI_TRANSLATIONS = {
  PT: {
    pageTitle: '2R Turismo · Agência de Turismo | Foz do Iguaçu e Tríplice Fronteira',
    tagline: 'AGÊNCIA DE TURISMO',
    subtitleTitle: 'Tríplice Fronteira',
    subtitleRole: 'RECEPTIVO & PASSEIOS PRIVATIVOS',
    shareBtn: 'COMPARTILHAR',
    langAria: 'Idioma',
    langChanged: (code) => `Idioma alterado para ${code}`,
    shareDefaultTitle: '2R Turismo · Foz do Iguaçu e Tríplice Fronteira',
    shareDefaultText: 'Confira os passeios privativos no Brasil, Argentina e Paraguai com a 2R Turismo!',
    shareCardText: 'Salve o contato da 2R Turismo para seus passeios privativos em Foz do Iguaçu!',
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
      faq: 'Dúvidas',
      carrinho: 'Carrinho'
    },
    hero: {
      alt: 'Cataratas do Iguaçu - Foz do Iguaçu',
      eyebrow: 'DESCUBRA COM A 2R TURISMO',
      title: 'FOZ DO IGUAÇU',
      subtitle: 'e a Tríplice Fronteira',
      lead: 'Passeios privativos no Brasil, Argentina e Paraguai — não cobramos por pessoa!',
      installmentsBadge: 'Parcelamento em até 10x',
      ctaTours: 'Explorar Passeios',
      ctaFleet: 'Veículos 6 e 10 Lugares'
    },
    catalog: {
      eyebrow: 'NÃO COBRAMOS POR PESSOA · VALOR FECHADO DO VEÍCULO',
      titles: {
        passeios: 'NOSSOS PASSEIOS',
        ingressos: 'INGRESSOS & EXPERIÊNCIAS',
        transfers: 'TRANSFERS PRIVATIVOS',
        gastronomia: 'EXPERIÊNCIAS GASTRONÔMICAS'
      },
      descBeforeCar: 'Escolha o porte do seu grupo diretamente no card: ',
      descCarBold: 'Carro para até 6 passageiros',
      descBetween: ' ou ',
      descVanBold: 'Van para até 10 passageiros',
      descAfterVan: ', com parcelamento em até ',
      descInstallmentsBold: '10x',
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
      carPill: 'Carro (até 6p)',
      vanPill: 'Van (até 10p)',
      vehicleRateLabel: 'VALOR DO VEÍCULO',
      consultPrice: 'Sob consulta',
      ticketPerPersonLabel: 'INGRESSO POR PESSOA',
      vanUpTo10Label: 'VAN ATÉ 10 PASSAGEIROS',
      carUpTo6Label: 'CARRO ATÉ 6 PASSAGEIROS',
      seats6or10: '6 ou 10 lugares',
      noPerPersonCharge: 'não cobra por pessoa',
      ticketIncluded: 'ingresso incluso',
      parkHoursShort: '09h às 16h',
      vehicleFlatNote: 'valor do veículo',
      upTo10xShort: 'em até 10x',
      shareTourTitle: 'Compartilhar passeio',
      consultValuesBtn: 'CONSULTAR VALORES',
      bookWhatsappBtn: 'RESERVAR NO WHATSAPP',
      addToCartBtn: 'ADICIONAR AO CARRINHO',
      bannerBold: 'Não cobramos por pessoa:',
      bannerText:
        ' valores referentes ao veículo fechado (até 6 ou até 10 passageiros), exceto Macuco Safári (ingresso individual).',
      bannerInstallments: '💳 Parcelamento em até 10x'
    },
    fleet: {
      eyebrow: 'VEÍCULOS PARA 6 E 10 PASSAGEIROS · CADASTUR & COOP-IGU',
      title: 'NOSSA FROTA PRIVATIVA',
      desc: 'Empresa autorizada com registro turístico em Foz do Iguaçu. Clique nos pontos numerados sobre as fotos para conhecer nossos veículos.',
      zoomTitle: 'Ampliar foto',
      missingPhotoHint: 'Verifique se a foto está em',
      photoLabel: 'Foto',
      simulatorLabel: 'Simulador de Grupo (até 10p)',
      personSingular: 'pessoa',
      personPlural: 'pessoas',
      sliderMid: '6 (Spin · R$ 250)',
      sliderMax: '10 (Van · R$ 300)',
      estimatedSplit: (priceStr) => `Rateio estimado por pessoa (passeio de ${priceStr}):`,
      quoteBtn: (vehicleName, count) =>
        `COTAR ${vehicleName.toUpperCase()} PARA ${count} ${count === 1 ? 'PESSOA' : 'PESSOAS'}`
    },
    customService: {
      eyebrow: 'ATENDIMENTO PERSONALIZADO · (45) 92000-5513',
      title: 'VAMOS PLANEJAR SUA PRÓXIMA EXPERIÊNCIA?',
      desc: 'Conte as datas e quantas pessoas viajam. Nossa equipe ajuda você a escolher o passeio ideal, organizar os horários das fronteiras e aproveitar cada minuto com parcelamento em até 10x.',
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
      checkCadastur: 'Cadastur / CNPJ: 62.246.417/0001-96',
      location: 'Foz do Iguaçu e Tríplice Fronteira',
      cookiePrefs: 'Preferências de cookies'
    },
    tourModal: {
      detailsHeading: 'Detalhes e Roteiro da Experiência:',
      docHeading: 'Documentação Obrigatória (Aduana Argentina)',
      selectVehicleHeading: 'Selecione o veículo (não cobramos por pessoa):',
      carOption: 'Carro (até 6 pessoas)',
      vanOption: 'Van (até 10 pessoas)',
      addToCart: '+ Adicionar ao Carrinho',
      bookWhatsapp: 'Reservar no WhatsApp'
    },
    cart: {
      title: 'Meu Roteiro · 2R Turismo',
      emptyTitle: 'Seu roteiro ainda está vazio',
      emptyDesc:
        'Adicione os passeios, ingressos ou transfers desejados para enviar tudo organizado pelo WhatsApp.',
      removeItemTitle: 'Remover item',
      travelDateLabel: 'Data prevista da viagem',
      travelersCountLabel: 'Quantidade de viajantes',
      travelersPlaceholder: 'Ex: 4 adultos e 1 criança',
      defaultTravelers: '4 pessoas',
      estimatedTotal: 'Estimativa Total',
      installmentsNote: 'Parcelamento em até 10x',
      plusConsult: '+ itens sob consulta',
      sendWhatsappBtn: 'ENVIAR ROTEIRO PELO WHATSAPP',
      vehicleLabels: {
        transferConsult: 'Transfer Privativo (6 ou 10 pessoas · Sob consulta)',
        perPerson: 'Ingresso por pessoa',
        vanWithPrice: 'Van Executiva (até 10 pessoas)',
        vanConsult: 'Van Executiva (até 10 pessoas · Sob consulta)',
        car: 'Carro Privativo (até 6 pessoas)'
      }
    },
    reviewsModal: {
      googleBadge: '5,0 no Google',
      title: 'Depoimentos de Viajantes'
    },
    whatsapp: {
      headerGreeting:
        'Olá equipe 2R Turismo! Vim pelo site e gostaria de informações sobre passeios em Foz do Iguaçu.',
      planGreeting:
        'Olá equipe 2R Turismo! Gostaria de planejar meu roteiro em Foz do Iguaçu e Tríplice Fronteira.',
      quoteFleet: (count, vehicleName) =>
        `Olá equipe 2R Turismo! Somos um grupo de *${count} ${
          count === 1 ? 'pessoa' : 'pessoas'
        }* e gostaríamos de cotar passeios com o veículo *${vehicleName}*.`,
      cardBook: (title, vehicleText) =>
        `Olá, 2R Turismo Foz! Quero reservar o passeio "${title}"${vehicleText}.`,
      modalBook: (title, chosenLabel) =>
        `Olá, 2R Turismo Foz! Quero reservar o passeio "${title}" (${chosenLabel}).`,
      cartMessage: ({ lines, travelDate, travelersCount, totalFormatted, hasConsultItems }) =>
        `Olá equipe *2R Turismo*! Montei um roteiro pelo site e gostaria de verificar disponibilidade:\n\n` +
        `${lines.join('\n')}\n\n` +
        `📅 *Data prevista:* ${travelDate || 'A definir'}\n` +
        `👥 *Grupo:* ${travelersCount}\n` +
        `💳 *Forma:* Parcelamento em até 10x / Pix\n` +
        `💰 *Estimativa parcial:* ${totalFormatted}${
          hasConsultItems ? ' (+ itens sob consulta)' : ''
        }`
    }
  },
  ES: {
    pageTitle: '2R Turismo · Agencia de Turismo | Foz do Iguaçu y la Triple Frontera',
    tagline: 'AGENCIA DE TURISMO',
    subtitleTitle: 'Triple Frontera',
    subtitleRole: 'RECEPTIVO Y PASEOS PRIVADOS',
    shareBtn: 'COMPARTIR',
    langAria: 'Idioma',
    langChanged: (code) => `Idioma cambiado a ${code}`,
    shareDefaultTitle: '2R Turismo · Foz do Iguaçu y la Triple Frontera',
    shareDefaultText: '¡Descubre los paseos privados en Brasil, Argentina y Paraguay con 2R Turismo!',
    shareCardText: '¡Guarda el contacto de 2R Turismo para tus paseos privados en Foz do Iguaçu!',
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
      faq: 'Dudas',
      carrinho: 'Carrito'
    },
    hero: {
      alt: 'Cataratas del Iguazú - Foz do Iguaçu',
      eyebrow: 'DESCUBRE CON 2R TURISMO',
      title: 'FOZ DO IGUAÇU',
      subtitle: 'y la Triple Frontera',
      lead: 'Paseos privados en Brasil, Argentina y Paraguay — ¡no cobramos por persona!',
      installmentsBadge: 'Pago en hasta 10 cuotas',
      ctaTours: 'Explorar Paseos',
      ctaFleet: 'Vehículos 6 y 10 Plazas'
    },
    catalog: {
      eyebrow: 'NO COBRAMOS POR PERSONA · TARIFA CERRADA POR VEHÍCULO',
      titles: {
        passeios: 'NUESTROS PASEOS',
        ingressos: 'ENTRADAS Y EXPERIENCIAS',
        transfers: 'TRASLADOS PRIVADOS',
        gastronomia: 'EXPERIENCIAS GASTRONÓMICAS'
      },
      descBeforeCar: 'Elige el tamaño de tu grupo directamente en la tarjeta: ',
      descCarBold: 'Auto para hasta 6 pasajeros',
      descBetween: ' o ',
      descVanBold: 'Van para hasta 10 pasajeros',
      descAfterVan: ', con pago en hasta ',
      descInstallmentsBold: '10 cuotas',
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
      carPill: 'Auto (hasta 6p)',
      vanPill: 'Van (hasta 10p)',
      vehicleRateLabel: 'TARIFA DEL VEHÍCULO',
      consultPrice: 'A consultar',
      ticketPerPersonLabel: 'ENTRADA POR PERSONA',
      vanUpTo10Label: 'VAN HASTA 10 PASAJEROS',
      carUpTo6Label: 'AUTO HASTA 6 PASAJEROS',
      seats6or10: '6 o 10 plazas',
      noPerPersonCharge: 'no cobra por persona',
      ticketIncluded: 'entrada incluida',
      parkHoursShort: '09h a 16h',
      vehicleFlatNote: 'tarifa del vehículo',
      upTo10xShort: 'hasta en 10x',
      shareTourTitle: 'Compartir paseo',
      consultValuesBtn: 'CONSULTAR TARIFAS',
      bookWhatsappBtn: 'RESERVAR POR WHATSAPP',
      addToCartBtn: 'AGREGAR AL CARRITO',
      bannerBold: 'No cobramos por persona:',
      bannerText:
        ' tarifas correspondientes al vehículo privado (hasta 6 o hasta 10 pasajeros), excepto Macuco Safari (entrada individual).',
      bannerInstallments: '💳 Pago en hasta 10 cuotas'
    },
    fleet: {
      eyebrow: 'VEHÍCULOS PARA 6 Y 10 PASAJEROS · CADASTUR Y COOP-IGU',
      title: 'NUESTRA FLOTA PRIVADA',
      desc: 'Empresa autorizada con registro turístico en Foz do Iguaçu. Haz clic en los puntos numerados sobre las fotos para conocer nuestros vehículos.',
      zoomTitle: 'Ampliar foto',
      missingPhotoHint: 'Verifica si la foto está en',
      photoLabel: 'Foto',
      simulatorLabel: 'Simulador de Grupo (hasta 10p)',
      personSingular: 'persona',
      personPlural: 'personas',
      sliderMid: '6 (Spin · R$ 250)',
      sliderMax: '10 (Van · R$ 300)',
      estimatedSplit: (priceStr) => `Costo estimado por persona (paseo de ${priceStr}):`,
      quoteBtn: (vehicleName, count) =>
        `COTIZAR ${vehicleName.toUpperCase()} PARA ${count} ${count === 1 ? 'PERSONA' : 'PERSONAS'}`
    },
    customService: {
      eyebrow: 'ATENCIÓN PERSONALIZADA · (45) 92000-5513',
      title: '¿PLANIFICAMOS TU PRÓXIMA EXPERIENCIA?',
      desc: 'Cuéntanos las fechas y cuántas personas viajan. Nuestro equipo te ayuda a elegir el paseo ideal, organizar los horarios de frontera y aprovechar cada minuto con pago en hasta 10 cuotas.',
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
      checkCadastur: 'Cadastur / CNPJ: 62.246.417/0001-96',
      location: 'Foz do Iguaçu y Triple Frontera',
      cookiePrefs: 'Preferencias de cookies'
    },
    tourModal: {
      detailsHeading: 'Detalles e Itinerario de la Experiencia:',
      docHeading: 'Documentación Obligatoria (Aduana Argentina)',
      selectVehicleHeading: 'Selecciona el vehículo (no cobramos por persona):',
      carOption: 'Auto (hasta 6 personas)',
      vanOption: 'Van (hasta 10 personas)',
      addToCart: '+ Agregar al Carrito',
      bookWhatsapp: 'Reservar por WhatsApp'
    },
    cart: {
      title: 'Mi Itinerario · 2R Turismo',
      emptyTitle: 'Tu itinerario aún está vacío',
      emptyDesc:
        'Agrega los paseos, entradas o traslados deseados para enviar todo organizado por WhatsApp.',
      removeItemTitle: 'Eliminar artículo',
      travelDateLabel: 'Fecha estimada del viaje',
      travelersCountLabel: 'Cantidad de viajeros',
      travelersPlaceholder: 'Ej: 4 adultos y 1 niño',
      defaultTravelers: '4 personas',
      estimatedTotal: 'Estimación Total',
      installmentsNote: 'Pago en hasta 10 cuotas',
      plusConsult: '+ artículos a consultar',
      sendWhatsappBtn: 'ENVIAR ITINERARIO POR WHATSAPP',
      vehicleLabels: {
        transferConsult: 'Traslado Privado (6 o 10 personas · A consultar)',
        perPerson: 'Entrada por persona',
        vanWithPrice: 'Van Ejecutiva (hasta 10 personas)',
        vanConsult: 'Van Ejecutiva (hasta 10 personas · A consultar)',
        car: 'Auto Privado (hasta 6 personas)'
      }
    },
    reviewsModal: {
      googleBadge: '5,0 en Google',
      title: 'Testimonios de Viajeros'
    },
    whatsapp: {
      headerGreeting:
        '¡Hola equipo de 2R Turismo! Visité el sitio web y me gustaría recibir información sobre paseos en Foz do Iguaçu.',
      planGreeting:
        '¡Hola equipo de 2R Turismo! Me gustaría planificar mi itinerario en Foz do Iguaçu y la Triple Frontera.',
      quoteFleet: (count, vehicleName) =>
        `¡Hola equipo de 2R Turismo! Somos un grupo de *${count} ${
          count === 1 ? 'persona' : 'personas'
        }* y nos gustaría cotizar paseos con el vehículo *${vehicleName}*.`,
      cardBook: (title, vehicleText) =>
        `¡Hola equipo de 2R Turismo! Me gustaría reservar/cotar *${title}*${vehicleText}.`,
      modalBook: (title, chosenLabel) =>
        `¡Hola equipo de 2R Turismo! Quiero reservar/cotar *${title}* en la opción *${chosenLabel}*.`,
      cartMessage: ({ lines, travelDate, travelersCount, totalFormatted, hasConsultItems }) =>
        `¡Hola equipo de *2R Turismo*! Armé un itinerario en el sitio web y me gustaría verificar disponibilidad:\n\n` +
        `${lines.join('\n')}\n\n` +
        `📅 *Fecha estimada:* ${travelDate || 'Por definir'}\n` +
        `👥 *Grupo:* ${travelersCount}\n` +
        `💳 *Forma de pago:* Hasta 10 cuotas / Pix\n` +
        `💰 *Estimación parcial:* ${totalFormatted}${
          hasConsultItems ? ' (+ artículos a consultar)' : ''
        }`
    }
  },
  EN: {
    pageTitle: '2R Turismo · Travel Agency | Foz do Iguaçu & Triple Frontier',
    tagline: 'TRAVEL AGENCY',
    subtitleTitle: 'Triple Frontier',
    subtitleRole: 'INBOUND & PRIVATE TOURS',
    shareBtn: 'SHARE',
    langAria: 'Language',
    langChanged: (code) => `Language changed to ${code}`,
    shareDefaultTitle: '2R Turismo · Foz do Iguaçu & Triple Frontier',
    shareDefaultText: 'Check out private tours in Brazil, Argentina and Paraguay with 2R Turismo!',
    shareCardText: 'Save 2R Turismo’s contact for your private tours in Foz do Iguaçu!',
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
      faq: 'FAQ',
      carrinho: 'Cart'
    },
    hero: {
      alt: 'Iguazu Falls - Foz do Iguaçu',
      eyebrow: 'DISCOVER WITH 2R TURISMO',
      title: 'FOZ DO IGUAÇU',
      subtitle: 'and the Triple Frontier',
      lead: 'Private tours in Brazil, Argentina and Paraguay — we don’t charge per person!',
      installmentsBadge: 'Up to 10x installments',
      ctaTours: 'Explore Tours',
      ctaFleet: '6 & 10-Seat Vehicles'
    },
    catalog: {
      eyebrow: 'NO PER-PERSON CHARGE · FLAT VEHICLE RATE',
      titles: {
        passeios: 'OUR TOURS',
        ingressos: 'TICKETS & EXPERIENCES',
        transfers: 'PRIVATE TRANSFERS',
        gastronomia: 'GASTRONOMIC EXPERIENCES'
      },
      descBeforeCar: 'Choose your group size directly on the card: ',
      descCarBold: 'Car for up to 6 passengers',
      descBetween: ' or ',
      descVanBold: 'Van for up to 10 passengers',
      descAfterVan: ', with up to ',
      descInstallmentsBold: '10x installments',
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
      carPill: 'Car (up to 6p)',
      vanPill: 'Van (up to 10p)',
      vehicleRateLabel: 'VEHICLE RATE',
      consultPrice: 'On request',
      ticketPerPersonLabel: 'TICKET PER PERSON',
      vanUpTo10Label: 'VAN UP TO 10 PASSENGERS',
      carUpTo6Label: 'CAR UP TO 6 PASSENGERS',
      seats6or10: '6 or 10 seats',
      noPerPersonCharge: 'no per-person charge',
      ticketIncluded: 'ticket included',
      parkHoursShort: '9 AM to 4 PM',
      vehicleFlatNote: 'flat vehicle rate',
      upTo10xShort: 'up to 10x',
      shareTourTitle: 'Share tour',
      consultValuesBtn: 'REQUEST QUOTE',
      bookWhatsappBtn: 'BOOK ON WHATSAPP',
      addToCartBtn: 'ADD TO CART',
      bannerBold: 'No per-person charge:',
      bannerText:
        ' flat rates per private vehicle (up to 6 or up to 10 passengers), except Macuco Safari (individual ticket).',
      bannerInstallments: '💳 Up to 10x installments'
    },
    fleet: {
      eyebrow: '6 & 10-PASSENGER VEHICLES · CADASTUR & COOP-IGU',
      title: 'OUR PRIVATE FLEET',
      desc: 'Authorized company with official tourism registration in Foz do Iguaçu. Click the numbered pins on the photos to explore our vehicles.',
      zoomTitle: 'Enlarge photo',
      missingPhotoHint: 'Check if the photo is located at',
      photoLabel: 'Photo',
      simulatorLabel: 'Group Simulator (up to 10p)',
      personSingular: 'person',
      personPlural: 'people',
      sliderMid: '6 (Spin · R$ 250)',
      sliderMax: '10 (Van · R$ 300)',
      estimatedSplit: (priceStr) => `Estimated cost per person (${priceStr} tour):`,
      quoteBtn: (vehicleName, count) =>
        `QUOTE ${vehicleName.toUpperCase()} FOR ${count} ${count === 1 ? 'PERSON' : 'PEOPLE'}`
    },
    customService: {
      eyebrow: 'PERSONALIZED SERVICE · (45) 92000-5513',
      title: 'SHALL WE PLAN YOUR NEXT EXPERIENCE?',
      desc: 'Tell us your travel dates and group size. Our team helps you pick the ideal tour, organize border crossing schedules, and make the most of every minute with up to 10x installments.',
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
      checkCadastur: 'Cadastur / CNPJ: 62.246.417/0001-96',
      location: 'Foz do Iguaçu & Triple Frontier',
      cookiePrefs: 'Cookie preferences'
    },
    tourModal: {
      detailsHeading: 'Experience Details & Itinerary:',
      docHeading: 'Required Documentation (Argentine Customs)',
      selectVehicleHeading: 'Select vehicle (we do not charge per person):',
      carOption: 'Car (up to 6 people)',
      vanOption: 'Van (up to 10 people)',
      addToCart: '+ Add to Cart',
      bookWhatsapp: 'Book on WhatsApp'
    },
    cart: {
      title: 'My Itinerary · 2R Turismo',
      emptyTitle: 'Your itinerary is still empty',
      emptyDesc:
        'Add your desired tours, tickets, or transfers to send everything neatly organized via WhatsApp.',
      removeItemTitle: 'Remove item',
      travelDateLabel: 'Estimated travel date',
      travelersCountLabel: 'Number of travelers',
      travelersPlaceholder: 'E.g., 4 adults and 1 child',
      defaultTravelers: '4 people',
      estimatedTotal: 'Estimated Total',
      installmentsNote: 'Up to 10x installments',
      plusConsult: '+ items on request',
      sendWhatsappBtn: 'SEND ITINERARY ON WHATSAPP',
      vehicleLabels: {
        transferConsult: 'Private Transfer (6 or 10 people · On request)',
        perPerson: 'Ticket per person',
        vanWithPrice: 'Executive Van (up to 10 people)',
        vanConsult: 'Executive Van (up to 10 people · On request)',
        car: 'Private Car (up to 6 people)'
      }
    },
    reviewsModal: {
      googleBadge: '5.0 on Google',
      title: 'Traveler Reviews'
    },
    whatsapp: {
      headerGreeting:
        'Hello 2R Turismo team! I visited your website and would like information about tours in Foz do Iguaçu.',
      planGreeting:
        'Hello 2R Turismo team! I would like to plan my itinerary in Foz do Iguaçu and the Triple Frontier.',
      quoteFleet: (count, vehicleName) =>
        `Hello 2R Turismo team! We are a group of *${count} ${
          count === 1 ? 'person' : 'people'
        }* and would like a quote for tours with the *${vehicleName}*.`,
      cardBook: (title, vehicleText) =>
        `Hello 2R Turismo team! I would like to book/get a quote for *${title}*${vehicleText}.`,
      modalBook: (title, chosenLabel) =>
        `Hello 2R Turismo team! I would like to book/get a quote for *${title}* with option *${chosenLabel}*.`,
      cartMessage: ({ lines, travelDate, travelersCount, totalFormatted, hasConsultItems }) =>
        `Hello *2R Turismo* team! I built an itinerary on your website and would like to check availability:\n\n` +
        `${lines.join('\n')}\n\n` +
        `📅 *Estimated date:* ${travelDate || 'To be decided'}\n` +
        `👥 *Group:* ${travelersCount}\n` +
        `💳 *Payment:* Up to 10x installments / Pix\n` +
        `💰 *Partial estimate:* ${totalFormatted}${
          hasConsultItems ? ' (+ items on request)' : ''
        }`
    }
  }
};

// Componente de Imagem Inteligente com múltiplos fallbacks + ilustração cênica de segurança
function SmartImage({ src, fallbacks = [], alt, className = '' }) {
  const sources = useMemo(() => [src, ...fallbacks].filter(Boolean), [src, fallbacks]);
  const [idx, setIdx] = useState(0);
  const [allFailed, setAllFailed] = useState(false);

  useEffect(() => {
    setIdx(0);
    setAllFailed(false);
  }, [src]);

  if (allFailed) {
    return (
      <div
        className={`${className} bg-gradient-to-br from-[#0F2942] via-[#1B4965] to-[#133C3B] flex items-center justify-center overflow-hidden relative`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 1200 600"
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full opacity-90"
        >
          <defs>
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0C243C" />
              <stop offset="55%" stopColor="#1E5F74" />
              <stop offset="100%" stopColor="#133B3A" />
            </linearGradient>
            <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <rect width="1200" height="600" fill="url(#skyGrad)" />
          <path
            d="M0 240 Q300 200 600 230 T1200 210 L1200 600 L0 600 Z"
            fill="#0F3D3E"
          />
          <path
            d="M120 225 L260 225 L280 470 L100 470 Z M340 215 L520 215 L545 480 L315 480 Z M640 220 L820 220 L840 475 L620 475 Z M900 210 L1060 210 L1080 470 L880 470 Z"
            fill="url(#waterGrad)"
          />
          <ellipse cx="600" cy="495" rx="580" ry="85" fill="#E0F2FE" opacity="0.22" />
        </svg>
      </div>
    );
  }

  return (
    <img
      src={sources[idx]}
      alt={alt}
      className={className}
      onError={() => {
        if (idx + 1 < sources.length) {
          setIdx((prev) => prev + 1);
        } else {
          setAllFailed(true);
        }
      }}
    />
  );
}

// Componente da Logo Circular 2R Turismo
function BrandLogo({ sizeClass = 'w-12 h-12', imgError, onImgError }) {
  if (!imgError) {
    return (
      <div
        className={`${sizeClass} rounded-full overflow-hidden bg-black ring-2 ring-[#D4A23E] shadow-md shrink-0 flex items-center justify-center`}
      >
        <img
          src={BRAND_CONFIG.logoPath}
          alt={BRAND_CONFIG.name}
          onError={onImgError}
          className="w-full h-full object-cover scale-105"
        />
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} rounded-full bg-gradient-to-br from-[#0F172A] via-[#162847] to-black ring-2 ring-[#D4A23E] shadow-md shrink-0 flex flex-col items-center justify-center text-white select-none`}
    >
      <div className="font-display font-extrabold leading-none tracking-tighter text-base sm:text-lg">
        <span className="text-stone-100">2</span>
        <span className="text-[#E5B34B]">R</span>
      </div>
      <span className="text-[6px] font-extrabold tracking-[0.18em] text-[#E5B34B] uppercase mt-0.5">
        TURISMO
      </span>
    </div>
  );
}

const ARGENTINA_DOC_WARNING = {
  PT: 'Documento obrigatório para ingressar na Argentina e no Paraguai: RG físico em bom estado (de preferência com menos de 10 anos) ou passaporte válido. A CNH não vale como documento de entrada. Menores de 18 anos sem um dos pais precisam de autorização para cruzar a fronteira.',
  ES: 'Documento obligatorio para ingresar a Argentina y Paraguay: documento físico en buen estado (RG con menos de 10 años para brasileños) o pasaporte vigente. La licencia de conducir (CNH) no vale como documento de ingreso. Menores de 18 años sin uno de sus padres requieren autorización para cruzar la frontera.',
  EN: 'Mandatory document to enter Argentina and Paraguay: physical national ID card in good condition (preferably issued under 10 years ago) or valid passport. Driver’s licenses (CNH) are not accepted for border entry. Minors under 18 traveling without one or both parents require border authorization.'
};

// ============================================================================
// DADOS COMPLETOS DO CATÁLOGO 2R TURISMO (PT · ES · EN)
// ============================================================================
const CATALOG_ITEMS = [
  // ==========================================================================
  // PASSEIOS PRIVATIVOS (VEÍCULO FECHADO: SPIN ATÉ 6 | VAN ATÉ 10)
  // ==========================================================================
  {
    id: 'cataratas-brasileiras',
    categories: ['passeios', 'transfers'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 500.0,
    priceVan: 750.0,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80'
    ],
    i18n: {
      PT: {
        tag: 'COM GUIA · ATÉ 10X',
        title: 'CATARATAS BRASILEIRA COM GUIA',
        duration: '4h a 5h · Horário a combinar',
        shortDesc:
          'Cataratas do Iguaçu – Lado Brasileiro com acompanhamento de guia e transporte privativo ida e volta. Não cobramos por pessoa!',
        highlights: [
          'Valor fechado do veículo (não cobramos por pessoa): R$ 500,00 (Spin até 6p) | R$ 750,00 (Van até 10p)',
          'Transporte privativo com busca e retorno direto no seu hotel ou Airbnb em Foz do Iguaçu',
          'Acompanhamento conforme o roteiro e suporte na organização de horários',
          'Opção de combinar no mesmo dia com Parque das Aves ou Macuco Safari'
        ],
        notes:
          'Ingressos do parque e refeições não inclusos, salvo quando indicado. Parcelamento em até 10x.'
      },
      ES: {
        tag: 'CON GUÍA · HASTA 10X',
        title: 'CATARATAS BRASILEÑAS CON GUÍA',
        duration: '4h a 5h · Horario a convenir',
        shortDesc:
          'Cataratas del Iguazú – Lado Brasileño con acompañamiento de guía y traslado privado de ida y vuelta. ¡No cobramos por persona!',
        highlights: [
          'Tarifa cerrada del vehículo (no cobramos por persona): R$ 500,00 (Spin hasta 6p) | R$ 750,00 (Van hasta 10p)',
          'Transporte privado con recogida y regreso directo en tu hotel o Airbnb en Foz do Iguaçu',
          'Acompañamiento según el itinerario y asistencia en la organización de horarios',
          'Opción de combinar el mismo día con Parque de las Aves o Macuco Safari'
        ],
        notes:
          'Entradas al parque y comidas no incluidas, salvo indicación. Pago en hasta 10 cuotas.'
      },
      EN: {
        tag: 'WITH GUIDE · UP TO 10X',
        title: 'BRAZILIAN FALLS WITH GUIDE',
        duration: '4h to 5h · Flexible schedule',
        shortDesc:
          'Iguazu Falls – Brazilian Side with guide accompaniment and round-trip private transport. No per-person charge!',
        highlights: [
          'Flat vehicle rate (no per-person charge): R$ 500.00 (Spin up to 6p) | R$ 750.00 (Van up to 10p)',
          'Private door-to-door pickup and drop-off at your hotel or Airbnb in Foz do Iguaçu',
          'Accompaniment per itinerary and schedule coordination support',
          'Option to combine on the same day with Bird Park or Macuco Safari'
        ],
        notes:
          'Park admission tickets and meals not included unless stated. Up to 10x installments.'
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
        tag: 'PRIVATIVO · ATÉ 10X',
        title: 'CATARATAS ARGENTINAS — CIRCUITOS SUPERIOR E INFERIOR',
        duration: '6h a 7h · Horário a combinar',
        shortDesc:
          'Cataratas do Iguaçu – Lado Argentino pelos Circuitos Superior, Inferior e Garganta do Diabo. Valor fechado por veículo.',
        highlights: [
          'Valor fechado do veículo: R$ 600,00 (Spin até 6p) | R$ 800,00 (Van até 10p) — não cobramos por pessoa',
          'Auxílio completo nos trâmites de aduana Brasil / Argentina',
          'Veículo privativo climatizado aguardando seu grupo durante todo o passeio',
          'Ingresso do parque argentino (a partir de AR$ 60.000 ≈ R$ 193,00) adquirido à parte'
        ],
        notes: 'Ingressos e refeições não inclusos. Parcelamento em até 10x.'
      },
      ES: {
        tag: 'PRIVADO · HASTA 10X',
        title: 'CATARATAS ARGENTINAS — CIRCUITOS SUPERIOR E INFERIOR',
        duration: '6h a 7h · Horario a convenir',
        shortDesc:
          'Cataratas del Iguazú – Lado Argentino por los Circuitos Superior, Inferior y Garganta del Diablo. Tarifa cerrada por vehículo.',
        highlights: [
          'Tarifa cerrada del vehículo: R$ 600,00 (Spin hasta 6p) | R$ 800,00 (Van hasta 10p) — no cobramos por persona',
          'Asistencia completa en los trámites de aduana Brasil / Argentina',
          'Vehículo privado con aire acondicionado esperando a tu grupo durante todo el paseo',
          'Entrada al parque argentino (desde AR$ 60.000 ≈ R$ 193,00) se abona aparte'
        ],
        notes: 'Entradas y comidas no incluidas. Pago en hasta 10 cuotas.'
      },
      EN: {
        tag: 'PRIVATE · UP TO 10X',
        title: 'ARGENTINE FALLS — UPPER & LOWER CIRCUITS',
        duration: '6h to 7h · Flexible schedule',
        shortDesc:
          'Iguazu Falls – Argentine Side covering the Upper, Lower, and Devil’s Throat trails. Flat rate per vehicle.',
        highlights: [
          'Flat vehicle rate: R$ 600.00 (Spin up to 6p) | R$ 800.00 (Van up to 10p) — no per-person charge',
          'Full assistance with Brazil / Argentina border customs procedures',
          'Private air-conditioned vehicle waiting for your group throughout the tour',
          'Argentine park admission (from AR$ 60,000 ≈ R$ 193.00) paid separately'
        ],
        notes: 'Park tickets and meals not included. Up to 10x installments.'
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
        title: 'CATARATAS ARGENTINA, JANTAR E COMÉRCIO',
        duration: 'Aprox. 8 horas (hora adicional R$ 80,00)',
        shortDesc:
          'Transporte privativo para Cataratas Argentinas + Jantar em Puerto Iguazú + Comércio (feirinha, vinhoteca ou mercado). Não cobramos por pessoa.',
        highlights: [
          'Valor fechado do veículo: R$ 700,00 (Spin até 6p) | R$ 1.000,00 (Van até 10p)',
          'Transporte privativo completo: Cataratas Argentinas + Jantar em Puerto Iguazú + Comércio',
          'Parada na tradicional Feirinha de Puerto Iguazú, vinhoteca ou mercado local',
          'Duração aproximada de 8 horas (após 8h, taxa de R$ 80,00 por hora adicional)'
        ],
        notes:
          'Ingressos do parque (a partir de AR$ 60.000) e refeições não inclusos. Parcelamento em até 10x.'
      },
      ES: {
        tag: 'COMBO 8H · HASTA 10X',
        title: 'CATARATAS ARGENTINA, CENA Y COMERCIO',
        duration: 'Aprox. 8 horas (hora adicional R$ 80,00)',
        shortDesc:
          'Transporte privado a Cataratas Argentinas + Cena en Puerto Iguazú + Comercio (feria local, vinoteca o mercado). No cobramos por persona.',
        highlights: [
          'Tarifa cerrada del vehículo: R$ 700,00 (Spin hasta 6p) | R$ 1.000,00 (Van hasta 10p)',
          'Transporte privado completo: Cataratas Argentinas + Cena en Puerto Iguazú + Comercio',
          'Parada en la tradicional Feria de Puerto Iguazú, vinoteca o mercado local',
          'Duración aproximada de 8 horas (pasadas las 8h, tarifa de R$ 80,00 por hora adicional)'
        ],
        notes:
          'Entradas al parque (desde AR$ 60.000) y comidas no incluidas. Pago en hasta 10 cuotas.'
      },
      EN: {
        tag: '8H COMBO · UP TO 10X',
        title: 'ARGENTINE FALLS, DINNER & SHOPPING',
        duration: 'Approx. 8 hours (extra hour R$ 80.00)',
        shortDesc:
          'Private transport to Argentine Falls + Dinner in Puerto Iguazú + Shopping (street market, wine shop, or local market). No per-person charge.',
        highlights: [
          'Flat vehicle rate: R$ 700.00 (Spin up to 6p) | R$ 1,000.00 (Van up to 10p)',
          'Complete private transfer: Argentine Falls + Dinner in Puerto Iguazú + Shopping',
          'Stop at the traditional Puerto Iguazú Market (Feirinha), wine shop, or local grocery',
          'Approx. 8 hours duration (after 8h, R$ 80.00 per additional hour)'
        ],
        notes:
          'Park admission (from AR$ 60,000) and meals not included. Up to 10x installments.'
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
          'Valor fechado do veículo: R$ 399,99 (Spin até 6p) | R$ 650,00 (Van até 10p) — não cobramos por pessoa',
          'Saídas a partir das 14:30 com 5 horas e meia de duração (taxa de R$ 80,00 por hora adicional)',
          'Visite o Duty Free Shop Puerto Iguazú, Feirinha e os melhores restaurantes argentinos',
          'Paradas combinadas antecipadamente com o motorista para criar um roteiro sob medida'
        ],
        notes:
          'Parcelamento em até 10x. Refeições e compras não inclusas.'
      },
      ES: {
        tag: 'NOCTURNO · HASTA 10X',
        title: 'BY NIGHT EN ARGENTINA',
        duration: 'Salidas desde las 14:30 · 5h30 de paseo',
        shortDesc:
          '¡Duty Free Argentina + Feria de Puerto Iguazú + gastronomía argentina! Traslado cómodo de ida y vuelta con paradas acordadas.',
        highlights: [
          'Tarifa cerrada del vehículo: R$ 399,99 (Spin hasta 6p) | R$ 650,00 (Van hasta 10p) — no cobramos por persona',
          'Salidas a partir de las 14:30 con 5 horas y media de duración (tarifa de R$ 80,00 por hora adicional)',
          'Visita el Duty Free Shop Puerto Iguazú, la Feria y los mejores restaurantes argentinos',
          'Paradas acordadas previamente con el conductor para armar un itinerario a tu medida'
        ],
        notes:
          'Pago en hasta 10 cuotas. Comidas y compras no incluidas.'
      },
      EN: {
        tag: 'EVENING · UP TO 10X',
        title: 'ARGENTINA BY NIGHT',
        duration: 'Departures from 2:30 PM · 5h30 tour',
        shortDesc:
          'Argentina Duty Free + Puerto Iguazú Market + Argentine dining! Comfortable round-trip transport with tailored stops.',
        highlights: [
          'Flat vehicle rate: R$ 399.99 (Spin up to 6p) | R$ 650.00 (Van up to 10p) — no per-person charge',
          'Departures from 2:30 PM lasting 5.5 hours (R$ 80.00 fee per additional hour)',
          'Visit Duty Free Shop Puerto Iguazú, the local street market, and top Argentine restaurants',
          'Stops arranged in advance with your driver for a custom evening itinerary'
        ],
        notes:
          'Up to 10x installments. Meals and shopping expenses not included.'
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
          'Valor fechado do veículo: R$ 400,00 (Spin até 6p) | R$ 600,00 (Van até 10p)',
          'Saída do hotel às 07:00 com 5 horas de compras a partir da chegada no Paraguai (após 5h, R$ 80,00/hora adicional)',
          '1ª Parada (parte de cima): acesso direto à Inter Shop, Cellshop, Nissei, Atacado Games, Monalisa e outras',
          '2ª Parada (Shopping Paris): Shopping China, Matrix Importados, Casa Americana, Macedônia, iPlace e outras'
        ],
        notes:
          'Obrigatório RG físico em bom estado (< 10 anos) ou passaporte válido (CNH não vale). Parcelamento em até 10x.'
      },
      ES: {
        tag: 'COMPRAS · HASTA 10X',
        title: 'CITY TOUR PARAGUAY (COMPRAS)',
        duration: 'Salida 07:00 · 5h de compras en Paraguay',
        shortDesc:
          '¡Tour de compras en Ciudad del Este con seguridad y comodidad! Vehículo a disposición para guardar compras y moverse entre shoppings.',
        highlights: [
          'Tarifa cerrada del vehículo: R$ 400,00 (Spin hasta 6p) | R$ 600,00 (Van hasta 10p)',
          'Salida del hotel a las 07:00 con 5 horas de compras desde la llegada a Paraguay (pasadas las 5h, R$ 80,00/hora adicional)',
          '1ª Parada (zona alta): acceso directo a Inter Shop, Cellshop, Nissei, Atacado Games, Monalisa y más',
          '2ª Parada (Shopping Paris): Shopping China, Matrix Importados, Casa Americana, Macedônia, iPlace y más'
        ],
        notes:
          'Obligatorio documento físico vigente o Pasaporte válido (licencia de conducir no sirve). Pago en hasta 10 cuotas.'
      },
      EN: {
        tag: 'SHOPPING · UP TO 10X',
        title: 'PARAGUAY SHOPPING CITY TOUR',
        duration: '7:00 AM departure · 5h shopping in Paraguay',
        shortDesc:
          'Shopping tour in Ciudad del Este with safety and convenience! Vehicle at your disposal to safely store purchases and transfer between malls.',
        highlights: [
          'Flat vehicle rate: R$ 400.00 (Spin up to 6p) | R$ 600.00 (Van up to 10p)',
          'Hotel pickup at 7:00 AM with 5 hours of shopping upon arrival in Paraguay (after 5h, R$ 80.00/extra hour)',
          '1st Stop (upper area): direct access to Inter Shop, Cellshop, Nissei, Atacado Games, Monalisa, and more',
          '2nd Stop (Shopping Paris): Shopping China, Matrix Importados, Casa Americana, Macedônia, iPlace, and more'
        ],
        notes:
          'Physical valid Passport or Mercosur ID required (driver’s license not accepted). Up to 10x installments.'
      }
    }
  },
  {
    id: 'roteiro-city-tour-cultura-fe',
    categories: ['passeios'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 400.0,
    priceVan: 550.0,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1000&q=80'
    ],
    i18n: {
      PT: {
        tag: 'ROTEIRO COMPLETO · ATÉ 10X',
        title: 'ROTEIRO CITY TOUR: CULTURA E FÉ',
        duration: '06 a 07 horas · Início às 08:30',
        shortDesc:
          'Roteiro completo de 06 a 07 horas passando pelo Templo Budista, Mesquita Árabe, Catedral de Guadalupe, Itaipu Panorâmica e Rua Pedro Basso.',
        highlights: [
          'Valor fechado do veículo: R$ 400,00 (Spin até 6p) | R$ 550,00 (Van até 10p)',
          '08:30 – Templo Budista Chen Tien · 10:00 – Mesquita Árabe Omar Ibn Al-Khattab',
          '11:30 – Almoço na região central · 13:30 – Catedral Nossa Senhora de Guadalupe',
          '15:00 – Itaipu Binacional (Panorâmico) · 17:00 – Rua Pedro Basso ("a rua mais bonita da cidade")'
        ],
        notes:
          'Ingressos (Mesquita a partir de R$ 40,00; Itaipu a partir de R$ 66,00) e almoço não inclusos. Parcelamento em até 10x.'
      },
      ES: {
        tag: 'ITINERARIO COMPLETO · HASTA 10X',
        title: 'CITY TOUR: CULTURA Y FE',
        duration: '06 a 07 horas · Inicio a las 08:30',
        shortDesc:
          'Itinerario completo de 6 a 7 horas pasando por el Templo Budista, Mezquita Árabe, Catedral de Guadalupe, Itaipú Panorámica y Calle Pedro Basso.',
        highlights: [
          'Tarifa cerrada del vehículo: R$ 400,00 (Spin hasta 6p) | R$ 550,00 (Van hasta 10p)',
          '08:30 – Templo Budista Chen Tien · 10:00 – Mezquita Árabe Omar Ibn Al-Khattab',
          '11:30 – Almuerzo en la zona céntrica · 13:30 – Catedral Nuestra Señora de Guadalupe',
          '15:00 – Itaipú Binacional (Panorámico) · 17:00 – Calle Pedro Basso ("la calle más bonita de la ciudad")'
        ],
        notes:
          'Entradas (Mezquita desde R$ 40,00; Itaipú desde R$ 66,00) y almuerzo no incluidos. Pago en hasta 10 cuotas.'
      },
      EN: {
        tag: 'FULL ITINERARY · UP TO 10X',
        title: 'CULTURE & FAITH CITY TOUR',
        duration: '6 to 7 hours · Starts at 8:30 AM',
        shortDesc:
          'Full 6-to-7-hour itinerary visiting the Buddhist Temple, Arab Mosque, Guadalupe Cathedral, Itaipu Panoramic View, and Pedro Basso Street.',
        highlights: [
          'Flat vehicle rate: R$ 400.00 (Spin up to 6p) | R$ 550.00 (Van up to 10p)',
          '08:30 AM – Chen Tien Buddhist Temple · 10:00 AM – Omar Ibn Al-Khattab Arab Mosque',
          '11:30 AM – Lunch in central area · 01:30 PM – Our Lady of Guadalupe Cathedral',
          '03:00 PM – Itaipu Binational Dam (Panoramic) · 05:00 PM – Pedro Basso Street ("prettiest street in town")'
        ],
        notes:
          'Admission tickets (Mosque from R$ 40.00; Itaipu from R$ 66.00) and lunch not included. Up to 10x installments.'
      }
    }
  },
  {
    id: 'city-tour-foz-iguacu',
    categories: ['passeios'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 349.99,
    priceVan: 500.0,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'PRIVATIVO · ATÉ 10X',
        title: 'CITY TOUR FOZ DO IGUAÇU',
        duration: '4h a 5h · Horário a combinar',
        shortDesc:
          'Conheça as belezas da região trinacional com a 2R Turismo em um roteiro privativo pelos principais pontos turísticos de Foz.',
        highlights: [
          'Valor fechado do veículo: R$ 349,99 (Spin até 6p) | R$ 500,00 (Van até 10p) — não cobramos por pessoa',
          'Roteiro privativo adaptado ao ritmo da sua família ou grupo',
          'Busca e retorno no hotel ou Airbnb em Foz do Iguaçu',
          'Veículo climatizado credenciado COOP-IGU & Cadastur'
        ],
        notes:
          'Ingressos nos atrativos e refeições pagos à parte. Parcelamento em até 10x.'
      },
      ES: {
        tag: 'PRIVADO · HASTA 10X',
        title: 'CITY TOUR FOZ DO IGUAÇU',
        duration: '4h a 5h · Horario a convenir',
        shortDesc:
          'Conoce las bellezas de la región trinacional con 2R Turismo en un recorrido privado por los principales puntos turísticos de Foz.',
        highlights: [
          'Tarifa cerrada del vehículo: R$ 349,99 (Spin hasta 6p) | R$ 500,00 (Van hasta 10p) — no cobramos por persona',
          'Itinerario privado adaptado al ritmo de tu familia o grupo',
          'Recogida y regreso en hotel o Airbnb en Foz do Iguaçu',
          'Vehículo con aire acondicionado acreditado COOP-IGU y Cadastur'
        ],
        notes:
          'Entradas a atracciones y comidas se abonan aparte. Pago en hasta 10 cuotas.'
      },
      EN: {
        tag: 'PRIVATE · UP TO 10X',
        title: 'FOZ DO IGUAÇU CITY TOUR',
        duration: '4h to 5h · Flexible schedule',
        shortDesc:
          'Discover the highlights of the tri-border region with 2R Turismo on a private tour of Foz do Iguaçu’s main landmarks.',
        highlights: [
          'Flat vehicle rate: R$ 349.99 (Spin up to 6p) | R$ 500.00 (Van up to 10p) — no per-person charge',
          'Private itinerary tailored to your family or group’s pace',
          'Pickup and drop-off at your hotel or Airbnb in Foz do Iguaçu',
          'Air-conditioned vehicle licensed by COOP-IGU & Cadastur'
        ],
        notes:
          'Attraction tickets and meals paid separately. Up to 10x installments.'
      }
    }
  },
  {
    id: 'parque-das-aves',
    categories: ['passeios', 'transfers'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 250.0,
    priceVan: 300.0,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'PRIVATIVO · ATÉ 10X',
        title: 'PARQUE DAS AVES',
        duration: '2h a 3h · Horário a combinar',
        shortDesc:
          'Visite um dos maiores viveiros de aves da América Latina com transporte privativo ida e volta + tempo livre. Não cobramos por pessoa.',
        highlights: [
          'Valor fechado do veículo: R$ 250,00 (Spin até 6p) | R$ 300,00 (Van até 10p)',
          'Transporte privativo ida e volta + tempo livre para explorar o parque',
          'Contato direto com aves exóticas e viveiros de imersão da Mata Atlântica',
          'Ingresso do Parque das Aves (a partir de R$ 120,00 por pessoa) adquirido à parte'
        ],
        notes: 'Ingressos do parque não inclusos. Parcelamento em até 10x.'
      },
      ES: {
        tag: 'PRIVADO · HASTA 10X',
        title: 'PARQUE DE LAS AVES',
        duration: '2h a 3h · Horario a convenir',
        shortDesc:
          'Visita uno de los mayores aviarios de América Latina con traslado privado de ida y vuelta + tiempo libre. No cobramos por persona.',
        highlights: [
          'Tarifa cerrada del vehículo: R$ 250,00 (Spin hasta 6p) | R$ 300,00 (Van hasta 10p)',
          'Transporte privado de ida y vuelta + tiempo libre para recorrer el parque',
          'Contacto directo con aves exóticas y aviarios de inmersión de la Mata Atlántica',
          'Entrada al Parque de las Aves (desde R$ 120,00 por persona) se abona aparte'
        ],
        notes: 'Entradas al parque no incluidas. Pago en hasta 10 cuotas.'
      },
      EN: {
        tag: 'PRIVATE · UP TO 10X',
        title: 'BIRD PARK (PARQUE DAS AVES)',
        duration: '2h to 3h · Flexible schedule',
        shortDesc:
          'Visit one of Latin America’s largest bird parks with round-trip private transport + free time. No per-person charge.',
        highlights: [
          'Flat vehicle rate: R$ 250.00 (Spin up to 6p) | R$ 300.00 (Van up to 10p)',
          'Round-trip private transport + free time to explore the park at your pace',
          'Up-close encounters with exotic birds and Atlantic Rainforest walk-in aviaries',
          'Park admission (from R$ 120.00 per person) purchased separately'
        ],
        notes: 'Park admission tickets not included. Up to 10x installments.'
      }
    }
  },
  {
    id: 'dreams-park-show',
    categories: ['passeios', 'transfers'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 250.0,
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
        title: 'DREAMS PARK SHOW',
        duration: 'Horário a combinar',
        shortDesc:
          'Transporte privativo para o Complexo Dreams: Museu de Cera, Maravilhas do Mundo, Vale dos Dinossauros e mais! Não cobramos por pessoa.',
        highlights: [
          'Valor fechado do veículo: R$ 250,00 (Spin até 6p) | R$ 300,00 (Van até 10p) — não cobramos por pessoa',
          'Complexo de atrações imperdíveis: Museu de Cera, Maravilhas do Mundo, Vale dos Dinossauros e mais',
          'Horário a combinar com total flexibilidade para sua família',
          'Ingressos do Dreams Park Show (a partir de R$ 99,99 por pessoa) adquiridos à parte'
        ],
        notes: 'Ingressos das atrações do Complexo Dreams não inclusos. Parcelamento em até 10x.'
      },
      ES: {
        tag: 'PRIVADO · HASTA 10X',
        title: 'DREAMS PARK SHOW',
        duration: 'Horario a convenir',
        shortDesc:
          'Transporte privado al Complejo Dreams: Museo de Cera, Maravillas del Mundo, Valle de los Dinosaurios y más. No cobramos por persona.',
        highlights: [
          'Tarifa cerrada del vehículo: R$ 250,00 (Spin hasta 6p) | R$ 300,00 (Van hasta 10p) — no cobramos por persona',
          'Complejo de atracciones imperdibles: Museo de Cera, Maravillas del Mundo, Valle de los Dinosaurios y más',
          'Horario a convenir con total flexibilidad para tu familia',
          'Entradas a Dreams Park Show (desde R$ 99,99 por persona) se abonan aparte'
        ],
        notes: 'Entradas a las atracciones del Complejo Dreams no incluidas. Pago en hasta 10 cuotas.'
      },
      EN: {
        tag: 'PRIVATE · UP TO 10X',
        title: 'DREAMS PARK SHOW',
        duration: 'Flexible schedule',
        shortDesc:
          'Private transport to the Dreams Complex: Wax Museum, Wonders of the World, Dinosaur Valley, and more! No per-person charge.',
        highlights: [
          'Flat vehicle rate: R$ 250.00 (Spin up to 6p) | R$ 300.00 (Van up to 10p) — no per-person charge',
          'Must-see attraction complex: Wax Museum, Wonders of the World, Dinosaur Valley, and more',
          'Flexible schedule tailored to your family',
          'Dreams Park Show tickets (from R$ 99.99 per person) purchased separately'
        ],
        notes: 'Dreams Complex attraction tickets not included. Up to 10x installments.'
      }
    }
  },
  {
    id: 'movie-cars-entertainment',
    categories: ['passeios', 'transfers'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 250.0,
    priceVan: 300.0,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'PRIVATIVO · ATÉ 10X',
        title: 'MOVIE CARS ENTERTAINMENT',
        duration: 'Horário a combinar',
        shortDesc:
          'Museu temático com carros de filmes e séries famosas! Transporte ida e volta + tempo livre para fotos e passeio. Não cobramos por pessoa.',
        highlights: [
          'Valor fechado do veículo: R$ 250,00 (Spin até 6p) | R$ 300,00 (Van até 10p) — não cobramos por pessoa',
          'Transporte privativo até o Movie Cars Foz do Iguaçu + tempo livre para fotos e passeio',
          'Diversão garantida para todas as idades em cenários cinematográficos',
          'Horário a combinar'
        ],
        notes: 'Ingressos do parque temático não inclusos. Parcelamento em até 10x.'
      },
      ES: {
        tag: 'PRIVADO · HASTA 10X',
        title: 'MOVIE CARS ENTERTAINMENT',
        duration: 'Horario a convenir',
        shortDesc:
          '¡Museo temático con autos de películas y series famosas! Traslado ida y vuelta + tiempo libre para fotos y recorrido. No cobramos por persona.',
        highlights: [
          'Tarifa cerrada del vehículo: R$ 250,00 (Spin hasta 6p) | R$ 300,00 (Van hasta 10p) — no cobramos por persona',
          'Transporte privado hasta Movie Cars Foz do Iguaçu + tiempo libre para fotos y paseo',
          'Diversión garantizada para todas las edades en escenarios cinematográficos',
          'Horario a convenir'
        ],
        notes: 'Entradas al parque temático no incluidas. Pago en hasta 10 cuotas.'
      },
      EN: {
        tag: 'PRIVATE · UP TO 10X',
        title: 'MOVIE CARS ENTERTAINMENT',
        duration: 'Flexible schedule',
        shortDesc:
          'Themed museum featuring iconic cars from movies and TV shows! Round-trip transport + free time for photos and touring. No per-person charge.',
        highlights: [
          'Flat vehicle rate: R$ 250.00 (Spin up to 6p) | R$ 300.00 (Van up to 10p) — no per-person charge',
          'Private transport to Movie Cars Foz do Iguaçu + free time for photos and touring',
          'Guaranteed fun for all ages across cinematic movie sets',
          'Flexible schedule'
        ],
        notes: 'Theme park admission tickets not included. Up to 10x installments.'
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
          'Valor fechado do veículo: R$ 250,00 (Spin até 6p) | R$ 380,00 (Van até 10p) — não cobramos por pessoa',
          'Transporte ida e volta até a Usina Hidrelétrica de Itaipu com conforto e segurança',
          'Ingresso Itaipu Binacional (a partir de R$ 66,00 por pessoa) adquirido à parte',
          'Horário a combinar'
        ],
        notes: 'Ingressos da Itaipu Binacional não inclusos. Parcelamento em até 10x.'
      },
      ES: {
        tag: 'PRIVADO · HASTA 10X',
        title: 'ITAIPÚ BINACIONAL (PANORÁMICO)',
        duration: 'Horario a convenir',
        shortDesc:
          '¡Conoce una de las centrales hidroeléctricas más grandes del mundo! Tour panorámico con vistas increíbles de la represa y el lago. No cobramos por persona.',
        highlights: [
          'Tarifa cerrada del vehículo: R$ 250,00 (Spin hasta 6p) | R$ 380,00 (Van hasta 10p) — no cobramos por persona',
          'Transporte ida y vuelta hasta la Represa Hidroeléctrica de Itaipú con comodidad y seguridad',
          'Entrada a Itaipú Binacional (desde R$ 66,00 por persona) se abona aparte',
          'Horario a convenir'
        ],
        notes: 'Entradas a Itaipú Binacional no incluidas. Pago en hasta 10 cuotas.'
      },
      EN: {
        tag: 'PRIVATE · UP TO 10X',
        title: 'ITAIPU BINATIONAL DAM (PANORAMIC)',
        duration: 'Flexible schedule',
        shortDesc:
          'Visit one of the world’s largest hydroelectric dams! Panoramic tour with breathtaking views of the dam and reservoir. No per-person charge.',
        highlights: [
          'Flat vehicle rate: R$ 250.00 (Spin up to 6p) | R$ 380.00 (Van up to 10p) — no per-person charge',
          'Round-trip transport to the Itaipu Hydroelectric Power Plant in comfort and safety',
          'Itaipu Binational ticket (from R$ 66.00 per person) purchased separately',
          'Flexible schedule'
        ],
        notes: 'Itaipu Binational admission tickets not included. Up to 10x installments.'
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
        title: 'MARCO DAS TRÊS FRONTEIRAS — PÔR DO SOL E SHOW',
        duration: 'Aprox. 03 horas de passeio',
        shortDesc:
          'Show cultural, pôr do sol e vista do encontro de Brasil, Paraguai e Argentina! Transporte com horário flexível para o passeio noturno.',
        highlights: [
          'Valor fechado do veículo: R$ 250,00 (Spin até 6p) | R$ 380,00 (Van até 10p)',
          'Transporte com horário flexível para curtir o pôr do sol e os shows culturais à noite',
          'Duração aproximada de 03 horas de passeio',
          'Ingresso Marco das Três Fronteiras (a partir de R$ 73,50 por pessoa) adquirido à parte'
        ],
        notes: 'Ingresso de entrada no Marco das Três Fronteiras não incluso. Parcelamento em até 10x.'
      },
      ES: {
        tag: 'ATARDECER Y SHOW',
        title: 'HITO TRES FRONTERAS — ATARDECER Y SHOW',
        duration: 'Aprox. 03 horas de paseo',
        shortDesc:
          '¡Show cultural, atardecer y vista del encuentro de Brasil, Paraguay y Argentina! Transporte con horario flexible para el paseo nocturno.',
        highlights: [
          'Tarifa cerrada del vehículo: R$ 250,00 (Spin hasta 6p) | R$ 380,00 (Van hasta 10p)',
          'Transporte con horario flexible para disfrutar del atardecer y los shows culturales por la noche',
          'Duración aproximada de 3 horas de paseo',
          'Entrada al Hito Tres Fronteras (desde R$ 73,50 por persona) se abona aparte'
        ],
        notes: 'Entrada al Hito Tres Fronteras no incluida. Pago en hasta 10 cuotas.'
      },
      EN: {
        tag: 'SUNSET & SHOW',
        title: 'THREE BORDERS LANDMARK — SUNSET & SHOW',
        duration: 'Approx. 3-hour tour',
        shortDesc:
          'Cultural show, sunset, and views where Brazil, Paraguay, and Argentina meet! Flexible-schedule transport for the evening experience.',
        highlights: [
          'Flat vehicle rate: R$ 250.00 (Spin up to 6p) | R$ 380.00 (Van up to 10p)',
          'Flexible-schedule transport to enjoy the sunset and evening cultural performances',
          'Approx. 3 hours tour duration',
          'Three Borders Landmark ticket (from R$ 73.50 per person) purchased separately'
        ],
        notes: 'Three Borders Landmark admission ticket not included. Up to 10x installments.'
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
          'Valor do carro fechado (não cobramos por pessoa) — veículos Spin (até 6p) e Van (até 10p)',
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
          'Tarifa cerrada del vehículo (no cobramos por persona) — vehículos Spin (hasta 6p) y Van (hasta 10p)',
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
          'Flat vehicle rate (no per-person charge) — Spin (up to 6p) and Van (up to 10p) vehicles',
          'Personalized greeting at airport arrivals and direct transfer to your hotel (or vice versa)',
          'Ideal for families, couples, and groups traveling with luggage',
          'Request a quote based on airport (Foz IGU or Puerto Iguazú IGR) and hotel location'
        ],
        notes: 'Message us on WhatsApp with your flight details, hotel, and group size for a quote.'
      }
    }
  },

  // ==========================================================================
  // INGRESSOS & EXPERIÊNCIAS (POR PESSOA — A PARTIR DE)
  // ==========================================================================
  // --- BRASIL ---
  {
    id: 'ingresso-cataratas-do-iguacu',
    categories: ['ingressos'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 134.0,
    priceVan: null,
    perPerson: true,
    startingFrom: true,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'INGRESSO · BRASIL',
        title: 'INGRESSO: CATARATAS DO IGUAÇU',
        duration: 'Parque Nacional do Iguaçu',
        shortDesc:
          'Ingresso individual para o Parque Nacional do Iguaçu (Lado Brasileiro). Garanta sua entrada antecipada com suporte da 2R Turismo.',
        highlights: [
          'Valor a partir de R$ 134,00 por pessoa',
          'Acesso às trilhas e passarelas panorâmicas das Cataratas do Iguaçu',
          'Suporte da equipe 2R Turismo para agendamento de horário de entrada',
          'Combine com nosso transporte privativo (Spin até 6p ou Van até 10p)'
        ],
        notes: 'Ingresso individual por pessoa ("a partir de"). Transporte contratado separadamente.'
      },
      ES: {
        tag: 'ENTRADA · BRASIL',
        title: 'ENTRADA: CATARATAS DEL IGUAZÚ',
        duration: 'Parque Nacional do Iguaçu',
        shortDesc:
          'Entrada individual al Parque Nacional do Iguaçu (Lado Brasileño). Asegura tu ingreso anticipado con asistencia de 2R Turismo.',
        highlights: [
          'Tarifa desde R$ 134,00 por persona',
          'Acceso a los senderos y pasarelas panorámicas de las Cataratas del Iguazú',
          'Asistencia del equipo 2R Turismo para reservar horario de ingreso',
          'Combínalo con nuestro traslado privado (Spin hasta 6p o Van hasta 10p)'
        ],
        notes: 'Entrada individual por persona ("desde"). Transporte contratado por separado.'
      },
      EN: {
        tag: 'TICKET · BRAZIL',
        title: 'TICKET: IGUAZU FALLS (BRAZIL)',
        duration: 'Iguaçu National Park',
        shortDesc:
          'Individual admission ticket to Iguaçu National Park (Brazilian Side). Book in advance with 2R Turismo support.',
        highlights: [
          'Starting from R$ 134.00 per person',
          'Access to Iguazu Falls scenic trails and panoramic walkways',
          '2R Turismo team support for entry time-slot booking',
          'Pair with our private transport (Spin up to 6p or Van up to 10p)'
        ],
        notes: 'Individual ticket per person ("starting from"). Transport booked separately.'
      }
    }
  },
  {
    id: 'ingresso-helisul-helicoptero',
    categories: ['ingressos'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 735.0,
    priceVan: null,
    perPerson: true,
    startingFrom: true,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=1000&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80'
    ],
    i18n: {
      PT: {
        tag: 'INGRESSO · BRASIL',
        title: 'HELISUL — VOO PANORÂMICO DE HELICÓPTERO',
        duration: 'Sobrevoo nas Cataratas do Iguaçu',
        shortDesc:
          'Sobrevoe as Cataratas do Iguaçu de helicóptero com a Helisul e tenha uma vista aérea inesquecível de uma das 7 Maravilhas da Natureza.',
        highlights: [
          'Valor a partir de R$ 735,00 por pessoa',
          'Vista aérea panorâmica das quedas d’água e do Parque Nacional do Iguaçu',
          'Operação oficial Helisul Táxi Aéreo ao lado do Parque das Aves',
          'Parcelamento em até 10x com a 2R Turismo'
        ],
        notes: 'Valor por pessoa ("a partir de"), sujeito às condições climáticas.'
      },
      ES: {
        tag: 'ENTRADA · BRASIL',
        title: 'HELISUL — VUELO PANORÁMICO EN HELICÓPTERO',
        duration: 'Sobrevuelo en las Cataratas del Iguazú',
        shortDesc:
          'Sobrevuela las Cataratas del Iguazú en helicóptero con Helisul y disfruta de una vista aérea inolvidable de una de las 7 Maravillas Naturales.',
        highlights: [
          'Tarifa desde R$ 735,00 por persona',
          'Vista aérea panorámica de los saltos y del Parque Nacional do Iguaçu',
          'Operación oficial Helisul junto al Parque de las Aves',
          'Pago en hasta 10 cuotas con 2R Turismo'
        ],
        notes: 'Tarifa por persona ("desde"), sujeta a condiciones climáticas.'
      },
      EN: {
        tag: 'TICKET · BRAZIL',
        title: 'HELISUL — PANORAMIC HELICOPTER FLIGHT',
        duration: 'Aerial flight over Iguazu Falls',
        shortDesc:
          'Fly over Iguazu Falls by helicopter with Helisul for an unforgettable aerial view of one of the 7 Natural Wonders of the World.',
        highlights: [
          'Starting from R$ 735.00 per person',
          'Panoramic aerial view of the waterfalls and Iguaçu National Park',
          'Official Helisul operation located right next to the Bird Park',
          'Up to 10x installments with 2R Turismo'
        ],
        notes: 'Per-person rate ("starting from"), subject to weather conditions.'
      }
    }
  },
  {
    id: 'ingresso-aquafoz',
    categories: ['ingressos'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 150.0,
    priceVan: null,
    perPerson: true,
    startingFrom: true,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'INGRESSO · BRASIL',
        title: 'AQUAFOZ',
        duration: 'Foz do Iguaçu · Brasil',
        shortDesc:
          'Explore os ecossistemas aquáticos dos rios Paraná e Iguaçu no AquaFoz, um dos maiores aquários de água doce da América do Sul.',
        highlights: [
          'Valor a partir de R$ 150,00 por pessoa',
          'Tanques imersivos dedicados à biodiversidade dos rios Iguaçu e Paraná',
          'Atração ideal para famílias e dias de chuva em Foz do Iguaçu',
          'Reserve seu ingresso antecipado com a 2R Turismo'
        ],
        notes: 'Ingresso individual por pessoa ("a partir de").'
      },
      ES: {
        tag: 'ENTRADA · BRASIL',
        title: 'AQUAFOZ',
        duration: 'Foz do Iguaçu · Brasil',
        shortDesc:
          'Explora los ecosistemas acuáticos de los ríos Paraná e Iguazú en AquaFoz, uno de los mayores acuarios de agua dulce de Sudamérica.',
        highlights: [
          'Tarifa desde R$ 150,00 por persona',
          'Tanques inmersivos dedicados a la biodiversidad de los ríos Iguazú y Paraná',
          'Atracción ideal para familias en Foz do Iguaçu',
          'Reserva tu entrada anticipada con 2R Turismo'
        ],
        notes: 'Entrada individual por persona ("desde").'
      },
      EN: {
        tag: 'TICKET · BRAZIL',
        title: 'AQUAFOZ',
        duration: 'Foz do Iguaçu · Brazil',
        shortDesc:
          'Explore the aquatic ecosystems of the Paraná and Iguazu rivers at AquaFoz, one of South America’s largest freshwater aquariums.',
        highlights: [
          'Starting from R$ 150.00 per person',
          'Immersive tanks showcasing the biodiversity of the Iguazu and Paraná rivers',
          'Great family-friendly attraction in Foz do Iguaçu',
          'Book your ticket in advance with 2R Turismo'
        ],
        notes: 'Individual ticket per person ("starting from").'
      }
    }
  },
  {
    id: 'ingresso-parque-das-aves',
    categories: ['ingressos'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 120.0,
    priceVan: null,
    perPerson: true,
    startingFrom: true,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'INGRESSO · BRASIL',
        title: 'INGRESSO: PARQUE DAS AVES',
        duration: 'Foz do Iguaçu · Brasil',
        shortDesc:
          'Ingresso individual para o Parque das Aves, instituição referência na conservação de aves da Mata Atlântica em Foz do Iguaçu.',
        highlights: [
          'Valor a partir de R$ 120,00 por pessoa',
          'Viveiros de imersão com araras, tucanos, flamingos e espécies resgatadas',
          'Localizado em frente à entrada das Cataratas do Iguaçu',
          'Adicione também nosso transporte privativo (R$ 250 Spin / R$ 300 Van)'
        ],
        notes: 'Ingresso individual por pessoa ("a partir de").'
      },
      ES: {
        tag: 'ENTRADA · BRASIL',
        title: 'ENTRADA: PARQUE DE LAS AVES',
        duration: 'Foz do Iguaçu · Brasil',
        shortDesc:
          'Entrada individual al Parque de las Aves, institución referente en conservación de aves de la Mata Atlántica en Foz do Iguaçu.',
        highlights: [
          'Tarifa desde R$ 120,00 por persona',
          'Aviarios de inmersión con guacamayos, tucanes, flamencos y especies rescatadas',
          'Ubicado frente a la entrada de las Cataratas del Iguazú',
          'Agrega también nuestro traslado privado (R$ 250 Spin / R$ 300 Van)'
        ],
        notes: 'Entrada individual por persona ("desde").'
      },
      EN: {
        tag: 'TICKET · BRAZIL',
        title: 'TICKET: BIRD PARK (PARQUE DAS AVES)',
        duration: 'Foz do Iguaçu · Brazil',
        shortDesc:
          'Individual ticket to Parque das Aves, a renowned Atlantic Rainforest bird conservation park in Foz do Iguaçu.',
        highlights: [
          'Starting from R$ 120.00 per person',
          'Walk-in aviaries with macaws, toucans, flamingos, and rescued species',
          'Located right across from the Iguazu Falls entrance',
          'Add our private transfer too (R$ 250 Spin / R$ 300 Van)'
        ],
        notes: 'Individual ticket per person ("starting from").'
      }
    }
  },
  {
    id: 'ingresso-marco-tres-fronteiras',
    categories: ['ingressos'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 73.5,
    priceVan: null,
    perPerson: true,
    startingFrom: true,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'INGRESSO · BRASIL',
        title: 'INGRESSO: MARCO DAS TRÊS FRONTEIRAS',
        duration: 'Foz do Iguaçu · Brasil',
        shortDesc:
          'Ingresso individual para o Marco das Três Fronteiras com apresentações culturais, cenografia histórica e vista do encontro dos rios.',
        highlights: [
          'Valor a partir de R$ 73,50 por pessoa',
          'Apresentações artísticas e culturais ao entardecer e à noite',
          'Mirante privilegiado do encontro dos rios Iguaçu e Paraná',
          'Combine com nosso transporte privativo (R$ 250 Spin / R$ 380 Van)'
        ],
        notes: 'Ingresso individual por pessoa ("a partir de").'
      },
      ES: {
        tag: 'ENTRADA · BRASIL',
        title: 'ENTRADA: HITO TRES FRONTERAS',
        duration: 'Foz do Iguaçu · Brasil',
        shortDesc:
          'Entrada individual al Hito Tres Fronteras con espectáculos culturales, escenografía histórica y vista del encuentro de los ríos.',
        highlights: [
          'Tarifa desde R$ 73,50 por persona',
          'Presentaciones artísticas y culturales al atardecer y por la noche',
          'Mirador privilegiado del encuentro de los ríos Iguazú y Paraná',
          'Combínalo con nuestro traslado privado (R$ 250 Spin / R$ 380 Van)'
        ],
        notes: 'Entrada individual por persona ("desde").'
      },
      EN: {
        tag: 'TICKET · BRAZIL',
        title: 'TICKET: THREE BORDERS LANDMARK',
        duration: 'Foz do Iguaçu · Brazil',
        shortDesc:
          'Individual admission to the Three Borders Landmark featuring cultural shows, historical sets, and views of the river confluence.',
        highlights: [
          'Starting from R$ 73.50 per person',
          'Evening artistic and cultural dance performances',
          'Scenic overlook where the Iguazu and Paraná rivers meet',
          'Pair with our private transport (R$ 250 Spin / R$ 380 Van)'
        ],
        notes: 'Individual ticket per person ("starting from").'
      }
    }
  },
  {
    id: 'ingresso-yup-star',
    categories: ['ingressos'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 79.9,
    priceVan: null,
    perPerson: true,
    startingFrom: true,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'INGRESSO · BRASIL',
        title: 'YUP STAR (RODA-GIGANTE)',
        duration: 'Foz do Iguaçu · Brasil',
        shortDesc:
          'Contemple Foz do Iguaçu e a Tríplice Fronteira a 88 metros de altura nas cabines climatizadas da Yup Star Roda-Gigante.',
        highlights: [
          'Valor a partir de R$ 79,90 por pessoa',
          'Cabines climatizadas com vista panorâmica de Brasil, Paraguai e Argentina',
          'Ao lado do Marco das Três Fronteiras — ideal para o fim de tarde',
          'Parcelamento em até 10x com a 2R Turismo'
        ],
        notes: 'Ingresso individual por pessoa ("a partir de").'
      },
      ES: {
        tag: 'ENTRADA · BRASIL',
        title: 'YUP STAR (RUEDA DE LA FORTUNA)',
        duration: 'Foz do Iguaçu · Brasil',
        shortDesc:
          'Contempla Foz do Iguaçu y la Triple Frontera a 88 metros de altura en las cabinas climatizadas de Yup Star.',
        highlights: [
          'Tarifa desde R$ 79,90 por persona',
          'Cabinas climatizadas con vista panorámica de Brasil, Paraguay y Argentina',
          'Junto al Hito Tres Fronteras — ideal para el atardecer',
          'Pago en hasta 10 cuotas con 2R Turismo'
        ],
        notes: 'Entrada individual por persona ("desde").'
      },
      EN: {
        tag: 'TICKET · BRAZIL',
        title: 'YUP STAR (FERRIS WHEEL)',
        duration: 'Foz do Iguaçu · Brazil',
        shortDesc:
          'Take in Foz do Iguaçu and the Triple Frontier from 88 meters high inside the air-conditioned cabins of Yup Star Ferris Wheel.',
        highlights: [
          'Starting from R$ 79.90 per person',
          'Air-conditioned cabins with panoramic views of Brazil, Paraguay, and Argentina',
          'Located right next to the Three Borders Landmark — ideal at sunset',
          'Up to 10x installments with 2R Turismo'
        ],
        notes: 'Individual ticket per person ("starting from").'
      }
    }
  },
  {
    id: 'ingresso-blue-park',
    categories: ['ingressos'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 0,
    priceVan: null,
    perPerson: true,
    consultPrice: true,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'INGRESSO · BRASIL',
        title: 'BLUE PARK',
        duration: 'Conforme a temporada · Foz do Iguaçu',
        shortDesc:
          'O maior parque aquático do Sul do Brasil com praia termal com ondas, toboáguas radicais e área infantil em Foz do Iguaçu.',
        highlights: [
          'Valores conforme a temporada — consulte nossa equipe no WhatsApp',
          'Praia termal com ondas de até 1,20m e areia natural',
          'Toboáguas radicais e atrações para adultos e crianças',
          'Parcelamento em até 10x com a 2R Turismo'
        ],
        notes: 'Tarifa variável conforme a temporada. Consulte disponibilidade e valores no WhatsApp.'
      },
      ES: {
        tag: 'ENTRADA · BRASIL',
        title: 'BLUE PARK',
        duration: 'Según temporada · Foz do Iguaçu',
        shortDesc:
          'El mayor parque acuático del sur de Brasil con playa termal con olas, toboganes extremos y zona infantil en Foz do Iguaçu.',
        highlights: [
          'Tarifas según temporada — consulta a nuestro equipo por WhatsApp',
          'Playa termal con olas de hasta 1,20 m y arena natural',
          'Toboganes extremos y atracciones para adultos y niños',
          'Pago en hasta 10 cuotas con 2R Turismo'
        ],
        notes: 'Tarifa variable según temporada. Consulta disponibilidad y precios por WhatsApp.'
      },
      EN: {
        tag: 'TICKET · BRAZIL',
        title: 'BLUE PARK WATER PARK',
        duration: 'Seasonal pricing · Foz do Iguaçu',
        shortDesc:
          'Southern Brazil’s largest water park featuring a thermal wave beach, thrilling water slides, and kids’ zones in Foz do Iguaçu.',
        highlights: [
          'Seasonal rates — message our team on WhatsApp for current pricing',
          'Thermal wave beach with natural sand and waves up to 1.2m',
          'Thrilling slides and attractions for adults and children',
          'Up to 10x installments with 2R Turismo'
        ],
        notes: 'Pricing varies by season. Message us on WhatsApp for dates and rates.'
      }
    }
  },
  {
    id: 'ingresso-secret-falls',
    categories: ['ingressos'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 260.0,
    priceVan: null,
    perPerson: true,
    startingFrom: true,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'INGRESSO · BRASIL',
        title: 'SECRET FALLS',
        duration: 'Trilhas e Cachoeiras · Foz do Iguaçu',
        shortDesc:
          'Trilhas ecológicas e banhos em cachoeiras escondidas na Mata Atlântica de Foz do Iguaçu com acompanhamento especializado.',
        highlights: [
          'Valor a partir de R$ 260,00 por pessoa',
          'Circuito por trilhas preservadas e cachoeiras pouco exploradas de Foz',
          'Experiência de ecoturismo e contato autêntico com a natureza',
          'Parcelamento em até 10x com a 2R Turismo'
        ],
        notes: 'Ingresso individual por pessoa ("a partir de").'
      },
      ES: {
        tag: 'ENTRADA · BRASIL',
        title: 'SECRET FALLS',
        duration: 'Senderos y Cascadas · Foz do Iguaçu',
        shortDesc:
          'Senderos ecológicos y baños en cascadas escondidas en la Mata Atlántica de Foz do Iguaçu con guía especializado.',
        highlights: [
          'Tarifa desde R$ 260,00 por persona',
          'Circuito por senderos preservados y cascadas poco exploradas de Foz',
          'Experiencia de ecoturismo y contacto auténtico con la naturaleza',
          'Pago en hasta 10 cuotas con 2R Turismo'
        ],
        notes: 'Entrada individual por persona ("desde").'
      },
      EN: {
        tag: 'TICKET · BRAZIL',
        title: 'SECRET FALLS',
        duration: 'Trails & Waterfalls · Foz do Iguaçu',
        shortDesc:
          'Eco-trails and swimming in hidden Atlantic Rainforest waterfalls around Foz do Iguaçu with specialized guides.',
        highlights: [
          'Starting from R$ 260.00 per person',
          'Guided circuit through preserved trails and hidden waterfalls',
          'Authentic ecotourism and nature immersion experience',
          'Up to 10x installments with 2R Turismo'
        ],
        notes: 'Individual ticket per person ("starting from").'
      }
    }
  },
  {
    id: 'ingresso-itaipu-binacional',
    categories: ['ingressos'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 66.0,
    priceVan: null,
    perPerson: true,
    startingFrom: true,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'INGRESSO · BRASIL',
        title: 'INGRESSO: ITAIPU BINACIONAL',
        duration: 'Foz do Iguaçu · Brasil',
        shortDesc:
          'Ingresso individual para visitação turística na Usina Hidrelétrica de Itaipu Binacional em Foz do Iguaçu.',
        highlights: [
          'Valor a partir de R$ 66,00 por pessoa',
          'Mirantes panorâmicos da barragem e do vertedouro da usina',
          'Opções de Itaipu Panorâmica, Especial, Refúgio Biológico e Iluminada',
          'Combine com nosso transporte privativo (R$ 250 Spin / R$ 380 Van)'
        ],
        notes: 'Ingresso individual por pessoa ("a partir de").'
      },
      ES: {
        tag: 'ENTRADA · BRASIL',
        title: 'ENTRADA: ITAIPÚ BINACIONAL',
        duration: 'Foz do Iguaçu · Brasil',
        shortDesc:
          'Entrada individual para la visita turística a la Central Hidroeléctrica Itaipú Binacional en Foz do Iguaçu.',
        highlights: [
          'Tarifa desde R$ 66,00 por persona',
          'Miradores panorámicos de la represa y el vertedero',
          'Opciones de Itaipú Panorámica, Especial, Refugio Biológico e Iluminada',
          'Combínalo con nuestro traslado privado (R$ 250 Spin / R$ 380 Van)'
        ],
        notes: 'Entrada individual por persona ("desde").'
      },
      EN: {
        tag: 'TICKET · BRAZIL',
        title: 'TICKET: ITAIPU BINATIONAL DAM',
        duration: 'Foz do Iguaçu · Brazil',
        shortDesc:
          'Individual admission ticket for sightseeing tours at the Itaipu Binational Hydroelectric Plant in Foz do Iguaçu.',
        highlights: [
          'Starting from R$ 66.00 per person',
          'Panoramic viewpoints overlooking the massive dam and spillway',
          'Options for Panoramic, Special, Biological Refuge, and Illuminated tours',
          'Pair with our private transport (R$ 250 Spin / R$ 380 Van)'
        ],
        notes: 'Individual ticket per person ("starting from").'
      }
    }
  },
  {
    id: 'ingresso-mesquita-arabe',
    categories: ['ingressos'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 40.0,
    priceVan: null,
    perPerson: true,
    startingFrom: true,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'INGRESSO · BRASIL',
        title: 'MESQUITA ÁRABE',
        duration: 'Mesquita Omar Ibn Al-Khattab · Foz',
        shortDesc:
          'Conheça a arquitetura islâmica e a história da comunidade árabe de Foz do Iguaçu na Mesquita Omar Ibn Al-Khattab.',
        highlights: [
          'Valor a partir de R$ 40,00 por pessoa',
          'Visita guiada ao salão de orações e explicação cultural',
          'Parada tradicional do nosso Roteiro City Tour: Cultura e Fé',
          'Respeite o código de vestimenta local (orientado pela equipe 2R)'
        ],
        notes: 'Ingresso individual por pessoa ("a partir de").'
      },
      ES: {
        tag: 'ENTRADA · BRASIL',
        title: 'MEZQUITA ÁRABE',
        duration: 'Mezquita Omar Ibn Al-Khattab · Foz',
        shortDesc:
          'Conoce la arquitectura islámica y la historia de la comunidad árabe de Foz do Iguaçu en la Mezquita Omar Ibn Al-Khattab.',
        highlights: [
          'Tarifa desde R$ 40,00 por persona',
          'Visita guiada al salón de oración y explicación cultural',
          'Parada tradicional de nuestro City Tour: Cultura y Fe',
          'Respeta el código de vestimenta local (asesorado por el equipo 2R)'
        ],
        notes: 'Entrada individual por persona ("desde").'
      },
      EN: {
        tag: 'TICKET · BRAZIL',
        title: 'ARAB MOSQUE (OMAR IBN AL-KHATTAB)',
        duration: 'Foz do Iguaçu · Brazil',
        shortDesc:
          'Discover Islamic architecture and the history of Foz do Iguaçu’s Arab community at the Omar Ibn Al-Khattab Mosque.',
        highlights: [
          'Starting from R$ 40.00 per person',
          'Guided visit inside the prayer hall with cultural insights',
          'Featured stop on our Culture & Faith City Tour',
          'Modest dress code applies (guidance provided by our 2R team)'
        ],
        notes: 'Individual ticket per person ("starting from").'
      }
    }
  },
  {
    id: 'ingresso-dreams-park-show',
    categories: ['ingressos'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 99.99,
    priceVan: null,
    perPerson: true,
    startingFrom: true,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'INGRESSO · BRASIL',
        title: 'INGRESSO: DREAMS PARK SHOW',
        duration: 'Complexo Dreams · Foz do Iguaçu',
        shortDesc:
          'Ingresso individual para o Complexo Dreams Park Show (Museu de Cera, Vale dos Dinossauros, Maravilhas do Mundo, Dreams Ice Bar e Motor Show).',
        highlights: [
          'Valor a partir de R$ 99,99 por pessoa',
          'Opções de atração avulsa ou passaporte combo do Complexo Dreams',
          'Diversão garantida para crianças, casais e famílias',
          'Combine com nosso transporte privativo (R$ 250 Spin / R$ 300 Van)'
        ],
        notes: 'Ingresso individual por pessoa ("a partir de").'
      },
      ES: {
        tag: 'ENTRADA · BRASIL',
        title: 'ENTRADA: DREAMS PARK SHOW',
        duration: 'Complejo Dreams · Foz do Iguaçu',
        shortDesc:
          'Entrada individual al Complejo Dreams Park Show (Museo de Cera, Valle de los Dinosaurios, Maravillas del Mundo, Ice Bar y Motor Show).',
        highlights: [
          'Tarifa desde R$ 99,99 por persona',
          'Opciones de atracción individual o pasaporte combo del Complejo Dreams',
          'Diversión garantizada para niños, parejas y familias',
          'Combínalo con nuestro traslado privado (R$ 250 Spin / R$ 300 Van)'
        ],
        notes: 'Entrada individual por persona ("desde").'
      },
      EN: {
        tag: 'TICKET · BRAZIL',
        title: 'TICKET: DREAMS PARK SHOW',
        duration: 'Dreams Complex · Foz do Iguaçu',
        shortDesc:
          'Individual ticket to Dreams Park Show (Wax Museum, Dinosaur Valley, Wonders of the World, Dreams Ice Bar, and Motor Show).',
        highlights: [
          'Starting from R$ 99.99 per person',
          'Single-attraction tickets or multi-attraction combo passes available',
          'Fun for kids, couples, and families',
          'Pair with our private transport (R$ 250 Spin / R$ 300 Van)'
        ],
        notes: 'Individual ticket per person ("starting from").'
      }
    }
  },
  {
    id: 'macuco-safari-cataratas',
    categories: ['ingressos', 'passeios'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 384.0,
    priceVan: null,
    perPerson: true,
    startingFrom: true,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80'
    ],
    i18n: {
      PT: {
        tag: 'INGRESSO · BRASIL',
        title: 'MACUCO SAFARI',
        duration: 'Parque Nacional · 09h às 16h',
        shortDesc:
          'Trilha na mata em veículo elétrico + emoção descendo as corredeiras do Rio Iguaçu de barco bem próximo às quedas das Cataratas!',
        highlights: [
          'Valor a partir de R$ 384,00 por pessoa (ingresso individual)',
          'Trilha no meio da mata em veículo elétrico + equipamentos de segurança e treinamento profissional',
          'Descida emocionante nas corredeiras do Rio Iguaçu em bote inflável bimotor',
          'Dica: use roupas leves, tênis, protetor solar e leve roupa extra (o banho é garantido!)'
        ],
        notes:
          'Obrigatório documento oficial com foto. Ingresso do Parque Nacional do Iguaçu adquirido à parte.'
      },
      ES: {
        tag: 'ENTRADA · BRASIL',
        title: 'MACUCO SAFARI',
        duration: 'Parque Nacional · 09h a 16h',
        shortDesc:
          'Sendero en la selva en vehículo eléctrico + emoción navegando los rápidos del Río Iguazú en lancha muy cerca de los saltos.',
        highlights: [
          'Tarifa desde R$ 384,00 por persona (entrada individual)',
          'Sendero por la selva en vehículo eléctrico + equipo de seguridad y guía profesional',
          'Emocionante recorrido por los rápidos del Río Iguazú en lancha bimotor',
          'Consejo: usa ropa ligera, zapatillas, protector solar y lleva ropa extra (¡te vas a mojar!)'
        ],
        notes:
          'Obligatorio documento oficial con foto. Entrada al Parque Nacional do Iguaçu se adquiere aparte.'
      },
      EN: {
        tag: 'TICKET · BRAZIL',
        title: 'MACUCO SAFARI',
        duration: 'National Park · 9:00 AM to 4:00 PM',
        shortDesc:
          'Rainforest trail in an electric vehicle + thrilling twin-engine boat ride up the Iguazu River rapids right beside the waterfalls!',
        highlights: [
          'Starting from R$ 384.00 per person (individual ticket)',
          'Jungle trail in an electric vehicle + safety gear and professional briefing',
          'Thrilling inflatable boat ride into the Iguazu River rapids near the falls',
          'Tip: wear light clothes, sneakers, sunscreen, and bring a change of clothes (you will get soaked!)'
        ],
        notes:
          'Official photo ID required. Iguaçu National Park admission ticket purchased separately.'
      }
    }
  },
  {
    id: 'ingresso-kattamaram-ii',
    categories: ['ingressos', 'gastronomia'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 300.0,
    priceVan: null,
    perPerson: true,
    startingFrom: true,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'INGRESSO · BRASIL',
        title: 'KATTAMARAM II',
        duration: 'Passeio de Barco · Foz do Iguaçu',
        shortDesc:
          'Navegue pelo encontro dos rios Iguaçu e Paraná a bordo do Kattamaram II com vista privilegiada da Tríplice Fronteira e pôr do sol.',
        highlights: [
          'Valor a partir de R$ 300,00 por pessoa',
          'Passeio panorâmico pelos rios Iguaçu e Paraná e Ponte da Integração',
          'Embarcação confortável com estrutura de bar e restaurante a bordo',
          'Parcelamento em até 10x com a 2R Turismo'
        ],
        notes: 'Ingresso individual por pessoa ("a partir de").'
      },
      ES: {
        tag: 'ENTRADA · BRASIL',
        title: 'KATTAMARAM II',
        duration: 'Paseo en Barco · Foz do Iguaçu',
        shortDesc:
          'Navega por el encuentro de los ríos Iguazú y Paraná a bordo del Kattamaram II con vista privilegiada de la Triple Frontera y el atardecer.',
        highlights: [
          'Tarifa desde R$ 300,00 por persona',
          'Paseo panorámico por los ríos Iguazú y Paraná y Puente de la Integración',
          'Embarcación cómoda con servicio de bar y restaurante a bordo',
          'Pago en hasta 10 cuotas con 2R Turismo'
        ],
        notes: 'Entrada individual por persona ("desde").'
      },
      EN: {
        tag: 'TICKET · BRAZIL',
        title: 'KATTAMARAM II BOAT CRUISE',
        duration: 'River Cruise · Foz do Iguaçu',
        shortDesc:
          'Cruise where the Iguazu and Paraná rivers meet aboard the Kattamaram II with sweeping sunset views of the Triple Frontier.',
        highlights: [
          'Starting from R$ 300.00 per person',
          'Scenic cruise along the Iguazu & Paraná rivers and Integration Bridge',
          'Comfortable vessel featuring onboard bar and dining options',
          'Up to 10x installments with 2R Turismo'
        ],
        notes: 'Individual ticket per person ("starting from").'
      }
    }
  },
  {
    id: 'ingresso-museu-foz-cars',
    categories: ['ingressos'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 99.0,
    priceVan: null,
    perPerson: true,
    startingFrom: true,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'INGRESSO · BRASIL',
        title: 'MUSEU FOZ CARS',
        duration: 'Foz do Iguaçu · Brasil',
        shortDesc:
          'Ingresso individual para o Museu Foz Cars com cenários temáticos e veículos icônicos do cinema e da cultura pop.',
        highlights: [
          'Valor a partir de R$ 99,00 por pessoa',
          'Cenários temáticos imersivos para fotos incríveis em família',
          'Carros clássicos e réplicas famosas do cinema e das séries',
          'Combine com nosso transporte privativo (R$ 250 Spin / R$ 300 Van)'
        ],
        notes: 'Ingresso individual por pessoa ("a partir de").'
      },
      ES: {
        tag: 'ENTRADA · BRASIL',
        title: 'MUSEO FOZ CARS',
        duration: 'Foz do Iguaçu · Brasil',
        shortDesc:
          'Entrada individual al Museo Foz Cars con escenarios temáticos y vehículos icónicos del cine y la cultura pop.',
        highlights: [
          'Tarifa desde R$ 99,00 por persona',
          'Escenarios temáticos inmersivos para fotos increíbles en familia',
          'Autos clásicos y réplicas famosas del cine y las series',
          'Combínalo con nuestro traslado privado (R$ 250 Spin / R$ 300 Van)'
        ],
        notes: 'Entrada individual por persona ("desde").'
      },
      EN: {
        tag: 'TICKET · BRAZIL',
        title: 'MUSEU FOZ CARS',
        duration: 'Foz do Iguaçu · Brazil',
        shortDesc:
          'Individual ticket to Museu Foz Cars featuring immersive movie sets and iconic cars from cinema and pop culture.',
        highlights: [
          'Starting from R$ 99.00 per person',
          'Immersive themed sets for memorable family photos',
          'Classic cars and famous movie & TV replicas',
          'Pair with our private transport (R$ 250 Spin / R$ 300 Van)'
        ],
        notes: 'Individual ticket per person ("starting from").'
      }
    }
  },
  {
    id: 'ingresso-wonder-park',
    categories: ['ingressos'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    priceCar: 199.0,
    priceVan: null,
    perPerson: true,
    startingFrom: true,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'INGRESSO · BRASIL',
        title: 'WONDER PARK',
        duration: 'Foz do Iguaçu · Brasil',
        shortDesc:
          'Complexo de entretenimento com Show das Águas Dançantes, Lumina Park, Bonnie’s Burger e atrações temáticas em Foz do Iguaçu.',
        highlights: [
          'Valor a partir de R$ 199,00 por pessoa',
          'Espetáculo noturno das Águas Dançantes com projeções e música',
          'Trilha iluminada Lumina Park e cenários temáticos',
          'Parcelamento em até 10x com a 2R Turismo'
        ],
        notes: 'Ingresso individual por pessoa ("a partir de").'
      },
      ES: {
        tag: 'ENTRADA · BRASIL',
        title: 'WONDER PARK',
        duration: 'Foz do Iguaçu · Brasil',
        shortDesc:
          'Complejo de entretenimiento con Show de Aguas Danzantes, Lumina Park y atracciones temáticas en Foz do Iguaçu.',
        highlights: [
          'Tarifa desde R$ 199,00 por persona',
          'Espectáculo nocturno de Aguas Danzantes con proyecciones y música',
          'Sendero iluminado Lumina Park y escenarios temáticos',
          'Pago en hasta 10 cuotas con 2R Turismo'
        ],
        notes: 'Entrada individual por persona ("desde").'
      },
      EN: {
        tag: 'TICKET · BRAZIL',
        title: 'WONDER PARK',
        duration: 'Foz do Iguaçu · Brazil',
        shortDesc:
          'Entertainment complex featuring the Dancing Waters Show, Lumina Park, and themed attractions in Foz do Iguaçu.',
        highlights: [
          'Starting from R$ 199.00 per person',
          'Evening Dancing Waters light and music show',
          'Illuminated Lumina Park forest trail and themed sets',
          'Up to 10x installments with 2R Turismo'
        ],
        notes: 'Individual ticket per person ("starting from").'
      }
    }
  },

  // --- ARGENTINA ---
  {
    id: 'ingresso-cataratas-argentinas',
    categories: ['ingressos'],
    country: 'ARGENTINA',
    countryFlag: '🇦🇷',
    priceCar: 193.0,
    priceVan: null,
    perPerson: true,
    startingFrom: true,
    installments: true,
    docWarning: ARGENTINA_DOC_WARNING,
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'INGRESSO · ARGENTINA',
        title: 'INGRESSO: CATARATAS ARGENTINAS',
        duration: 'Parque Nacional Iguazú · Puerto Iguazú',
        shortDesc:
          'Ingresso individual para o Parque Nacional Iguazú (Lado Argentino): AR$ 60.000 (≈ R$ 193,00 por pessoa).',
        highlights: [
          'Valor a partir de AR$ 60.000 (≈ R$ 193,00 por pessoa)',
          'Acesso ao Trem Ecológico da Selva, Garganta do Diabo e Circuitos Superior e Inferior',
          'Suporte da equipe 2R Turismo para compra e documentação aduaneira',
          'Combine com nosso transporte privativo (R$ 600 Spin / R$ 800 Van)'
        ],
        notes: 'Valor em reais aproximado sujeito ao câmbio do dia. Obrigatório documento físico original.'
      },
      ES: {
        tag: 'ENTRADA · ARGENTINA',
        title: 'ENTRADA: CATARATAS ARGENTINAS',
        duration: 'Parque Nacional Iguazú · Puerto Iguazú',
        shortDesc:
          'Entrada individual al Parque Nacional Iguazú (Lado Argentino): AR$ 60.000 (≈ R$ 193,00 por persona).',
        highlights: [
          'Tarifa desde AR$ 60.000 (≈ R$ 193,00 por persona)',
          'Acceso al Tren Ecológico de la Selva, Garganta del Diablo y Circuitos Superior e Inferior',
          'Asistencia del equipo 2R Turismo para compra y trámites de aduana',
          'Combínalo con nuestro traslado privado (R$ 600 Spin / R$ 800 Van)'
        ],
        notes: 'Valor aproximado en reales sujeto al tipo de cambio del día. Documento físico obligatorio.'
      },
      EN: {
        tag: 'TICKET · ARGENTINA',
        title: 'TICKET: ARGENTINE FALLS',
        duration: 'Iguazú National Park · Puerto Iguazú',
        shortDesc:
          'Individual ticket to Iguazú National Park (Argentine Side): AR$ 60,000 (≈ R$ 193.00 per person).',
        highlights: [
          'Starting from AR$ 60,000 (≈ R$ 193.00 per person)',
          'Includes Rainforest Ecological Train, Devil’s Throat, and Upper & Lower circuits',
          '2R Turismo team support for tickets and border crossing documents',
          'Pair with our private transport (R$ 600 Spin / R$ 800 Van)'
        ],
        notes: 'Approximate BRL conversion subject to daily exchange rate. Physical ID required.'
      }
    }
  },
  {
    id: 'ingresso-iguazu-jungle',
    categories: ['ingressos'],
    country: 'ARGENTINA',
    countryFlag: '🇦🇷',
    priceCar: 321.0,
    priceVan: null,
    perPerson: true,
    startingFrom: true,
    installments: true,
    docWarning: ARGENTINA_DOC_WARNING,
    image:
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'INGRESSO · ARGENTINA',
        title: 'IGUAZÚ JUNGLE (GRAN AVENTURA)',
        duration: 'Parque Nacional Iguazú · Argentina',
        shortDesc:
          'Passeio de barco e caminhão 4x4 pela selva dentro do Parque Nacional Iguazú (lado argentino): AR$ 100.000 (≈ R$ 321,00 por pessoa).',
        highlights: [
          'Valor a partir de AR$ 100.000 (≈ R$ 321,00 por pessoa)',
          'Travessia pela selva missioneira + navegação até a base das quedas argentinas',
          'Realizado dentro do Parque Nacional Iguazú (ingresso do parque à parte)',
          'Auxílio completo da equipe 2R Turismo para agendamento'
        ],
        notes: 'Valor em reais aproximado sujeito ao câmbio do dia. Ingresso do Parque Nacional Iguazú à parte.'
      },
      ES: {
        tag: 'ENTRADA · ARGENTINA',
        title: 'IGUAZÚ JUNGLE (GRAN AVENTURA)',
        duration: 'Parque Nacional Iguazú · Argentina',
        shortDesc:
          'Paseo en lancha y camión 4x4 por la selva dentro del Parque Nacional Iguazú (lado argentino): AR$ 100.000 (≈ R$ 321,00 por persona).',
        highlights: [
          'Tarifa desde AR$ 100.000 (≈ R$ 321,00 por persona)',
          'Travesía por la selva misionera + navegación hasta la base de los saltos argentinos',
          'Se realiza dentro del Parque Nacional Iguazú (entrada al parque aparte)',
          'Asistencia completa del equipo 2R Turismo para reservas'
        ],
        notes: 'Valor aproximado en reales sujeto al cambio del día. Entrada al Parque Nacional Iguazú aparte.'
      },
      EN: {
        tag: 'TICKET · ARGENTINA',
        title: 'IGUAZÚ JUNGLE (GRAN AVENTURA)',
        duration: 'Iguazú National Park · Argentina',
        shortDesc:
          '4x4 jungle truck + speedboat ride inside Argentina’s Iguazú National Park: AR$ 100,000 (≈ R$ 321.00 per person).',
        highlights: [
          'Starting from AR$ 100,000 (≈ R$ 321.00 per person)',
          'Rainforest trail ride + thrilling boat approach to the Argentine waterfalls',
          'Operated inside Iguazú National Park (park admission purchased separately)',
          'Full booking assistance from our 2R Turismo team'
        ],
        notes: 'Approximate BRL conversion subject to daily exchange rate. National Park admission separate.'
      }
    }
  },
  {
    id: 'ingresso-la-aripuca',
    categories: ['ingressos'],
    country: 'ARGENTINA',
    countryFlag: '🇦🇷',
    priceCar: 32.0,
    priceVan: null,
    perPerson: true,
    startingFrom: true,
    installments: true,
    docWarning: ARGENTINA_DOC_WARNING,
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'INGRESSO · ARGENTINA',
        title: 'LA ARIPUCA',
        duration: 'Puerto Iguazú · Argentina',
        shortDesc:
          'Monumento ecológico gigante construído com troncos centenários resgatados em Puerto Iguazú: AR$ 10.000 (≈ R$ 32,00 por pessoa).',
        highlights: [
          'Valor a partir de AR$ 10.000 (≈ R$ 32,00 por pessoa)',
          'Estrutura de 17 metros de altura inspirada em uma armadilha indígena guarani',
          'Cultura, preservação ambiental e artesanato local em Puerto Iguazú',
          'Ótima parada para combinar com o passeio à Argentina'
        ],
        notes: 'Valor em reais aproximado sujeito ao câmbio do dia.'
      },
      ES: {
        tag: 'ENTRADA · ARGENTINA',
        title: 'LA ARIPUCA',
        duration: 'Puerto Iguazú · Argentina',
        shortDesc:
          'Monumento ecológico gigante construido con troncos centenarios rescatados en Puerto Iguazú: AR$ 10.000 (≈ R$ 32,00 por persona).',
        highlights: [
          'Tarifa desde AR$ 10.000 (≈ R$ 32,00 por persona)',
          'Estructura de 17 metros de altura inspirada en una trampa indígena guaraní',
          'Cultura, preservación ambiental y artesanías locales en Puerto Iguazú',
          'Excelente parada para combinar con tu paseo en Argentina'
        ],
        notes: 'Valor aproximado en reales sujeto al cambio del día.'
      },
      EN: {
        tag: 'TICKET · ARGENTINA',
        title: 'LA ARIPUCA',
        duration: 'Puerto Iguazú · Argentina',
        shortDesc:
          'Giant eco-monument built from rescued centuries-old trees in Puerto Iguazú: AR$ 10,000 (≈ R$ 32.00 per person).',
        highlights: [
          'Starting from AR$ 10,000 (≈ R$ 32.00 per person)',
          '17-meter-tall wooden structure inspired by an indigenous Guarani trap',
          'Environmental conservation, Guarani culture, and local crafts',
          'Great stop to combine with your Puerto Iguazú itinerary'
        ],
        notes: 'Approximate BRL conversion subject to daily exchange rate.'
      }
    }
  },
  {
    id: 'ingresso-ice-bar-iguazu',
    categories: ['ingressos'],
    country: 'ARGENTINA',
    countryFlag: '🇦🇷',
    priceCar: 0,
    priceVan: null,
    perPerson: true,
    consultPrice: true,
    installments: true,
    docWarning: ARGENTINA_DOC_WARNING,
    image:
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'INGRESSO · ARGENTINA',
        title: 'ICE BAR IGUAZÚ',
        duration: 'Puerto Iguazú · Argentina',
        shortDesc:
          'Bar de gelo a -10°C no meio da selva de Puerto Iguazú com esculturas congeladas, casacos térmicos e open bar durante a sessão.',
        highlights: [
          'Ingresso sob consulta — fale com nossa equipe no WhatsApp',
          'Ambiente totalmente esculpido em gelo a temperaturas abaixo de zero',
          'Inclui casacos e luvas térmicas na entrada',
          'Ideal para combinar com o By Night na Argentina'
        ],
        notes: 'Valores sob consulta conforme horário e câmbio.'
      },
      ES: {
        tag: 'ENTRADA · ARGENTINA',
        title: 'ICE BAR IGUAZÚ',
        duration: 'Puerto Iguazú · Argentina',
        shortDesc:
          'Bar de hielo a -10 °C en medio de la selva de Puerto Iguazú con esculturas congeladas, abrigos térmicos y barra libre durante la sesión.',
        highlights: [
          'Entrada a consultar — habla con nuestro equipo por WhatsApp',
          'Ambiente totalmente esculpido en hielo a temperaturas bajo cero',
          'Incluye camperas y guantes térmicos al ingresar',
          'Ideal para combinar con By Night en Argentina'
        ],
        notes: 'Tarifas a consultar según horario y tipo de cambio.'
      },
      EN: {
        tag: 'TICKET · ARGENTINA',
        title: 'ICE BAR IGUAZÚ',
        duration: 'Puerto Iguazú · Argentina',
        shortDesc:
          'Sub-zero ice bar (-10°C) in the Puerto Iguazú jungle featuring ice sculptures, thermal coats, and open bar during your session.',
        highlights: [
          'Ticket on request — message our team on WhatsApp',
          'Entirely sculpted from ice at sub-zero temperatures',
          'Thermal coats and gloves provided upon entry',
          'Great pairing with Argentina By Night'
        ],
        notes: 'Pricing on request based on session time and exchange rate.'
      }
    }
  },
  {
    id: 'ingresso-minas-de-wanda',
    categories: ['ingressos'],
    country: 'ARGENTINA',
    countryFlag: '🇦🇷',
    priceCar: 35.0,
    priceVan: null,
    perPerson: true,
    startingFrom: true,
    installments: true,
    docWarning: ARGENTINA_DOC_WARNING,
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'INGRESSO · ARGENTINA',
        title: 'MINAS DE WANDA',
        duration: 'Misiones · Argentina',
        shortDesc:
          'Visite as jazidas de pedras semipreciosas (ametistas, ágatas, topázios e cristais) em Misiones, Argentina: ≈ R$ 35,00 por pessoa.',
        highlights: [
          'Valor a partir de ≈ R$ 35,00 por pessoa',
          'Túneis e galerias a céu aberto com cristais de quartzo e ametistas naturais',
          'A cerca de 40 km de Puerto Iguazú, na rota para San Ignacio',
          'Consulte também transporte privativo com a 2R Turismo'
        ],
        notes: 'Valor aproximado por pessoa ("a partir de"). Obrigatório documento físico original.'
      },
      ES: {
        tag: 'ENTRADA · ARGENTINA',
        title: 'MINAS DE WANDA',
        duration: 'Misiones · Argentina',
        shortDesc:
          'Visita los yacimientos de piedras semipreciosas (amatistas, ágatas, topacios y cristales) en Misiones, Argentina: ≈ R$ 35,00 por persona.',
        highlights: [
          'Tarifa desde ≈ R$ 35,00 por persona',
          'Túneles y galerías a cielo abierto con cristales de cuarzo y amatistas naturales',
          'A unos 40 km de Puerto Iguazú, camino a San Ignacio',
          'Consulta también traslado privado con 2R Turismo'
        ],
        notes: 'Valor aproximado por persona ("desde"). Documento físico obligatorio.'
      },
      EN: {
        tag: 'TICKET · ARGENTINA',
        title: 'WANDA GEMSTONE MINES',
        duration: 'Misiones · Argentina',
        shortDesc:
          'Tour semi-precious gemstone mines (amethyst, agate, topaz, and quartz crystals) in Misiones, Argentina: ≈ R$ 35.00 per person.',
        highlights: [
          'Starting from ≈ R$ 35.00 per person',
          'Open-pit tunnels and caverns lined with natural quartz and amethyst geodes',
          'Located ~40 km south of Puerto Iguazú along the San Ignacio route',
          'Ask 2R Turismo about private round-trip transport'
        ],
        notes: 'Approximate per-person rate ("starting from"). Physical ID required.'
      }
    }
  },
  {
    id: 'ingresso-ruinas-san-ignacio',
    categories: ['ingressos'],
    country: 'ARGENTINA',
    countryFlag: '🇦🇷',
    priceCar: 85.0,
    priceVan: null,
    perPerson: true,
    startingFrom: true,
    installments: true,
    docWarning: ARGENTINA_DOC_WARNING,
    image:
      'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'INGRESSO · ARGENTINA',
        title: 'RUÍNAS DE SAN IGNACIO',
        duration: 'San Ignacio Miní · Argentina',
        shortDesc:
          'Patrimônio Mundial da UNESCO em Misiones: conheça a histórica missão jesuítica-guarani de San Ignacio Miní (≈ R$ 85,00 por pessoa).',
        highlights: [
          'Valor a partir de ≈ R$ 85,00 por pessoa',
          'Arquitetura barroca guarani preservada do século XVII',
          'Passeio cultural imperdível combinável com Minas de Wanda',
          'Consulte transporte privativo dia inteiro com a 2R Turismo'
        ],
        notes: 'Valor aproximado por pessoa ("a partir de"). Obrigatório documento físico original.'
      },
      ES: {
        tag: 'ENTRADA · ARGENTINA',
        title: 'RUINAS DE SAN IGNACIO',
        duration: 'San Ignacio Miní · Argentina',
        shortDesc:
          'Patrimonio Mundial de la UNESCO en Misiones: conoce la histórica misión jesuítica-guaraní de San Ignacio Miní (≈ R$ 85,00 por persona).',
        highlights: [
          'Tarifa desde ≈ R$ 85,00 por persona',
          'Arquitectura barroca guaraní preservada del siglo XVII',
          'Paseo cultural imperdible combinable con Minas de Wanda',
          'Consulta traslado privado de día completo con 2R Turismo'
        ],
        notes: 'Valor aproximado por persona ("desde"). Documento físico obligatorio.'
      },
      EN: {
        tag: 'TICKET · ARGENTINA',
        title: 'SAN IGNACIO JESUIT RUINS',
        duration: 'San Ignacio Miní · Argentina',
        shortDesc:
          'UNESCO World Heritage Site in Misiones: explore the 17th-century Jesuit-Guarani mission of San Ignacio Miní (≈ R$ 85.00 per person).',
        highlights: [
          'Starting from ≈ R$ 85.00 per person',
          'Well-preserved 17th-century Guarani Baroque stone architecture',
          'Must-see cultural excursion easily paired with Wanda Mines',
          'Ask 2R Turismo for full-day private transport'
        ],
        notes: 'Approximate per-person rate ("starting from"). Physical ID required.'
      }
    }
  },
  {
    id: 'ingresso-argentine-experience',
    categories: ['ingressos', 'gastronomia'],
    country: 'ARGENTINA',
    countryFlag: '🇦🇷',
    priceCar: 192.0,
    priceVan: null,
    perPerson: true,
    startingFrom: true,
    installments: true,
    docWarning: ARGENTINA_DOC_WARNING,
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'GASTRONOMIA · ARGENTINA',
        title: 'THE ARGENTINE EXPERIENCE',
        duration: 'Jantar Interativo · Puerto Iguazú',
        shortDesc:
          'Jantar interativo e divertido em Puerto Iguazú com empanadas, cortes argentinos, vinhos e alfajores: US$ 33 (≈ R$ 192,00 por pessoa).',
        highlights: [
          'Valor a partir de US$ 33 (≈ R$ 192,00 por pessoa)',
          'Aprenda a fechar sua própria empanada, degustar vinhos e preparar alfajor',
          'Experiência gastronômica premiada em Puerto Iguazú',
          'Combine com nosso transporte privativo By Night na Argentina'
        ],
        notes: 'Valor aproximado por pessoa ("a partir de"), sujeito ao câmbio do dia.'
      },
      ES: {
        tag: 'GASTRONOMÍA · ARGENTINA',
        title: 'THE ARGENTINE EXPERIENCE',
        duration: 'Cena Interactiva · Puerto Iguazú',
        shortDesc:
          'Cena interactiva y divertida en Puerto Iguazú con empanadas, carnes argentinas, vinos y alfajores: US$ 33 (≈ R$ 192,00 por persona).',
        highlights: [
          'Tarifa desde US$ 33 (≈ R$ 192,00 por persona)',
          'Aprende a hacer tu propia empanada, catar vinos y armar alfajores',
          'Experiencia gastronómica premiada en Puerto Iguazú',
          'Combínalo con nuestro traslado privado By Night en Argentina'
        ],
        notes: 'Valor aproximado por persona ("desde"), sujeto al cambio del día.'
      },
      EN: {
        tag: 'GASTRONOMY · ARGENTINA',
        title: 'THE ARGENTINE EXPERIENCE',
        duration: 'Interactive Dinner · Puerto Iguazú',
        shortDesc:
          'Fun interactive dinner in Puerto Iguazú with empanadas, Argentine steaks, wine, and alfajores: US$ 33 (≈ R$ 192.00 per person).',
        highlights: [
          'Starting from US$ 33 (≈ R$ 192.00 per person)',
          'Make your own empanada, taste Argentine wines, and craft alfajores',
          'Award-winning culinary evening in Puerto Iguazú',
          'Pair with our Argentina By Night private transfer'
        ],
        notes: 'Approximate per-person rate ("starting from"), subject to daily exchange rate.'
      }
    }
  },
  {
    id: 'ingresso-madero-tango',
    categories: ['ingressos', 'gastronomia'],
    country: 'ARGENTINA',
    countryFlag: '🇦🇷',
    priceCar: 310.0,
    priceVan: null,
    perPerson: true,
    startingFrom: true,
    installments: true,
    docWarning: ARGENTINA_DOC_WARNING,
    image:
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'SHOW & JANTAR · ARGENTINA',
        title: 'MADERO TANGO IGUAZÚ',
        duration: 'Show de Tango · Puerto Iguazú',
        shortDesc:
          'Espetáculo de tango portenho ao vivo com orquestra, bailarinos e opções com jantar em Puerto Iguazú: a partir de R$ 310,00 por pessoa.',
        highlights: [
          'Valor a partir de R$ 310,00 por pessoa',
          'Show internacional de tango argentino com música ao vivo',
          'Opções de ingresso apenas show ou jantar + show completo',
          'Parcelamento em até 10x com a 2R Turismo'
        ],
        notes: 'Ingresso individual por pessoa ("a partir de"). Obrigatório documento físico original.'
      },
      ES: {
        tag: 'SHOW Y CENA · ARGENTINA',
        title: 'MADERO TANGO IGUAZÚ',
        duration: 'Show de Tango · Puerto Iguazú',
        shortDesc:
          'Espectáculo de tango porteño en vivo con orquesta, bailarines y opciones con cena en Puerto Iguazú: desde R$ 310,00 por persona.',
        highlights: [
          'Tarifa desde R$ 310,00 por persona',
          'Show internacional de tango argentino con música en vivo',
          'Opciones de entrada solo show o cena + show completo',
          'Pago en hasta 10 cuotas con 2R Turismo'
        ],
        notes: 'Entrada individual por persona ("desde"). Documento físico obligatorio.'
      },
      EN: {
        tag: 'SHOW & DINNER · ARGENTINA',
        title: 'MADERO TANGO IGUAZÚ',
        duration: 'Tango Show · Puerto Iguazú',
        shortDesc:
          'Live Buenos Aires-style tango show with orchestra, dancers, and dinner options in Puerto Iguazú: starting from R$ 310.00 per person.',
        highlights: [
          'Starting from R$ 310.00 per person',
          'World-class Argentine tango performance with live music',
          'Show-only or full dinner + show packages available',
          'Up to 10x installments with 2R Turismo'
        ],
        notes: 'Individual ticket per person ("starting from"). Physical ID required.'
      }
    }
  },

  // --- PARAGUAI ---
  {
    id: 'ingresso-parque-aventura-monday',
    categories: ['ingressos'],
    country: 'PARAGUAI',
    countryFlag: '🇵🇾',
    priceCar: 52.0,
    priceVan: null,
    perPerson: true,
    startingFrom: true,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'INGRESSO · PARAGUAI',
        title: 'PARQUE AVENTURA MONDAY',
        duration: 'Saltos del Monday · Paraguai',
        shortDesc:
          'Mirantes e trilhas diante das impressionantes quedas dos Saltos del Monday em Presidente Franco, Paraguai: US$ 9 (≈ R$ 52,00 por pessoa).',
        highlights: [
          'Valor a partir de US$ 9 (≈ R$ 52,00 por pessoa)',
          'Vista panorâmica das cachoeiras de mais de 40 metros do Rio Monday',
          'Trilhas ecológicas, mirantes e atividades de aventura opcionais',
          'Consulte transporte privativo ao Paraguai com a 2R Turismo'
        ],
        notes: 'Valor aproximado por pessoa ("a partir de"), sujeito ao câmbio do dia.'
      },
      ES: {
        tag: 'ENTRADA · PARAGUAY',
        title: 'PARQUE AVENTURA MONDAY',
        duration: 'Saltos del Monday · Paraguay',
        shortDesc:
          'Miradores y senderos frente a las impresionantes caídas de los Saltos del Monday en Presidente Franco, Paraguay: US$ 9 (≈ R$ 52,00 por persona).',
        highlights: [
          'Tarifa desde US$ 9 (≈ R$ 52,00 por persona)',
          'Vista panorámica de las cascadas de más de 40 metros del Río Monday',
          'Senderos ecológicos, miradores y actividades de aventura opcionales',
          'Consulta traslado privado a Paraguay con 2R Turismo'
        ],
        notes: 'Valor aproximado por persona ("desde"), sujeto al cambio del día.'
      },
      EN: {
        tag: 'TICKET · PARAGUAY',
        title: 'MONDAY ADVENTURE PARK',
        duration: 'Saltos del Monday · Paraguay',
        shortDesc:
          'Viewpoints and trails overlooking the impressive Saltos del Monday waterfalls in Presidente Franco, Paraguay: US$ 9 (≈ R$ 52.00 per person).',
        highlights: [
          'Starting from US$ 9 (≈ R$ 52.00 per person)',
          'Panoramic views of the 40-meter-high Monday River waterfalls',
          'Eco-trails, viewing decks, and optional adventure activities',
          'Ask 2R Turismo about private transport to Paraguay'
        ],
        notes: 'Approximate per-person rate ("starting from"), subject to daily exchange rate.'
      }
    }
  },
  {
    id: 'ingresso-aqua-saltos-monday',
    categories: ['ingressos'],
    country: 'PARAGUAI',
    countryFlag: '🇵🇾',
    priceCar: 0,
    priceVan: null,
    perPerson: true,
    consultPrice: true,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'INGRESSO · PARAGUAI',
        title: 'AQUA SALTOS MONDAY',
        duration: 'Saltos del Monday · Paraguai',
        shortDesc:
          'Experiência panorâmica e mirantes nos Saltos del Monday, lado paraguaio da Tríplice Fronteira.',
        highlights: [
          'Ingresso sob consulta — consulte nossa equipe no WhatsApp',
          'Contemplação das quedas do Rio Monday em área estruturada',
          'A poucos minutos de Ciudad del Este',
          'Combine com City Tour Paraguai com a 2R Turismo'
        ],
        notes: 'Valores sob consulta conforme disponibilidade e câmbio.'
      },
      ES: {
        tag: 'ENTRADA · PARAGUAY',
        title: 'AQUA SALTOS MONDAY',
        duration: 'Saltos del Monday · Paraguay',
        shortDesc:
          'Experiencia panorámica y miradores en los Saltos del Monday, lado paraguayo de la Triple Frontera.',
        highlights: [
          'Entrada a consultar — consulta a nuestro equipo por WhatsApp',
          'Contemplación de los saltos del Río Monday en área equipada',
          'A pocos minutos de Ciudad del Este',
          'Combínalo con City Tour Paraguay con 2R Turismo'
        ],
        notes: 'Tarifas a consultar según disponibilidad y tipo de cambio.'
      },
      EN: {
        tag: 'TICKET · PARAGUAY',
        title: 'AQUA SALTOS MONDAY',
        duration: 'Saltos del Monday · Paraguay',
        shortDesc:
          'Scenic viewpoints and waterfall experience at Saltos del Monday on the Paraguayan side of the Triple Frontier.',
        highlights: [
          'Ticket on request — message our team on WhatsApp',
          'Scenic overlooks of the Monday River waterfalls',
          'Located just minutes from Ciudad del Este',
          'Combine with our Paraguay City Tour'
        ],
        notes: 'Pricing on request based on availability and exchange rate.'
      }
    }
  },
  {
    id: 'ingresso-kattamaram-paraguai',
    categories: ['ingressos', 'gastronomia'],
    country: 'PARAGUAI',
    countryFlag: '🇵🇾',
    priceCar: 242.0,
    priceVan: null,
    perPerson: true,
    startingFrom: true,
    installments: true,
    image:
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=80',
    i18n: {
      PT: {
        tag: 'INGRESSO · PARAGUAI',
        title: 'KATTAMARAM PARAGUAI',
        duration: 'Navegação · Tríplice Fronteira',
        shortDesc:
          'Navegação panorâmica pelo Rio Paraná e Tríplice Fronteira saindo do lado paraguaio: Gs 260.000 (≈ R$ 242,00 por pessoa).',
        highlights: [
          'Valor a partir de Gs 260.000 (≈ R$ 242,00 por pessoa)',
          'Vista exclusiva das pontes internacionais e do encontro das três fronteiras',
          'Passeio confortável com estrutura completa a bordo',
          'Parcelamento em até 10x com a 2R Turismo'
        ],
        notes: 'Valor aproximado por pessoa ("a partir de"), sujeito ao câmbio do dia.'
      },
      ES: {
        tag: 'ENTRADA · PARAGUAY',
        title: 'KATTAMARAM PARAGUAY',
        duration: 'Navegación · Triple Frontera',
        shortDesc:
          'Navegación panorámica por el Río Paraná y la Triple Frontera saliendo desde el lado paraguayo: Gs 260.000 (≈ R$ 242,00 por persona).',
        highlights: [
          'Tarifa desde Gs 260.000 (≈ R$ 242,00 por persona)',
          'Vista exclusiva de los puentes internacionales y del encuentro de las tres fronteras',
          'Paseo cómodo con servicio completo a bordo',
          'Pago en hasta 10 cuotas con 2R Turismo'
        ],
        notes: 'Valor aproximado por persona ("desde"), sujeto al cambio del día.'
      },
      EN: {
        tag: 'TICKET · PARAGUAY',
        title: 'KATTAMARAM PARAGUAY',
        duration: 'River Cruise · Triple Frontier',
        shortDesc:
          'Panoramic river cruise along the Paraná River and Triple Frontier departing from Paraguay: Gs 260,000 (≈ R$ 242.00 per person).',
        highlights: [
          'Starting from Gs 260,000 (≈ R$ 242.00 per person)',
          'Unique views of the international bridges and tri-border confluence',
          'Comfortable boat cruise with full onboard amenities',
          'Up to 10x installments with 2R Turismo'
        ],
        notes: 'Approximate per-person rate ("starting from"), subject to daily exchange rate.'
      }
    }
  }
];

// ============================================================================
// FROTA PRIVATIVA REAL (VEÍCULOS PARA 6 E 10 PASSAGEIROS · PT · ES · EN)
// ============================================================================
const FLEET_DATA = [
  {
    id: 'spin',
    capacity: 6,
    basePrice: 200,
    i18n: {
      PT: {
        badge: 'ATÉ 6 PASSAGEIROS',
        name: 'Chevrolet Spin Executiva',
        subtitle:
          'Ideal para casais, famílias e grupos de até 6 passageiros com agilidade nas fronteiras',
        luggage: 'Amplo porta-malas para bagagens e compras',
        specs: [
          'Até 6 passageiros (valor fechado)',
          'Ar-condicionado integral',
          'Credenciada COOP-IGU & Cadastur',
          'Guarda segura de compras no Paraguai'
        ]
      },
      ES: {
        badge: 'HASTA 6 PASAJEROS',
        name: 'Chevrolet Spin Ejecutiva',
        subtitle:
          'Ideal para parejas, familias y grupos de hasta 6 pasajeros con agilidad en las fronteras',
        luggage: 'Amplio maletero para equipaje y compras',
        specs: [
          'Hasta 6 pasajeros (tarifa cerrada)',
          'Aire acondicionado integral',
          'Acreditada COOP-IGU y Cadastur',
          'Guarda segura de compras en Paraguay'
        ]
      },
      EN: {
        badge: 'UP TO 6 PASSENGERS',
        name: 'Executive Chevrolet Spin',
        subtitle:
          'Ideal for couples, families, and groups up to 6 passengers with fast border crossings',
        luggage: 'Spacious trunk for luggage and shopping bags',
        specs: [
          'Up to 6 passengers (flat rate)',
          'Full-cabin air conditioning',
          'Licensed COOP-IGU & Cadastur',
          'Safe storage for Paraguay shopping'
        ]
      }
    },
    specIcons: [Users, Snowflake, ShieldCheck, Briefcase],
    photos: [
      {
        src: '/fotos/1bd9a186-c754-413b-984d-e7d5dc6cb2eb.jpg',
        i18n: {
          PT: {
            alt: 'Chevrolet Spin Azul Marinho - Vista 3/4 traseira e lateral',
            angleLabel: 'Vista 3/4 Lateral',
            hotspots: [
              {
                id: 1,
                x: 20,
                y: 41,
                title: 'Credenciamento Oficial COOP-IGU',
                desc: 'Veículo regularizado para turismo receptivo e travessia oficial Brasil, Argentina e Paraguai.'
              },
              {
                id: 2,
                x: 68,
                y: 44,
                title: 'Registro Legalizado Cadastur',
                desc: 'Empresa autorizada com registro turístico em Foz do Iguaçu para fiscalização rápida nas aduanas.'
              },
              {
                id: 3,
                x: 88,
                y: 52,
                title: 'Porta-Malas Espaçoso',
                desc: 'Capacidade ideal para bagagens de aeroporto ou sacolas das compras no Paraguai e Duty Free.'
              }
            ]
          },
          ES: {
            alt: 'Chevrolet Spin Azul Marino - Vista 3/4 trasera y lateral',
            angleLabel: 'Vista 3/4 Lateral',
            hotspots: [
              {
                id: 1,
                x: 20,
                y: 41,
                title: 'Acreditación Oficial COOP-IGU',
                desc: 'Vehículo habilitado para turismo receptivo y cruce oficial entre Brasil, Argentina y Paraguay.'
              },
              {
                id: 2,
                x: 68,
                y: 44,
                title: 'Registro Legalizado Cadastur',
                desc: 'Empresa autorizada con registro turístico en Foz do Iguaçu para control ágil en aduanas.'
              },
              {
                id: 3,
                x: 88,
                y: 52,
                title: 'Maletero Espacioso',
                desc: 'Capacidad ideal para equipaje de aeropuerto o bolsas de compras en Paraguay y Duty Free.'
              }
            ]
          },
          EN: {
            alt: 'Navy Blue Chevrolet Spin - Rear and side 3/4 view',
            angleLabel: '3/4 Side View',
            hotspots: [
              {
                id: 1,
                x: 20,
                y: 41,
                title: 'Official COOP-IGU Accreditation',
                desc: 'Licensed vehicle authorized for inbound tourism and official crossings across Brazil, Argentina, and Paraguay.'
              },
              {
                id: 2,
                x: 68,
                y: 44,
                title: 'Cadastur Registered Operator',
                desc: 'Officially registered tourism company in Foz do Iguaçu for smooth customs clearance.'
              },
              {
                id: 3,
                x: 88,
                y: 52,
                title: 'Spacious Cargo Trunk',
                desc: 'Generous space for airport luggage or shopping bags from Paraguay and Duty Free.'
              }
            ]
          }
        }
      },
      {
        src: '/fotos/b916343e-dcb7-4c51-992b-60d31596214e.jpg',
        i18n: {
          PT: {
            alt: 'Chevrolet Spin Azul Marinho - Perfil lateral direito',
            angleLabel: 'Perfil Completo',
            hotspots: [
              {
                id: 1,
                x: 63,
                y: 41,
                title: 'Identificação Receptivo & Eventos',
                desc: 'Atendimento pontual na porta do seu hotel, pousada ou aeroporto.'
              },
              {
                id: 2,
                x: 45,
                y: 33,
                title: 'Cabine Confortável & Silenciosa',
                desc: 'Vidros com proteção solar e climatização ajustada para os dias quentes de Foz.'
              }
            ]
          },
          ES: {
            alt: 'Chevrolet Spin Azul Marino - Perfil lateral derecho',
            angleLabel: 'Perfil Completo',
            hotspots: [
              {
                id: 1,
                x: 63,
                y: 41,
                title: 'Identificación Receptivo y Eventos',
                desc: 'Atención puntual en la puerta de tu hotel, posada o aeropuerto.'
              },
              {
                id: 2,
                x: 45,
                y: 33,
                title: 'Cabina Cómoda y Silenciosa',
                desc: 'Vidrios con protección solar y climatización ajustada para los días cálidos de Foz.'
              }
            ]
          },
          EN: {
            alt: 'Navy Blue Chevrolet Spin - Right side profile',
            angleLabel: 'Full Side Profile',
            hotspots: [
              {
                id: 1,
                x: 63,
                y: 41,
                title: 'Inbound Tourism & Events Badge',
                desc: 'Punctual pickup right at the door of your hotel, guesthouse, or airport.'
              },
              {
                id: 2,
                x: 45,
                y: 33,
                title: 'Quiet & Comfortable Cabin',
                desc: 'UV-tinted windows and climate control tuned for warm Foz do Iguaçu days.'
              }
            ]
          }
        }
      }
    ]
  },
  {
    id: 'van',
    capacity: 10,
    basePrice: 300,
    i18n: {
      PT: {
        badge: 'ATÉ 10 PASSAGEIROS',
        name: 'Van Executiva Climatizada',
        subtitle: 'Perfeita para famílias grandes e grupos de até 10 passageiros viajando juntos',
        luggage: 'Bagageiro amplo para o grupo',
        specs: [
          'Até 10 passageiros com conforto',
          'Ar-condicionado de teto central',
          'Porta lateral automática',
          'Frota credenciada COOP-IGU'
        ]
      },
      ES: {
        badge: 'HASTA 10 PASAJEROS',
        name: 'Van Ejecutiva Climatizada',
        subtitle: 'Perfecta para familias grandes y grupos de hasta 10 pasajeros viajando juntos',
        luggage: 'Amplio espacio de equipaje para el grupo',
        specs: [
          'Hasta 10 pasajeros con comodidad',
          'Aire acondicionado central de techo',
          'Puerta lateral automática',
          'Flota acreditada COOP-IGU'
        ]
      },
      EN: {
        badge: 'UP TO 10 PASSENGERS',
        name: 'Executive Air-Conditioned Van',
        subtitle: 'Perfect for large families and groups up to 10 passengers traveling together',
        luggage: 'Large luggage compartment for the whole group',
        specs: [
          'Up to 10 passengers in comfort',
          'Central roof air conditioning',
          'Automatic sliding side door',
          'COOP-IGU licensed fleet'
        ]
      }
    },
    specIcons: [Users, Snowflake, Sparkles, ShieldCheck],
    photos: [
      {
        src: '/fotos/cdb5a88f-2cdf-402d-8be2-8c9e18135dc6.jpg',
        i18n: {
          PT: {
            alt: 'Van Executiva Branca e Laranja - Lado direito com porta automática',
            angleLabel: 'Lado Embarque',
            hotspots: [
              {
                id: 1,
                x: 24,
                y: 16,
                title: 'Ar-Condicionado Central de Teto',
                desc: 'Refrigeração potente distribuída por toda a cabine, do primeiro ao último banco.'
              },
              {
                id: 2,
                x: 34,
                y: 41,
                title: 'Porta Automática',
                desc: 'Embarque e desembarque prático e seguro para crianças, idosos e grupos.'
              },
              {
                id: 3,
                x: 59,
                y: 45,
                title: 'Turismo Receptivo Credenciado',
                desc: 'Veículo vistoriado com seguro de passageiros para toda a Tríplice Fronteira.'
              }
            ]
          },
          ES: {
            alt: 'Van Ejecutiva Blanca y Naranja - Lado derecho con puerta automática',
            angleLabel: 'Lado Embarque',
            hotspots: [
              {
                id: 1,
                x: 24,
                y: 16,
                title: 'Aire Acondicionado Central de Techo',
                desc: 'Refrigeración potente distribuida por toda la cabina, desde el primero hasta el último asiento.'
              },
              {
                id: 2,
                x: 34,
                y: 41,
                title: 'Puerta Automática',
                desc: 'Subida y bajada práctica y segura para niños, adultos mayores y grupos.'
              },
              {
                id: 3,
                x: 59,
                y: 45,
                title: 'Turismo Receptivo Acreditado',
                desc: 'Vehículo inspeccionado con seguro de pasajeros para toda la Triple Frontera.'
              }
            ]
          },
          EN: {
            alt: 'White and Orange Executive Van - Right side with automatic door',
            angleLabel: 'Boarding Side',
            hotspots: [
              {
                id: 1,
                x: 24,
                y: 16,
                title: 'Central Roof Air Conditioning',
                desc: 'High-output cooling distributed evenly from the front row to the rear seats.'
              },
              {
                id: 2,
                x: 34,
                y: 41,
                title: 'Automatic Sliding Door',
                desc: 'Easy, safe boarding and exit for children, seniors, and tour groups.'
              },
              {
                id: 3,
                x: 59,
                y: 45,
                title: 'Licensed Inbound Tourism',
                desc: 'Inspected vehicle with full passenger insurance across the Triple Frontier.'
              }
            ]
          }
        }
      },
      {
        src: '/fotos/68e30948-8cf2-4e6d-86fe-c19bc855f6af.jpg',
        i18n: {
          PT: {
            alt: 'Van Executiva Branca e Laranja - Perfil esquerdo completo',
            angleLabel: 'Perfil Esquerdo',
            hotspots: [
              {
                id: 1,
                x: 31,
                y: 56,
                title: 'Frota Credenciada COOP-IGU',
                desc: 'Identificação visual de fácil reconhecimento nos pontos de encontro e parques.'
              },
              {
                id: 2,
                x: 56,
                y: 42,
                title: 'Salão Amplo para Grupos',
                desc: 'Poltronas reclináveis e espaço interno para viajar com todo o grupo junto.'
              }
            ]
          },
          ES: {
            alt: 'Van Ejecutiva Blanca y Naranja - Perfil izquierdo completo',
            angleLabel: 'Perfil Izquierdo',
            hotspots: [
              {
                id: 1,
                x: 31,
                y: 56,
                title: 'Flota Acreditada COOP-IGU',
                desc: 'Identificación visual fácil de reconocer en puntos de encuentro y parques.'
              },
              {
                id: 2,
                x: 56,
                y: 42,
                title: 'Salón Amplio para Grupos',
                desc: 'Asientos reclinables y gran espacio interior para viajar todo el grupo junto.'
              }
            ]
          },
          EN: {
            alt: 'White and Orange Executive Van - Full left profile',
            angleLabel: 'Left Side Profile',
            hotspots: [
              {
                id: 1,
                x: 31,
                y: 56,
                title: 'COOP-IGU Licensed Fleet',
                desc: 'Easy-to-spot branding at meeting points, hotels, and national parks.'
              },
              {
                id: 2,
                x: 56,
                y: 42,
                title: 'Spacious Group Cabin',
                desc: 'Reclining seats and generous legroom so your entire group travels together.'
              }
            ]
          }
        }
      }
    ]
  }
];

// ============================================================================
// AVALIAÇÕES DE CLIENTES (PT · ES · EN)
// ============================================================================
const REVIEWS = [
  {
    name: 'Mariana & Rodrigo S.',
    rating: 5,
    i18n: {
      PT: {
        origin: 'São Paulo, SP',
        tour: 'Cataratas Brasileiras + Argentinas',
        text: 'A equipe da 2R Turismo foi impecável nos dois dias! Conhecem todos os horários estratégicos das Cataratas e facilitaram demais nossa passagem pela aduana argentina. Carro super limpo e pontualidade britânica.'
      },
      ES: {
        origin: 'São Paulo, Brasil',
        tour: 'Cataratas Brasileñas + Argentinas',
        text: '¡El equipo de 2R Turismo fue impecable los dos días! Conocen todos los horarios estratégicos de las Cataratas y facilitaron muchísimo nuestro cruce por la aduana argentina. Auto impecable y puntualidad total.'
      },
      EN: {
        origin: 'São Paulo, Brazil',
        tour: 'Brazilian + Argentine Falls',
        text: 'The 2R Turismo team was flawless on both days! They know all the best times to visit the Falls and made our Argentine customs crossing effortless. Spotless car and British-level punctuality.'
      }
    }
  },
  {
    name: 'Carlos Eduardo M.',
    rating: 5,
    i18n: {
      PT: {
        origin: 'Curitiba, PR',
        tour: 'City Tour Paraguai (Compras) + Cultura e Fé',
        text: 'Viajamos em 9 pessoas de van. Fez toda diferença ter um receptivo de confiança indicando as lojas certas em Ciudad del Este e cuidando das nossas compras no carro. Recomendo de olhos fechados!'
      },
      ES: {
        origin: 'Curitiba, Brasil',
        tour: 'City Tour Paraguay (Compras) + Cultura y Fe',
        text: 'Viajamos 9 personas en van. Marcó toda la diferencia contar con un receptivo de confianza recomendando las tiendas ideales en Ciudad del Este y cuidando nuestras compras en el vehículo. ¡Los recomiendo a ojos cerrados!'
      },
      EN: {
        origin: 'Curitiba, Brazil',
        tour: 'Paraguay Shopping Tour + Culture & Faith',
        text: 'We traveled as a group of 9 in their van. Having a trustworthy local operator pointing us to the right stores in Ciudad del Este and keeping our purchases safe in the vehicle made all the difference. 100% recommended!'
      }
    }
  },
  {
    name: 'Fernanda Oliveira',
    rating: 5,
    i18n: {
      PT: {
        origin: 'Belo Horizonte, MG',
        tour: 'By Night na Argentina',
        text: 'Atendimento nota 10 desde o primeiro contato no WhatsApp. Nos levaram no Duty Free, na Feirinha de Puerto Iguazú, indicaram um restaurante maravilhoso e ainda nos ajudaram com o Macuco Safári.'
      },
      ES: {
        origin: 'Belo Horizonte, Brasil',
        tour: 'By Night en Argentina',
        text: 'Atención de 10 desde el primer mensaje por WhatsApp. Nos llevaron al Duty Free, a la Feria de Puerto Iguazú, nos recomendaron un restaurante maravilloso y también nos ayudaron con Macuco Safari.'
      },
      EN: {
        origin: 'Belo Horizonte, Brazil',
        tour: 'Argentina By Night',
        text: '10/10 service from our very first WhatsApp message. They took us to Duty Free and the Puerto Iguazú market, recommended an amazing steakhouse, and even helped us arrange Macuco Safari.'
      }
    }
  }
];

// ============================================================================
// PERGUNTAS FREQUENTES (FAQ · PT · ES · EN)
// ============================================================================
const FAQ_SECTION_COPY = {
  PT: {
    eyebrow: 'PERGUNTAS FREQUENTES · TIRE SUAS DÚVIDAS',
    title: 'DÚVIDAS FREQUENTES',
    desc: 'Informações essenciais sobre documentação para atravessar a fronteira, o que está incluso nos passeios, formas de pagamento e reservas.'
  },
  ES: {
    eyebrow: 'PREGUNTAS FRECUENTES · RESUELVE TUS DUDAS',
    title: 'PREGUNTAS FRECUENTES',
    desc: 'Información esencial sobre documentación para cruzar la frontera, qué incluyen los paseos, formas de pago y reservas.'
  },
  EN: {
    eyebrow: 'FREQUENTLY ASKED QUESTIONS · TRAVEL INFO',
    title: 'FREQUENTLY ASKED QUESTIONS',
    desc: 'Essential details on border crossing documents, what is included in our private tours, payment methods, and bookings.'
  }
};

const FAQ_ITEMS = [
  {
    i18n: {
      PT: {
        q: 'Quais documentos preciso para ir à Argentina e ao Paraguai?',
        a: 'RG físico em bom estado (de preferência com menos de 10 anos) ou passaporte válido. A CNH não vale como documento de entrada. Confirme com a nossa equipe antes da viagem.'
      },
      ES: {
        q: '¿Qué documentos necesito para ir a Argentina y Paraguay?',
        a: 'Documento nacional de identidad físico en buen estado (RG con menos de 10 años para brasileños) o pasaporte vigente. La licencia de conducir (CNH) no sirve como documento de ingreso. Confirma con nuestro equipo antes del viaje.'
      },
      EN: {
        q: 'What documents do I need to enter Argentina and Paraguay?',
        a: 'A physical national ID card in good condition (preferably issued less than 10 years ago) or a valid passport. A driver’s license (CNH) is not accepted as an entry document. Confirm with our team before your trip.'
      }
    }
  },
  {
    i18n: {
      PT: {
        q: 'Crianças e adolescentes podem fazer os passeios?',
        a: 'Sim, com documento próprio (RG ou passaporte). Menores de 18 anos sem um dos pais precisam de autorização para cruzar a fronteira. Informe as idades na reserva.'
      },
      ES: {
        q: '¿Los niños y adolescentes pueden hacer los paseos?',
        a: 'Sí, con documento propio (documento de identidad o pasaporte). Los menores de 18 años que viajen sin uno de sus padres necesitan autorización para cruzar la frontera. Informa las edades al reservar.'
      },
      EN: {
        q: 'Can children and teenagers join the tours?',
        a: 'Yes, with their own physical ID card or passport. Minors under 18 traveling without one or both parents require official authorization to cross the border. Please let us know their ages when booking.'
      }
    }
  },
  {
    i18n: {
      PT: {
        q: 'O que está incluso no valor do passeio?',
        a: 'Veículo fechado (Spin até 6 ou Van até 10), transporte privativo e acompanhamento conforme o roteiro. Ingressos e refeições não inclusos, salvo quando indicado.'
      },
      ES: {
        q: '¿Qué está incluido en el valor del paseo?',
        a: 'Vehículo privado (Spin hasta 6 o Van hasta 10 pasajeros), transporte exclusivo y acompañamiento según el itinerario. Entradas y comidas no incluidas, salvo cuando se indique.'
      },
      EN: {
        q: 'What is included in the tour price?',
        a: 'Private vehicle (Spin up to 6 or Van up to 10 passengers), exclusive transport, and accompaniment according to the itinerary. Admission tickets and meals are not included unless specified.'
      }
    }
  },
  {
    i18n: {
      PT: {
        q: 'Quais moedas e formas de pagamento são aceitas na fronteira?',
        a: 'Circulam reais, pesos argentinos e dólares. Com a 2R, Pix à vista ou cartão em até 10x com juros da máquina.'
      },
      ES: {
        q: '¿Qué monedas y formas de pago se aceptan en la frontera?',
        a: 'Circulan reales, pesos argentinos y dólares. Con 2R Turismo, Pix al contado o tarjeta en hasta 10 cuotas (con interés de la terminal).'
      },
      EN: {
        q: 'Which currencies and payment methods are accepted at the border?',
        a: 'Brazilian Reais, Argentine Pesos, and US Dollars all circulate in the border area. With 2R Turismo, you can pay upfront via Pix or by credit card in up to 10 installments (card machine interest applies).'
      }
    }
  },
  {
    i18n: {
      PT: {
        q: 'Quanto tempo leva a travessia de fronteira?',
        a: 'Depende do movimento e do horário. Montamos o roteiro com margem e indicamos o melhor horário de saída.'
      },
      ES: {
        q: '¿Cuánto tiempo lleva el cruce de frontera?',
        a: 'Depende del movimiento y del horario. Armamos el itinerario con margen de tiempo y te indicamos el mejor horario de salida.'
      },
      EN: {
        q: 'How long does the border crossing take?',
        a: 'It depends on traffic and the time of day. We plan your itinerary with buffer time and recommend the best departure schedule.'
      }
    }
  },
  {
    i18n: {
      PT: {
        q: 'Posso remarcar ou cancelar?',
        a: 'Fale com a gente no WhatsApp o quanto antes. As condições são confirmadas na reserva.'
      },
      ES: {
        q: '¿Puedo reprogramar o cancelar?',
        a: 'Escríbenos por WhatsApp lo antes posible. Las condiciones se confirman al momento de la reserva.'
      },
      EN: {
        q: 'Can I reschedule or cancel?',
        a: 'Message us on WhatsApp as early as possible. Rescheduling and cancellation terms are confirmed upon booking.'
      }
    }
  }
];

export default function App() {
  // Estados principais
  const [activeCategory, setActiveCategory] = useState('passeios');
  const [countryFilter, setCountryFilter] = useState('TODOS');
  const [searchQuery, setSearchQuery] = useState('');
  const [lang, setLang] = useState('PT');
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const t = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.PT;

  // Escolha rápida de veículo nos cards ('car' = até 6p | 'van' = até 10p)
  const [cardVehicles, setCardVehicles] = useState({});

  // Estados de Frota Interativa
  const [selectedVehicleId, setSelectedVehicleId] = useState('spin');
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState(1);
  const [groupSize, setGroupSize] = useState(4);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const [imgErrors, setImgErrors] = useState({});

  // Estados de Modais & Carrinho
  const [selectedTourId, setSelectedTourId] = useState(null);
  const [modalVehicleType, setModalVehicleType] = useState('car');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [travelDate, setTravelDate] = useState('');
  const [travelersCount, setTravelersCount] = useState(UI_TRANSLATIONS.PT.cart.defaultTravelers);
  const [travelersEdited, setTravelersEdited] = useState(false);
  const [showReviewsModal, setShowReviewsModal] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [toastMsg, setToastMsg] = useState('');

  // Atualiza título da aba conforme idioma
  useEffect(() => {
    document.title = t.pageTitle;
  }, [t.pageTitle]);

  // Atualiza texto padrão de viajantes no carrinho se ainda não foi editado manualmente
  useEffect(() => {
    if (!travelersEdited) {
      setTravelersCount(t.cart.defaultTravelers);
    }
  }, [t.cart.defaultTravelers, travelersEdited]);

  // Efeito de scroll suave e detecção de barra fixa
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3200);
  };

  // Helper para obter item localizado do catálogo
  const getLocalizedTour = (item) => {
    const loc = item.i18n[lang] || item.i18n.PT;
    return {
      ...item,
      tag: loc.tag,
      title: loc.title,
      duration: loc.duration,
      shortDesc: loc.shortDesc,
      highlights: loc.highlights,
      notes: loc.notes,
      countryLabel: t.catalog.countries[item.country] || item.country,
      docWarningText: item.docWarning ? item.docWarning[lang] || item.docWarning.PT : null
    };
  };

  const selectedTour = useMemo(() => {
    if (!selectedTourId) return null;
    const raw = CATALOG_ITEMS.find((item) => item.id === selectedTourId);
    return raw ? getLocalizedTour(raw) : null;
  }, [selectedTourId, lang]);

  // Filtragem de itens do catálogo (busca tanto no idioma ativo quanto no PT como apoio)
  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOG_ITEMS.filter((item) => {
      const matchCat = item.categories.includes(activeCategory);
      const matchCountry = countryFilter === 'TODOS' || item.country === countryFilter;
      if (!q) return matchCat && matchCountry;

      const locActive = item.i18n[lang] || item.i18n.PT;
      const locPt = item.i18n.PT;
      const matchSearch =
        locActive.title.toLowerCase().includes(q) ||
        locActive.shortDesc.toLowerCase().includes(q) ||
        locPt.title.toLowerCase().includes(q) ||
        locPt.shortDesc.toLowerCase().includes(q);
      return matchCat && matchCountry && matchSearch;
    }).map(getLocalizedTour);
  }, [activeCategory, countryFilter, searchQuery, lang]);

  // Helpers de WhatsApp & Compartilhamento
  const openWhatsApp = (text) => {
    const url = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleShare = async (
    title = t.shareDefaultTitle,
    text = t.shareDefaultText
  ) => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url: shareUrl });
        return;
      } catch {
        // Fallback para clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(`${title} - ${shareUrl}`);
      triggerToast(t.shareCopiedToast);
    } catch {
      triggerToast(t.shareReadyToast);
    }
  };

  const formatBRL = (value) =>
    lang === 'EN'
      ? `R$ ${value.toFixed(2)}`
      : `R$ ${value.toFixed(2).replace('.', ',')}`;

  // Gerenciamento do Carrinho com preços reais e localização dinâmica
  const addToCart = (item, vehicleType = 'car') => {
    const locItem = item.i18n ? getLocalizedTour(item) : item;
    const cartKey = `${item.id}-${vehicleType}`;

    setCart((prev) => {
      const existing = prev.find((c) => c.cartKey === cartKey);
      if (existing) {
        return prev.map((c) => (c.cartKey === cartKey ? { ...c, qty: c.qty + 1 } : c));
      }
      return [
        ...prev,
        {
          cartKey,
          id: item.id,
          vehicleType,
          qty: 1
        }
      ];
    });

    triggerToast(t.addedToCartToast(locItem.title));
  };

  const removeFromCart = (cartKey) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const hydratedCart = useMemo(() => {
    return cart
      .map((entry) => {
        const raw = CATALOG_ITEMS.find((c) => c.id === entry.id);
        if (!raw) return null;
        const loc = getLocalizedTour(raw);
        const useVan = entry.vehicleType === 'van';
        const isConsult =
          raw.consultPrice || (useVan && !raw.perPerson && raw.priceVan === null);

        const price = raw.consultPrice
          ? 0
          : raw.perPerson
          ? raw.priceCar
          : useVan
          ? raw.priceVan || 0
          : raw.priceCar;

        const vehicleLabel = raw.consultPrice
          ? t.cart.vehicleLabels.transferConsult
          : raw.perPerson
          ? t.cart.vehicleLabels.perPerson
          : useVan
          ? raw.priceVan
            ? t.cart.vehicleLabels.vanWithPrice
            : t.cart.vehicleLabels.vanConsult
          : t.cart.vehicleLabels.car;

        return {
          ...entry,
          title: loc.title,
          countryLabel: loc.countryLabel,
          vehicleLabel,
          price,
          isConsult
        };
      })
      .filter(Boolean);
  }, [cart, lang]);

  const cartTotal = useMemo(
    () => hydratedCart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [hydratedCart]
  );

  const hasConsultItems = useMemo(
    () => hydratedCart.some((item) => item.isConsult),
    [hydratedCart]
  );

  const sendCartToWhatsApp = () => {
    if (hydratedCart.length === 0) return;
    const lines = hydratedCart.map((item, idx) => {
      const priceText = item.isConsult
        ? t.catalog.consultPrice
        : `${item.qty}x ${formatBRL(item.price)}`;
      return `${idx + 1}. *${item.title}* (${item.vehicleLabel}) — ${priceText}`;
    });
    const msg = t.whatsapp.cartMessage({
      lines,
      travelDate,
      travelersCount,
      totalFormatted: formatBRL(cartTotal),
      hasConsultItems
    });

    openWhatsApp(msg);
  };

  // Frota selecionada localizada
  const localizedFleet = useMemo(() => {
    return FLEET_DATA.map((vehicle) => {
      const vLoc = vehicle.i18n[lang] || vehicle.i18n.PT;
      return {
        ...vehicle,
        badge: vLoc.badge,
        name: vLoc.name,
        subtitle: vLoc.subtitle,
        luggage: vLoc.luggage,
        specs: vLoc.specs.map((label, idx) => ({
          icon: vehicle.specIcons[idx],
          label
        })),
        photos: vehicle.photos.map((photo) => {
          const pLoc = photo.i18n[lang] || photo.i18n.PT;
          return {
            src: photo.src,
            alt: pLoc.alt,
            angleLabel: pLoc.angleLabel,
            hotspots: pLoc.hotspots
          };
        })
      };
    });
  }, [lang]);

  const currentVehicle =
    localizedFleet.find((v) => v.id === selectedVehicleId) || localizedFleet[0];
  const currentPhoto =
    currentVehicle.photos[selectedPhotoIdx] || currentVehicle.photos[0];

  const handleGroupSliderChange = (val) => {
    const num = Number(val);
    setGroupSize(num);
    if (num > 6 && selectedVehicleId !== 'van') {
      setSelectedVehicleId('van');
      setSelectedPhotoIdx(0);
      setActiveHotspot(1);
    } else if (num <= 6 && selectedVehicleId !== 'spin') {
      setSelectedVehicleId('spin');
      setSelectedPhotoIdx(0);
      setActiveHotspot(1);
    }
  };

  const scrollToSection = (id, category) => {
    if (category) setActiveCategory(category);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#FAF7F2] text-[#162847] font-sans antialiased selection:bg-[#D4A23E] selection:text-white overflow-x-hidden">
      {/* Reset global contra estilos padrão do template Vite + Fontes e Animações */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Oswald:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        html, body, #root {
          width: 100% !important;
          max-width: 100% !important;
          min-height: 100vh;
          margin: 0 !important;
          padding: 0 !important;
          display: block !important;
          text-align: left !important;
          background-color: #FAF7F2 !important;
          overflow-x: hidden;
        }

        .font-display { font-family: 'Oswald', sans-serif; }
        .font-script { font-family: 'Caveat', cursive; }
        body { font-family: 'Plus Jakarta Sans', sans-serif; }

        @keyframes floatParticle {
          0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0.35; }
          50% { transform: translateY(-18px) translateX(8px); opacity: 0.9; }
        }
        .particle {
          animation: floatParticle var(--dur, 6s) ease-in-out infinite;
          animation-delay: var(--delay, 0s);
        }
        .bg-topo-pattern {
          background-image: radial-gradient(#D9CEBE 1px, transparent 1px), radial-gradient(#E5DDD0 1px, #FAF7F2 1px);
          background-size: 40px 40px;
          background-position: 0 0, 20px 20px;
        }
      `}</style>

      {/* ================================================================== */}
      {/* HEADER FIXO EM DUAS LINHAS (IDENTIDADE VISUAL 2R TURISMO)          */}
      {/* ================================================================== */}
      <header
        className={`fixed top-0 left-0 right-0 w-full z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-2'
            : 'bg-white/95 backdrop-blur-sm py-2.5 shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-3">
          {/* Logo Circular 2R Turismo & Credencial */}
          <a
            href="#topo"
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="group-hover:scale-105 transition-transform">
              <BrandLogo
                sizeClass="w-11 h-11 sm:w-12 sm:h-12"
                imgError={logoError}
                onImgError={() => setLogoError(true)}
              />
            </div>

            <div className="leading-none">
              <div className="font-display text-xl sm:text-2xl font-bold text-[#162847] tracking-tight uppercase flex items-center gap-1">
                <span>2R</span>
                <span className="text-[#C88A23]">TURISMO</span>
              </div>
              <div className="text-[9px] font-bold tracking-[0.18em] text-[#8C7A6B] uppercase mt-0.5">
                {t.tagline}
              </div>
            </div>

            <div className="hidden sm:block h-7 w-[1px] bg-stone-200 mx-1" />

            <div className="hidden sm:block leading-tight">
              <div className="text-sm font-extrabold text-[#162847]">
                {t.subtitleTitle}
              </div>
              <div className="text-[10px] font-bold tracking-[0.14em] text-[#B8864B] uppercase">
                {t.subtitleRole}
              </div>
            </div>
          </a>

          {/* Ações Rápidas Direita */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleShare()}
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold tracking-wider text-[#162847] hover:bg-stone-100 transition cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5 text-[#8C7A6B]" />
              {t.shareBtn}
            </button>

            <a
              href={BRAND_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold tracking-wider bg-[#F8EDF2] text-[#A62C63] hover:bg-[#F2DCE6] transition"
            >
              <InstagramIcon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">INSTAGRAM</span>
            </a>

            <button
              onClick={() => openWhatsApp(t.whatsapp.headerGreeting)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold tracking-wider bg-[#F59331] hover:bg-[#E07E1E] text-white shadow-sm hover:shadow transition cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WHATSAPP
            </button>

            {/* Seletor de Idioma */}
            <div className="relative">
              <select
                aria-label={t.langAria}
                value={lang}
                onChange={(e) => {
                  const nextLang = e.target.value;
                  setLang(nextLang);
                  const nextT = UI_TRANSLATIONS[nextLang] || UI_TRANSLATIONS.PT;
                  triggerToast(nextT.langChanged(nextLang));
                }}
                className="appearance-none bg-stone-100 hover:bg-stone-200 text-[#162847] text-xs font-bold pl-3 pr-6 py-2 rounded-full cursor-pointer focus:outline-none"
              >
                <option value="PT">🇧🇷 PT</option>
                <option value="ES">🇦🇷 ES</option>
                <option value="EN">🇺🇸 EN</option>
              </select>
              <Globe className="w-3 h-3 text-stone-500 pointer-events-none absolute right-2 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>

        {/* Barra Flutuante de Categorias (2ª linha centralizada) */}
        <div className="max-w-fit mx-auto mt-2 px-2">
          <nav className="flex items-center gap-1 bg-white border border-stone-200/80 shadow-md rounded-full p-1 overflow-x-auto max-w-[95vw]">
            {[
              { id: 'passeios', label: t.nav.passeios, icon: MapPin },
              { id: 'ingressos', label: t.nav.ingressos, icon: Ticket },
              { id: 'transfers', label: t.nav.transfers, icon: Car },
              { id: 'gastronomia', label: t.nav.gastronomia, icon: Utensils }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => scrollToSection('catalogo', tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#F59331] text-white shadow-sm'
                      : 'text-[#162847] hover:bg-stone-100'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}

            <button
              onClick={() => scrollToSection('frota')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap text-[#162847] hover:bg-stone-100 transition cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#B8864B]" />
              {t.nav.frota}
            </button>

            <button
              onClick={() => scrollToSection('faq')}
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap text-[#162847] hover:bg-stone-100 transition cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5 text-[#B8864B]" />
              {t.nav.faq}
            </button>

            <div className="h-4 w-[1px] bg-stone-200 mx-0.5" />

            <button
              onClick={() => setIsCartOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap text-[#162847] hover:bg-amber-50 transition cursor-pointer relative"
            >
              <ShoppingCart className="w-3.5 h-3.5 text-[#F59331]" />
              <span>{t.nav.carrinho}</span>
              {cart.length > 0 && (
                <span className="ml-0.5 px-1.5 py-0.2 text-[10px] font-extrabold bg-[#162847] text-white rounded-full">
                  {cart.reduce((acc, i) => acc + i.qty, 0)}
                </span>
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* ================================================================== */}
      {/* HERO FULL-BLEED CATARATAS DO IGUAÇU + EMBLEMA 2R TURISMO           */}
      {/* ================================================================== */}
      <section
        id="topo"
        className="w-full relative pt-32 sm:pt-36 pb-16 min-h-[85vh] sm:min-h-[88vh] flex items-center justify-center overflow-hidden bg-[#0E1E2F]"
      >
        <SmartImage
          src="https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=2000&q=85"
          fallbacks={[
            'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2000&q=85',
            'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=2000&q=85'
          ]}
          alt={t.hero.alt}
          className="absolute inset-0 w-full h-full object-cover object-center scale-105 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0E1E2F]/65 via-[#0E1E2F]/45 to-[#0E1E2F]/80" />

        {/* Partículas sutis flutuantes */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[
            { top: '24%', left: '16%', dur: '5s', delay: '0s' },
            { top: '38%', left: '34%', dur: '7s', delay: '1.2s' },
            { top: '52%', left: '22%', dur: '6s', delay: '2.1s' },
            { top: '30%', left: '68%', dur: '8s', delay: '0.5s' },
            { top: '62%', left: '76%', dur: '5.5s', delay: '1.8s' },
            { top: '46%', left: '84%', dur: '6.5s', delay: '2.6s' },
            { top: '70%', left: '45%', dur: '7.5s', delay: '0.9s' }
          ].map((p, idx) => (
            <span
              key={idx}
              style={{
                top: p.top,
                left: p.left,
                '--dur': p.dur,
                '--delay': p.delay
              }}
              className="particle absolute w-1.5 h-1.5 rounded-full bg-white/80 shadow-[0_0_8px_rgba(255,255,255,0.9)]"
            />
          ))}
        </div>

        {/* Conteúdo Central Hero */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white flex flex-col items-center">
          <div className="mb-5 drop-shadow-[0_10px_25px_rgba(0,0,0,0.65)]">
            <BrandLogo
              sizeClass="w-24 h-24 sm:w-28 sm:h-28"
              imgError={logoError}
              onImgError={() => setLogoError(true)}
            />
          </div>

          <p className="text-xs sm:text-sm font-extrabold tracking-[0.28em] uppercase text-[#F3C669] mb-1.5 drop-shadow">
            {t.hero.eyebrow}
          </p>

          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight uppercase leading-[0.95] drop-shadow-lg">
            {t.hero.title}
          </h1>

          <p className="text-xl sm:text-3xl font-medium text-white/95 mt-2 drop-shadow">
            {t.hero.subtitle}
          </p>

          <p className="text-sm sm:text-base text-white/90 max-w-xl mx-auto mt-4 font-medium drop-shadow">
            {t.hero.lead}
          </p>

          {/* Selos de Confiança + Parcelamento */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-white/25 text-xs font-semibold text-white/95">
              <BadgeCheck className="w-4 h-4 text-[#F3C669]" />
              <span>Cadastur & COOP-IGU</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-white/25 text-xs font-semibold text-white/95">
              <CreditCard className="w-4 h-4 text-[#F3C669]" />
              <span>{t.hero.installmentsBadge}</span>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => scrollToSection('catalogo', 'passeios')}
              className="px-6 py-3 rounded-full bg-[#F59331] hover:bg-[#E07E1E] text-white text-xs sm:text-sm font-extrabold tracking-wider uppercase shadow-lg hover:shadow-xl transition cursor-pointer"
            >
              {t.hero.ctaTours}
            </button>
            <button
              onClick={() => scrollToSection('frota')}
              className="px-6 py-3 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/40 text-white text-xs sm:text-sm font-extrabold tracking-wider uppercase transition cursor-pointer"
            >
              {t.hero.ctaFleet}
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* SEÇÃO: NOSSOS PASSEIOS & CATÁLOGO                                  */}
      {/* ================================================================== */}
      <section id="catalogo" className="w-full py-16 sm:py-20 bg-topo-pattern relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-extrabold tracking-[0.22em] text-[#B8864B] uppercase mb-1.5">
                {t.catalog.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#162847] uppercase tracking-tight">
                {t.catalog.titles[activeCategory]}
              </h2>
              <p className="text-sm sm:text-base text-stone-600 max-w-2xl mt-2 leading-relaxed">
                {t.catalog.descBeforeCar}
                <strong>{t.catalog.descCarBold}</strong>
                {t.catalog.descBetween}
                <strong>{t.catalog.descVanBold}</strong>
                {t.catalog.descAfterVan}
                <strong>{t.catalog.descInstallmentsBold}</strong>.
              </p>
            </div>

            {/* Filtros por País + Busca */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <div className="inline-flex bg-white p-1 rounded-full border border-stone-200 shadow-xs">
                {['TODOS', 'BRASIL', 'ARGENTINA', 'PARAGUAI'].map((pais) => (
                  <button
                    key={pais}
                    onClick={() => setCountryFilter(pais)}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-extrabold tracking-wider transition cursor-pointer ${
                      countryFilter === pais
                        ? 'bg-[#162847] text-white'
                        : 'text-stone-600 hover:text-[#162847]'
                    }`}
                  >
                    {t.catalog.countries[pais]}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.catalog.searchPlaceholder}
                  className="w-full sm:w-48 pl-9 pr-4 py-2 rounded-full bg-white border border-stone-200 text-xs font-medium text-[#162847] placeholder:text-stone-400 focus:outline-none focus:border-[#F59331]"
                />
              </div>
            </div>
          </div>

          {/* Grid de Cards */}
          {filteredItems.length === 0 ? (
            <div className="bg-white rounded-2xl p-10 text-center border border-stone-200">
              <p className="text-stone-600 font-medium">{t.catalog.emptyText}</p>
              <button
                onClick={() => {
                  setCountryFilter('TODOS');
                  setSearchQuery('');
                }}
                className="mt-3 px-4 py-2 rounded-full bg-[#F59331] text-white text-xs font-bold cursor-pointer"
              >
                {t.catalog.clearFilters}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => {
                const selectedType = cardVehicles[item.id] || 'car';
                const hasVanPrice =
                  !item.perPerson && !item.consultPrice && item.priceVan !== null;
                const activePrice =
                  selectedType === 'van' && hasVanPrice ? item.priceVan : item.priceCar;

                return (
                  <article
                    key={item.id}
                    className="bg-white rounded-2xl overflow-hidden border border-stone-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
                  >
                    <div className="relative h-56 overflow-hidden bg-stone-200">
                      <SmartImage
                        src={item.image}
                        fallbacks={item.fallbackImages}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0E1E2F]/90 via-[#0E1E2F]/25 to-transparent" />

                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-1.5">
                        <div className="flex items-center gap-1.5">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 text-[#162847] text-[10px] font-extrabold tracking-wider shadow-xs">
                            <span>{item.countryFlag}</span>
                            {item.countryLabel}
                          </span>
                          <span className="px-2.5 py-1 rounded-full backdrop-blur-xs bg-[#162847]/85 text-white text-[10px] font-extrabold tracking-wider">
                            {item.tag}
                          </span>
                        </div>

                        <button
                          onClick={() => {
                            setSelectedTourId(item.id);
                            setModalVehicleType(selectedType);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 hover:bg-[#F59331] text-[#162847] hover:text-white text-[10px] font-extrabold tracking-wider shadow-xs transition cursor-pointer"
                        >
                          <Search className="w-3 h-3" />
                          {t.catalog.detailsBtn}
                        </button>
                      </div>

                      <h3 className="absolute bottom-3 left-4 right-4 font-display text-lg sm:text-xl font-bold text-white uppercase tracking-tight leading-snug drop-shadow">
                        {item.title}
                      </h3>
                    </div>

                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-xs text-stone-600 line-clamp-2 mb-3 leading-relaxed">
                          {item.shortDesc}
                        </p>

                        {/* Seletor rápido Carro até 6p / Van até 10p no próprio card */}
                        {hasVanPrice && (
                          <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#FAF7F2] border border-stone-200/80 mb-3">
                            <button
                              type="button"
                              onClick={() =>
                                setCardVehicles((prev) => ({ ...prev, [item.id]: 'car' }))
                              }
                              className={`py-1.5 px-2 rounded-lg text-[11px] font-extrabold transition cursor-pointer ${
                                selectedType === 'car'
                                  ? 'bg-[#162847] text-white shadow-2xs'
                                  : 'text-stone-600 hover:text-[#162847]'
                              }`}
                            >
                              {t.catalog.carPill}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setCardVehicles((prev) => ({ ...prev, [item.id]: 'van' }))
                              }
                              className={`py-1.5 px-2 rounded-lg text-[11px] font-extrabold transition cursor-pointer ${
                                selectedType === 'van'
                                  ? 'bg-[#162847] text-white shadow-2xs'
                                  : 'text-stone-600 hover:text-[#162847]'
                              }`}
                            >
                              {t.catalog.vanPill}
                            </button>
                          </div>
                        )}

                        <div className="flex items-end justify-between border-t border-b border-stone-100 py-3 mb-3.5">
                          <div>
                            {item.consultPrice ? (
                              <>
                                <span className="block text-[10px] font-bold tracking-wider text-stone-400 uppercase">
                                  {t.catalog.vehicleRateLabel}
                                </span>
                                <span className="text-xl font-extrabold text-[#162847]">
                                  {t.catalog.consultPrice}
                                </span>
                              </>
                            ) : (
                              <>
                                <span className="block text-[10px] font-bold tracking-wider text-stone-400 uppercase">
                                  {item.perPerson
                                    ? `${t.catalog.ticketPerPersonLabel}${
                                        item.startingFrom
                                          ? lang === 'EN'
                                            ? ' · FROM'
                                            : lang === 'ES'
                                            ? ' · DESDE'
                                            : ' · A PARTIR DE'
                                          : ''
                                      }`
                                    : selectedType === 'van' && hasVanPrice
                                    ? t.catalog.vanUpTo10Label
                                    : t.catalog.carUpTo6Label}
                                </span>
                                <span className="text-xl sm:text-2xl font-extrabold text-[#162847]">
                                  {formatBRL(activePrice)}
                                </span>
                              </>
                            )}
                          </div>

                          <div className="text-right text-[11px] text-stone-500 leading-tight">
                            {item.consultPrice ? (
                              <>
                                <span className="block font-semibold text-stone-700">
                                  {t.catalog.seats6or10}
                                </span>
                                <span>{t.catalog.noPerPersonCharge}</span>
                              </>
                            ) : item.perPerson ? (
                              <>
                                <span className="block font-semibold text-stone-700">
                                  {t.catalog.ticketIncluded}
                                </span>
                                <span>{t.catalog.parkHoursShort}</span>
                              </>
                            ) : (
                              <>
                                <span className="block font-semibold text-stone-700">
                                  {t.catalog.vehicleFlatNote}
                                </span>
                                <span>{t.catalog.upTo10xShort}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              handleShare(
                                `${item.title} - ${BRAND_CONFIG.name}`,
                                item.consultPrice
                                  ? `${item.title} · ${BRAND_CONFIG.name}`
                                  : `${item.title} (${formatBRL(activePrice)}) · ${BRAND_CONFIG.name}`
                              )
                            }
                            title={t.catalog.shareTourTitle}
                            className="w-10 h-10 rounded-full border border-stone-200 hover:border-[#162847] flex items-center justify-center text-[#162847] transition shrink-0 cursor-pointer"
                          >
                            <Share2 className="w-4 h-4" />
                          </button>

                          <button
                            onClick={() => {
                              const vehicleText = item.consultPrice
                                ? ''
                                : item.perPerson
                                ? ` (${t.cart.vehicleLabels.perPerson} · ${formatBRL(activePrice)})`
                                : selectedType === 'van' && hasVanPrice
                                ? lang === 'PT'
                                  ? ` na Van por ${formatBRL(activePrice)}`
                                  : ` (${t.cart.vehicleLabels.vanWithPrice} - ${formatBRL(activePrice)})`
                                : lang === 'PT'
                                ? ` na Spin por ${formatBRL(activePrice)}`
                                : ` (${t.cart.vehicleLabels.car} - ${formatBRL(activePrice)})`;
                              openWhatsApp(t.whatsapp.cardBook(item.title, vehicleText));
                            }}
                            className="flex-1 h-10 px-4 rounded-full bg-[#F59331] hover:bg-[#E07E1E] text-white text-[11px] font-extrabold tracking-wider uppercase inline-flex items-center justify-center gap-1.5 shadow-xs transition cursor-pointer"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            {item.consultPrice
                              ? t.catalog.consultValuesBtn
                              : t.catalog.bookWhatsappBtn}
                          </button>
                        </div>

                        <button
                          onClick={() => addToCart(item, selectedType)}
                          className="w-full h-9 rounded-full border border-stone-200 hover:border-[#162847] hover:bg-stone-50 text-[#162847] text-[11px] font-extrabold tracking-wider uppercase inline-flex items-center justify-center gap-1 transition cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          {t.catalog.addToCartBtn}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          <div className="mt-8 bg-white/90 border border-stone-200/90 rounded-xl px-5 py-3.5 text-xs text-stone-600 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-2xs">
            <span>
              <strong>{t.catalog.bannerBold}</strong>
              {t.catalog.bannerText}
            </span>
            <span className="font-bold text-[#162847] shrink-0">
              {t.catalog.bannerInstallments}
            </span>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* SEÇÃO INTERATIVA: NOSSA FROTA PRIVATIVA (VEÍCULOS 6 E 10 LUGARES)  */}
      {/* ================================================================== */}
      <section
        id="frota"
        className="w-full py-16 sm:py-20 bg-white border-t border-b border-stone-200/80"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-extrabold tracking-[0.22em] text-[#B8864B] uppercase mb-1.5">
                {t.fleet.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#162847] uppercase tracking-tight">
                {t.fleet.title}
              </h2>
              <p className="text-sm sm:text-base text-stone-600 max-w-2xl mt-2">
                {t.fleet.desc}
              </p>
            </div>

            <div className="inline-flex bg-[#FAF7F2] p-1.5 rounded-full border border-stone-200 self-start">
              {localizedFleet.map((vehicle) => {
                const active = vehicle.id === selectedVehicleId;
                return (
                  <button
                    key={vehicle.id}
                    onClick={() => {
                      setSelectedVehicleId(vehicle.id);
                      setSelectedPhotoIdx(0);
                      setActiveHotspot(1);
                    }}
                    className={`px-4 py-2 rounded-full text-xs font-extrabold transition cursor-pointer ${
                      active
                        ? 'bg-[#162847] text-white shadow-sm'
                        : 'text-stone-600 hover:text-[#162847]'
                    }`}
                  >
                    {vehicle.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Galeria Interativa com Hotspots */}
            <div className="lg:col-span-7 space-y-4">
              <div className="relative rounded-2xl overflow-hidden bg-[#162847] border border-stone-200 shadow-lg aspect-[4/3] group">
                {!imgErrors[currentPhoto.src] ? (
                  <img
                    src={currentPhoto.src}
                    alt={currentPhoto.alt}
                    onError={() =>
                      setImgErrors((prev) => ({ ...prev, [currentPhoto.src]: true }))
                    }
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-white bg-gradient-to-br from-[#162847] to-[#27467A]">
                    <Car className="w-14 h-14 text-[#F59331] mb-3" />
                    <p className="font-display text-2xl uppercase">
                      {currentVehicle.name}
                    </p>
                    <p className="text-xs text-white/80 max-w-md mt-2">
                      {t.fleet.missingPhotoHint}{' '}
                      <code className="px-2 py-0.5 rounded bg-black/30 text-[#F59331] font-mono">
                        public{currentPhoto.src}
                      </code>
                    </p>
                  </div>
                )}

                <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#162847]/90 backdrop-blur-xs text-white text-[11px] font-extrabold tracking-wider">
                  {currentVehicle.badge} · {currentPhoto.angleLabel}
                </div>

                <button
                  onClick={() => setLightboxPhoto(currentPhoto)}
                  title={t.fleet.zoomTitle}
                  className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 hover:bg-[#F59331] text-[#162847] hover:text-white flex items-center justify-center shadow transition cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>

                {currentPhoto.hotspots.map((spot) => {
                  const isSelected = activeHotspot === spot.id;
                  return (
                    <button
                      key={spot.id}
                      onClick={() => setActiveHotspot(spot.id)}
                      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                      className={`-translate-x-1/2 -translate-y-1/2 absolute w-8 h-8 rounded-full font-extrabold text-xs flex items-center justify-center transition-all cursor-pointer shadow-lg ${
                        isSelected
                          ? 'bg-[#F59331] text-white scale-115 ring-4 ring-white'
                          : 'bg-[#162847]/90 text-white hover:bg-[#F59331] ring-2 ring-white/80'
                      }`}
                    >
                      {spot.id}
                    </button>
                  );
                })}

                <div className="absolute bottom-3.5 right-3.5 flex items-center gap-1.5">
                  <button
                    onClick={() => {
                      setSelectedPhotoIdx((prev) =>
                        prev === 0 ? currentVehicle.photos.length - 1 : prev - 1
                      );
                      setActiveHotspot(1);
                    }}
                    className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#162847] flex items-center justify-center shadow cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      setSelectedPhotoIdx((prev) =>
                        prev === currentVehicle.photos.length - 1 ? 0 : prev + 1
                      );
                      setActiveHotspot(1);
                    }}
                    className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#162847] flex items-center justify-center shadow cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Cartão do Hotspot Ativo + Miniaturas */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-[#FAF7F2] p-4 rounded-2xl border border-stone-200/80">
                <div className="flex-1">
                  {(() => {
                    const spot =
                      currentPhoto.hotspots.find((h) => h.id === activeHotspot) ||
                      currentPhoto.hotspots[0];
                    return (
                      <div>
                        <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#F59331] uppercase">
                          <span className="w-5 h-5 rounded-full bg-[#F59331] text-white inline-flex items-center justify-center text-[10px]">
                            {spot.id}
                          </span>
                          {spot.title}
                        </div>
                        <p className="text-xs sm:text-sm text-stone-600 mt-1">
                          {spot.desc}
                        </p>
                      </div>
                    );
                  })()}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {currentVehicle.photos.map((photo, idx) => (
                    <button
                      key={photo.src}
                      onClick={() => {
                        setSelectedPhotoIdx(idx);
                        setActiveHotspot(1);
                      }}
                      className={`px-3 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                        selectedPhotoIdx === idx
                          ? 'bg-[#162847] text-white border-[#162847]'
                          : 'bg-white text-[#162847] border-stone-200 hover:border-[#F59331]'
                      }`}
                    >
                      {t.fleet.photoLabel} {idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Painel de Especificações & Simulador de Grupo (1 a 10 pessoas) */}
            <div className="lg:col-span-5 bg-[#FAF7F2] rounded-2xl p-6 border border-stone-200/90 space-y-6">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#F59331]/15 text-[#D96B14] text-[11px] font-extrabold tracking-wider uppercase">
                  {currentVehicle.badge}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#162847] uppercase mt-2">
                  {currentVehicle.name}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 mt-1">
                  {currentVehicle.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {currentVehicle.specs.map((spec, idx) => {
                  const Icon = spec.icon;
                  return (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 bg-white p-3 rounded-xl border border-stone-200/70"
                    >
                      <Icon className="w-4 h-4 text-[#F59331] shrink-0" />
                      <span className="text-xs font-semibold text-[#162847]">
                        {spec.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Simulador de Passageiros (1 a 10) */}
              <div className="bg-white p-4 rounded-xl border border-stone-200 space-y-3">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="group-slider"
                    className="text-xs font-extrabold uppercase tracking-wider text-[#162847]"
                  >
                    {t.fleet.simulatorLabel}
                  </label>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#162847] text-white text-xs font-extrabold">
                    {groupSize}{' '}
                    {groupSize === 1 ? t.fleet.personSingular : t.fleet.personPlural}
                  </span>
                </div>

                <input
                  id="group-slider"
                  type="range"
                  min="1"
                  max="10"
                  value={groupSize}
                  onChange={(e) => handleGroupSliderChange(e.target.value)}
                  className="w-full accent-[#F59331] cursor-pointer"
                />

                <div className="flex justify-between text-[10px] font-bold text-stone-400">
                  <span>1 {t.fleet.personSingular}</span>
                  <span>{t.fleet.sliderMid}</span>
                  <span>{t.fleet.sliderMax}</span>
                </div>

                <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-xs">
                  <span className="text-stone-500">
                    {t.fleet.estimatedSplit(groupSize <= 6 ? 'R$ 250' : 'R$ 300')}
                  </span>
                  <span className="font-extrabold text-[#162847] text-sm">
                    {formatBRL((groupSize <= 6 ? 250 : 300) / groupSize)}
                  </span>
                </div>
              </div>

              <button
                onClick={() =>
                  openWhatsApp(t.whatsapp.quoteFleet(groupSize, currentVehicle.name))
                }
                className="w-full py-3.5 px-5 rounded-full bg-[#F59331] hover:bg-[#E07E1E] text-white text-xs font-extrabold tracking-wider uppercase flex items-center justify-center gap-2 shadow-md transition cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                {t.fleet.quoteBtn(currentVehicle.name, groupSize)}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* SEÇÃO: PERGUNTAS FREQUENTES (FAQ)                                  */}
      {/* ================================================================== */}
      <section id="faq" className="w-full py-16 sm:py-20 bg-[#FAF7F2] border-b border-stone-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-xs font-extrabold tracking-[0.22em] text-[#B8864B] uppercase mb-1.5">
              {(FAQ_SECTION_COPY[lang] || FAQ_SECTION_COPY.PT).eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#162847] uppercase tracking-tight">
              {(FAQ_SECTION_COPY[lang] || FAQ_SECTION_COPY.PT).title}
            </h2>
            <p className="text-sm sm:text-base text-stone-600 max-w-2xl mx-auto mt-2">
              {(FAQ_SECTION_COPY[lang] || FAQ_SECTION_COPY.PT).desc}
            </p>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const fLoc = item.i18n[lang] || item.i18n.PT;
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-stone-200/90 shadow-2xs overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-stone-50/70 transition cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-extrabold text-[#162847]">
                      {fLoc.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#F59331] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-stone-100">
                      {fLoc.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* SEÇÃO: ATENDIMENTO PERSONALIZADO (AZUL MARINHO + PARTÍCULAS)       */}
      {/* ================================================================== */}
      <section className="w-full relative bg-[#162847] text-white py-16 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          {[
            { top: '20%', left: '12%', dur: '6s', delay: '0s' },
            { top: '65%', left: '28%', dur: '7s', delay: '1.5s' },
            { top: '30%', left: '54%', dur: '5.5s', delay: '0.7s' },
            { top: '72%', left: '82%', dur: '6.5s', delay: '2s' }
          ].map((p, i) => (
            <span
              key={i}
              style={{
                top: p.top,
                left: p.left,
                '--dur': p.dur,
                '--delay': p.delay
              }}
              className="particle absolute w-1 h-1 rounded-full bg-white/60"
            />
          ))}
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 text-left">
            <p className="text-xs font-extrabold tracking-[0.22em] text-[#F59331] uppercase mb-2">
              {t.customService.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase leading-[1.05]">
              {t.customService.title}
            </h2>
            <p className="text-sm sm:text-base text-white/80 max-w-lg mt-3 leading-relaxed">
              {t.customService.desc}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            <button
              onClick={() => openWhatsApp(t.whatsapp.planGreeting)}
              className="w-full py-3.5 px-6 rounded-full bg-[#F59331] hover:bg-[#E07E1E] text-white text-xs font-extrabold tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg transition cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              WHATSAPP {BRAND_CONFIG.whatsappDisplay}
            </button>

            <a
              href={`tel:${BRAND_CONFIG.phoneNumber}`}
              className="w-full py-3 px-6 rounded-full border border-white/30 hover:border-white hover:bg-white/10 text-white text-xs font-extrabold tracking-wider uppercase flex items-center justify-center gap-2 transition"
            >
              <Phone className="w-4 h-4 text-[#F59331]" />
              TELEFONE {BRAND_CONFIG.phoneDisplay}
            </a>

            <a
              href={BRAND_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-6 rounded-full border border-white/30 hover:border-white hover:bg-white/10 text-white text-xs font-extrabold tracking-wider uppercase flex items-center justify-center gap-2 transition"
            >
              <InstagramIcon className="w-4 h-4" />
              INSTAGRAM {BRAND_CONFIG.instagramHandle.toUpperCase()}
            </a>

            <button
              onClick={() => handleShare(t.shareDefaultTitle, t.shareCardText)}
              className="w-full py-3.5 px-6 rounded-full border border-white/30 hover:border-white hover:bg-white/10 text-white text-xs font-extrabold tracking-wider uppercase flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              {t.customService.shareCardBtn}
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* CARD AVALIAÇÕES NO GOOGLE + RODAPÉ COM LOGO 2R TURISMO             */}
      {/* ================================================================== */}
      <footer className="w-full bg-[#FAF7F2] pt-14 sm:pt-16 pb-12 px-4 sm:px-6 relative">
        <div className="max-w-5xl mx-auto relative z-20">
          <div className="rounded-2xl bg-gradient-to-r from-[#285272] via-[#316388] to-[#3B739C] text-white p-6 sm:p-8 shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4 text-left">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0 shadow-md">
                <span className="font-extrabold text-2xl bg-gradient-to-tr from-[#4285F4] via-[#EA4335] to-[#FBBC05] bg-clip-text text-transparent">
                  G
                </span>
              </div>

              <div className="text-left">
                <p className="text-[10px] font-extrabold tracking-[0.2em] text-white/80 uppercase">
                  {t.footer.googleEyebrow}
                </p>
                <h3 className="text-lg sm:text-xl font-extrabold mt-0.5">
                  {t.footer.googleHeadline}
                </h3>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <span className="text-base font-extrabold">{t.footer.ratingValue}</span>
                  <div className="flex text-[#FBBF24]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <button
                    onClick={() => setShowReviewsModal(true)}
                    className="text-xs font-bold underline hover:text-amber-200 cursor-pointer"
                  >
                    {t.footer.reviewsCount}
                  </button>
                  <span className="text-xs text-white/80">{t.footer.agencyLabel}</span>
                </div>
                <p className="text-xs text-white/85 max-w-xl mt-2 leading-relaxed">
                  {t.footer.googleBody}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 w-full lg:w-auto shrink-0">
              <a
                href={BRAND_CONFIG.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-[#F59331] hover:bg-[#E07E1E] text-white text-xs font-extrabold tracking-wider uppercase text-center shadow transition"
              >
                {t.footer.rateGoogleBtn}
              </a>
              <button
                onClick={() => setShowReviewsModal(true)}
                className="px-5 py-2.5 rounded-full border border-white/40 hover:bg-white/15 text-white text-xs font-extrabold tracking-wider uppercase text-center transition cursor-pointer"
              >
                {t.footer.viewReviewsBtn}
              </button>
            </div>
          </div>

          <div className="mt-8 pt-4 text-center text-[11px] text-stone-500 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5">
            <span className="inline-flex items-center gap-2 font-bold text-[#162847]">
              <BrandLogo
                sizeClass="w-6 h-6"
                imgError={logoError}
                onImgError={() => setLogoError(true)}
              />
              {BRAND_CONFIG.name} · {t.tagline}
            </span>
            <span>·</span>
            <span>{t.subtitleRole}</span>
            <span>·</span>
            <a
              href="https://cadastur.turismo.gov.br/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F59331] underline"
            >
              {t.footer.checkCadastur}
            </a>
            <span>·</span>
            <span>{t.footer.location}</span>
            <span>·</span>
            <button
              onClick={() => triggerToast(t.cookieToast)}
              className="hover:text-[#F59331] underline cursor-pointer"
            >
              {t.footer.cookiePrefs}
            </button>
          </div>
        </div>
      </footer>

      {/* ================================================================== */}
      {/* MODAL DE INFORMAÇÕES COMPLETAS DO PASSEIO                          */}
      {/* ================================================================== */}
      {selectedTour && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedTourId(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52">
              <SmartImage
                src={selectedTour.image}
                fallbacks={selectedTour.fallbackImages}
                alt={selectedTour.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#162847] via-transparent to-black/30" />
              <button
                onClick={() => setSelectedTourId(null)}
                className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 text-[#162847] flex items-center justify-center hover:bg-[#F59331] hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="text-[11px] font-extrabold tracking-widest uppercase text-[#F59331] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {selectedTour.countryFlag} {selectedTour.countryLabel} · {selectedTour.duration}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase mt-0.5">
                  {selectedTour.title}
                </h3>
              </div>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-sm text-stone-600 leading-relaxed">
                {selectedTour.shortDesc}
              </p>

              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#162847] mb-2">
                  {t.tourModal.detailsHeading}
                </h4>
                <ul className="space-y-2">
                  {selectedTour.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs text-stone-700 leading-relaxed"
                    >
                      <Check className="w-4 h-4 text-[#F59331] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Aviso Obrigatório de Documentação Argentina */}
              {selectedTour.docWarningText && (
                <div className="bg-amber-50 border border-amber-300/90 rounded-2xl p-3.5 flex items-start gap-2.5 text-xs text-amber-950 leading-relaxed">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-extrabold uppercase tracking-wider text-[11px] text-amber-900 mb-0.5">
                      {t.tourModal.docHeading}
                    </strong>
                    {selectedTour.docWarningText}
                  </div>
                </div>
              )}

              {/* Seleção de Veículo (Carro até 6p / Van até 10p) */}
              {!selectedTour.perPerson && !selectedTour.consultPrice && (
                <div className="bg-[#FAF7F2] p-3.5 rounded-2xl border border-stone-200">
                  <span className="block text-[11px] font-extrabold uppercase tracking-wider text-stone-500 mb-2">
                    {t.tourModal.selectVehicleHeading}
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setModalVehicleType('car')}
                      className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                        modalVehicleType === 'car'
                          ? 'bg-[#162847] text-white border-[#162847]'
                          : 'bg-white text-[#162847] border-stone-200'
                      }`}
                    >
                      <div className="text-xs font-extrabold">{t.tourModal.carOption}</div>
                      <div className="text-sm font-bold text-[#F59331] mt-0.5">
                        {formatBRL(selectedTour.priceCar)}
                      </div>
                    </button>

                    <button
                      onClick={() => setModalVehicleType('van')}
                      className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                        modalVehicleType === 'van'
                          ? 'bg-[#162847] text-white border-[#162847]'
                          : 'bg-white text-[#162847] border-stone-200'
                      }`}
                    >
                      <div className="text-xs font-extrabold">{t.tourModal.vanOption}</div>
                      <div className="text-sm font-bold text-[#F59331] mt-0.5">
                        {selectedTour.priceVan
                          ? formatBRL(selectedTour.priceVan)
                          : t.catalog.consultPrice}
                      </div>
                    </button>
                  </div>
                </div>
              )}

              <p className="text-[11px] text-stone-500 flex items-start gap-1.5 leading-relaxed">
                <Info className="w-3.5 h-3.5 text-[#B8864B] shrink-0 mt-0.5" />
                <span>{selectedTour.notes}</span>
              </p>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <button
                  onClick={() => {
                    addToCart(selectedTour, modalVehicleType);
                    setSelectedTourId(null);
                  }}
                  className="flex-1 py-3 px-4 rounded-full border border-[#162847] text-[#162847] hover:bg-stone-100 text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                >
                  {t.tourModal.addToCart}
                </button>
                <button
                  onClick={() => {
                    const chosenLabel = selectedTour.consultPrice
                      ? t.cart.vehicleLabels.transferConsult
                      : selectedTour.perPerson
                      ? `${t.cart.vehicleLabels.perPerson} (${formatBRL(selectedTour.priceCar)})`
                      : modalVehicleType === 'van'
                      ? selectedTour.priceVan
                        ? `${t.tourModal.vanOption} (${formatBRL(selectedTour.priceVan)})`
                        : t.tourModal.vanOption
                      : `${t.tourModal.carOption} (${formatBRL(selectedTour.priceCar)})`;
                    openWhatsApp(t.whatsapp.modalBook(selectedTour.title, chosenLabel));
                  }}
                  className="flex-1 py-3 px-4 rounded-full bg-[#F59331] hover:bg-[#E07E1E] text-white text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  {t.tourModal.bookWhatsapp}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* DRAWER LATERAL DO CARRINHO DE ROTEIRO                              */}
      {/* ================================================================== */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end"
          onClick={() => setIsCartOpen(false)}
        >
          <div
            className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-5 border-b border-stone-200 flex items-center justify-between bg-[#162847] text-white">
              <div className="flex items-center gap-2.5">
                <BrandLogo
                  sizeClass="w-8 h-8"
                  imgError={logoError}
                  onImgError={() => setLogoError(true)}
                />
                <h3 className="font-display text-xl font-bold uppercase">
                  {t.cart.title}
                </h3>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {hydratedCart.length === 0 ? (
                <div className="text-center py-14 space-y-3">
                  <ShoppingCart className="w-12 h-12 text-stone-300 mx-auto" />
                  <p className="text-sm font-bold text-[#162847]">
                    {t.cart.emptyTitle}
                  </p>
                  <p className="text-xs text-stone-500 max-w-xs mx-auto">
                    {t.cart.emptyDesc}
                  </p>
                </div>
              ) : (
                <>
                  {hydratedCart.map((item) => (
                    <div
                      key={item.cartKey}
                      className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-stone-200 flex items-start justify-between gap-3"
                    >
                      <div>
                        <span className="text-[10px] font-extrabold text-[#B8864B] uppercase">
                          {item.countryLabel} · {item.vehicleLabel}
                        </span>
                        <h4 className="text-xs font-extrabold text-[#162847] mt-0.5">
                          {item.title}
                        </h4>
                        <p className="text-sm font-extrabold text-[#F59331] mt-1">
                          {item.isConsult
                            ? t.catalog.consultPrice
                            : `${item.qty}x ${formatBRL(item.price)}`}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.cartKey)}
                        className="p-1.5 text-stone-400 hover:text-red-600 transition cursor-pointer"
                        title={t.cart.removeItemTitle}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}

                  <div className="pt-3 border-t border-stone-200 space-y-3">
                    <div>
                      <label className="block text-[11px] font-extrabold uppercase text-stone-500 mb-1">
                        {t.cart.travelDateLabel}
                      </label>
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="date"
                          value={travelDate}
                          onChange={(e) => setTravelDate(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 rounded-xl border border-stone-200 text-xs font-semibold text-[#162847]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-extrabold uppercase text-stone-500 mb-1">
                        {t.cart.travelersCountLabel}
                      </label>
                      <input
                        type="text"
                        value={travelersCount}
                        onChange={(e) => {
                          setTravelersCount(e.target.value);
                          setTravelersEdited(true);
                        }}
                        placeholder={t.cart.travelersPlaceholder}
                        className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs font-semibold text-[#162847]"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>

            {hydratedCart.length > 0 && (
              <div className="p-5 border-t border-stone-200 bg-[#FAF7F2] space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-stone-500 uppercase block">
                      {t.cart.estimatedTotal}
                    </span>
                    <span className="text-[10px] font-semibold text-[#B8864B]">
                      {t.cart.installmentsNote}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-extrabold text-[#162847] block">
                      {formatBRL(cartTotal)}
                    </span>
                    {hasConsultItems && (
                      <span className="text-[10px] font-semibold text-stone-500">
                        {t.cart.plusConsult}
                      </span>
                    )}
                  </div>
                </div>
                <button
                  onClick={sendCartToWhatsApp}
                  className="w-full py-3.5 px-5 rounded-full bg-[#F59331] hover:bg-[#E07E1E] text-white text-xs font-extrabold tracking-wider uppercase flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  {t.cart.sendWhatsappBtn}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* MODAL DE AVALIAÇÕES GOOGLE                                         */}
      {/* ================================================================== */}
      {showReviewsModal && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowReviewsModal(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-7 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-stone-100 pb-4">
              <div>
                <div className="flex items-center gap-1.5 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                  <span className="text-xs font-extrabold text-[#162847] ml-1">
                    {t.reviewsModal.googleBadge}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#162847] uppercase mt-1">
                  {t.reviewsModal.title}
                </h3>
              </div>
              <button
                onClick={() => setShowReviewsModal(false)}
                className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 max-h-[55vh] overflow-y-auto pr-1">
              {REVIEWS.map((rev, i) => {
                const rLoc = rev.i18n[lang] || rev.i18n.PT;
                return (
                  <div
                    key={i}
                    className="p-4 rounded-2xl bg-[#FAF7F2] border border-stone-200/80"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs font-extrabold text-[#162847]">
                          {rev.name}
                        </div>
                        <div className="text-[11px] text-stone-500">
                          {rLoc.origin} · {rLoc.tour}
                        </div>
                      </div>
                      <div className="flex text-amber-500">
                        {[...Array(rev.rating)].map((_, idx) => (
                          <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-stone-700 mt-2 leading-relaxed">
                      "{rLoc.text}"
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* LIGHTBOX TELA CHEIA PARA AS FOTOS DA FROTA                         */}
      {/* ================================================================== */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightboxPhoto(null)}
        >
          <button
            onClick={() => setLightboxPhoto(null)}
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxPhoto.src}
            alt={lightboxPhoto.alt}
            className="max-w-full max-h-[88vh] rounded-2xl object-contain shadow-2xl"
          />
        </div>
      )}

      {/* Toast de Feedback */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#162847] text-white text-xs font-bold px-4 py-3 rounded-full shadow-xl border border-white/15 flex items-center gap-2">
          <Check className="w-4 h-4 text-[#F59331]" />
          {toastMsg}
        </div>
      )}
    </div>
  );
}

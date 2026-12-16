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
  Minus,
  Trash2,
  X,
  Check,
  Star,
  Users,
  ShieldCheck,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Globe,
  Calendar,
  Info,
  BadgeCheck,
  Clock,
  CreditCard,
  AlertTriangle,
  UserCheck,
  Wallet,
  HelpCircle,
  Sun,
  Moon
} from 'lucide-react';

import { BRAND_CONFIG } from './config/brand';
import { UI_TRANSLATIONS } from './data/translations';
import { TICKET_ATTRACTIONS } from './data/tickets';
import { CATALOG_ITEMS } from './data/catalog';
import { FLEET_DATA } from './data/fleet';
import { REVIEWS } from './data/reviews';
import BrandLogo from './components/BrandLogo';
import SmartImage from './components/SmartImage';
import TicketsSection from './components/TicketsSection';

const EXTRA_SECTIONS_I18N = {
  PT: {
    navSobre: 'Sobre',
    navFaq: 'FAQ',
    darkModeBtn: 'Escuro',
    lightModeBtn: 'Claro',
    darkModeAria: 'Ativar modo escuro',
    lightModeAria: 'Ativar modo claro',
    gargantaNotice:
      'A passarela da Garganta do Diabo está sujeita às condições operacionais do parque; consulte o status no dia do passeio.',
    aboutEyebrow: 'QUEM RECEBE VOCÊ',
    aboutTitle: 'Prazer, eu sou o Rafael',
    aboutBodyPrefix: 'A ',
    aboutBodyBrand: '2R Turismo Foz',
    aboutBodySuffix:
      ' é especializada em passeios privativos pela Tríplice Fronteira: Cataratas dos dois lados, Parque das Aves, Itaipu, compras no Paraguai e noites em Puerto Iguazú, sempre no ritmo do seu grupo e com valor fechado por veículo.',
    aboutBadges: [
      {
        icon: Clock,
        title: 'Busca combinada',
        desc: 'Horários alinhados no WhatsApp'
      },
      {
        icon: Users,
        title: 'Grupos de até 10',
        desc: 'Spin até 6p ou Van até 10p'
      },
      {
        icon: ShieldCheck,
        title: 'Empresa regularizada',
        desc: 'Cadastur & COOP-IGU ativos'
      },
      {
        icon: UserCheck,
        title: 'Atendimento direto',
        desc: 'Fale direto com quem organiza'
      }
    ],
    paymentEyebrow: 'SEM SURPRESA',
    paymentTitle: 'Formas de pagamento',
    paymentMethods: [
      {
        icon: Wallet,
        title: 'Pix à vista',
        desc: 'Pague o valor do veículo no Pix conforme combinado na reserva e garanta seu horário com praticidade.'
      },
      {
        icon: CreditCard,
        title: 'Cartão de crédito em até 10x',
        desc: 'Parcelamento em até 10x no cartão de crédito, com juros da maquininha conforme condições combinadas no WhatsApp.'
      }
    ],
    faqEyebrow: 'ANTES DE EMBARCAR',
    faqTitle: 'Perguntas frequentes',
    faqs: [
      {
        id: 'docs-fronteira',
        q: 'Quais documentos preciso para ir à Argentina e ao Paraguai?',
        a: 'É obrigatório apresentar documento oficial físico original e em bom estado com foto (RG com menos de 10 anos, CNH válida ou Passaporte). Para menores de 18 anos desacompanhados ou viajando com apenas um dos responsáveis, aplicam-se regras específicas de autorização.'
      },
      {
        id: 'criancas-adolescentes',
        q: 'Crianças e adolescentes podem fazer os passeios?',
        a: 'Sim! Nossos passeios privativos atendem famílias com crianças e adolescentes, com embarque e desembarque porta a porta e ritmo ajustado ao grupo.'
      },
      {
        id: 'o-que-esta-incluso',
        q: 'O que está incluso no valor do passeio?',
        a: 'O valor refere-se ao transporte privativo com o veículo escolhido (Spin até 6 passageiros ou Van até 10 passageiros), sem cobrança por pessoa. Ingressos de atrativos, refeições, compras e eventuais horas extras não estão inclusos, salvo quando indicado.'
      },
      {
        id: 'moedas-fronteira',
        q: 'Quais moedas e formas de pagamento são aceitas na fronteira?',
        a: 'No Brasil o pagamento é em Reais (R$, Pix ou cartão). Na Argentina e no Paraguai, muitos estabelecimentos aceitam Reais, Pesos Argentinos, Guaranis ou cartão, mas vale confirmar previamente e levar dinheiro ou meios adequados para cada parada.'
      },
      {
        id: 'tempo-travessia',
        q: 'Quanto tempo leva a travessia de fronteira?',
        a: 'O tempo varia conforme o movimento nas aduanas (Ponte da Amizade ou Ponte Tancredo Neves), dia da semana e horário. Planejamos os horários de saída para otimizar o roteiro com segurança.'
      },
      {
        id: 'remarcar-cancelar',
        q: 'Posso remarcar ou cancelar?',
        a: 'Sim, consulte nossa equipe diretamente pelo WhatsApp com antecedência para verificar condições de remarcação ou cancelamento conforme a data e o serviço reservado.'
      }
    ]
  },
  ES: {
    navSobre: 'Sobre',
    navFaq: 'FAQ',
    darkModeBtn: 'Oscuro',
    lightModeBtn: 'Claro',
    darkModeAria: 'Activar modo oscuro',
    lightModeAria: 'Activar modo claro',
    gargantaNotice:
      'La pasarela de la Garganta del Diablo está sujeta a las condiciones operativas del parque; consulte el estado el día del paseo.',
    aboutEyebrow: 'QUIÉN TE RECIBE',
    aboutTitle: 'Mucho gusto, soy Rafael',
    aboutBodyPrefix: '',
    aboutBodyBrand: '2R Turismo Foz',
    aboutBodySuffix:
      ' se especializa en paseos privados por la Triple Frontera: Cataratas de ambos lados, Parque das Aves, Itaipú, compras en Paraguay y noches en Puerto Iguazú, siempre al ritmo de tu grupo y con tarifa cerrada por vehículo.',
    aboutBadges: [
      {
        icon: Clock,
        title: 'Recogida acordada',
        desc: 'Horarios coordinados por WhatsApp'
      },
      {
        icon: Users,
        title: 'Grupos de hasta 10',
        desc: 'Spin hasta 6p o Van hasta 10p'
      },
      {
        icon: ShieldCheck,
        title: 'Empresa habilitada',
        desc: 'Cadastur & COOP-IGU activos'
      },
      {
        icon: UserCheck,
        title: 'Atención directa',
        desc: 'Habla directo con quien organiza'
      }
    ],
    paymentEyebrow: 'SIN SORPRESAS',
    paymentTitle: 'Formas de pago',
    paymentMethods: [
      {
        icon: Wallet,
        title: 'Pix al contado',
        desc: 'Abona el valor del vehículo por Pix según lo acordado en la reserva con total practicidad.'
      },
      {
        icon: CreditCard,
        title: 'Tarjeta de crédito hasta 10 cuotas',
        desc: 'Pago en hasta 10 cuotas con tarjeta de crédito, con intereses de la terminal según condiciones acordadas por WhatsApp.'
      }
    ],
    faqEyebrow: 'ANTES DE EMBARCAR',
    faqTitle: 'Preguntas frecuentes',
    faqs: [
      {
        id: 'docs-fronteira',
        q: '¿Qué documentos necesito para cruzar a Argentina y Paraguay?',
        a: 'Es obligatorio presentar documento oficial físico original y en buen estado con foto (DNI/RG vigente o Pasaporte). Para menores de 18 años que viajan sin ambos padres se aplican reglas específicas de autorización.'
      },
      {
        id: 'criancas-adolescentes',
        q: '¿Pueden participar niños y adolescentes?',
        a: '¡Sí! Nuestros paseos privados reciben familias con niños y adolescentes, con traslado puerta a puerta y ritmo adaptado al grupo.'
      },
      {
        id: 'o-que-esta-incluso',
        q: '¿Qué incluye el valor del paseo?',
        a: 'Incluye el transporte privado en el vehículo elegido (Spin hasta 6 pasajeros o Van hasta 10 pasajeros), sin cobro por persona. Entradas a atractivos, comidas y horas extras no están incluidas salvo indicación.'
      },
      {
        id: 'moedas-fronteira',
        q: '¿Qué monedas y medios de pago se aceptan en la frontera?',
        a: 'En Brasil se paga en Reales (R$, Pix o tarjeta). En Argentina y Paraguay muchos comercios aceptan Reales, Pesos Argentinos, Guaraníes o tarjeta, pero conviene llevar efectivo adecuado para cada parada.'
      },
      {
        id: 'tempo-travessia',
        q: '¿Cuánto tiempo lleva el cruce de frontera?',
        a: 'Depende del flujo en las aduanas (Puente de la Amistad o Puente Tancredo Neves), día y horario. Planificamos las salidas para aprovechar mejor tu recorrido.'
      },
      {
        id: 'remarcar-cancelar',
        q: '¿Puedo reprogramar o cancelar?',
        a: 'Sí, contáctanos por WhatsApp con anticipación para revisar las condiciones de reprogramación o cancelación según la fecha reservada.'
      }
    ]
  },
  EN: {
    navSobre: 'About',
    navFaq: 'FAQ',
    darkModeBtn: 'Dark',
    lightModeBtn: 'Light',
    darkModeAria: 'Enable dark mode',
    lightModeAria: 'Enable light mode',
    gargantaNotice:
      'The Devil’s Throat walkway is subject to park operational conditions; check status on the day of your tour.',
    aboutEyebrow: 'YOUR HOST',
    aboutTitle: 'Nice to meet you, I’m Rafael',
    aboutBodyPrefix: '',
    aboutBodyBrand: '2R Turismo Foz',
    aboutBodySuffix:
      ' specializes in private tours across the Triple Frontier: both sides of Iguazu Falls, Bird Park, Itaipu Dam, shopping in Paraguay, and evenings in Puerto Iguazú—always at your group’s pace with flat per-vehicle pricing.',
    aboutBadges: [
      {
        icon: Clock,
        title: 'Scheduled pickup',
        desc: 'Times arranged via WhatsApp'
      },
      {
        icon: Users,
        title: 'Groups up to 10',
        desc: 'Spin up to 6p or Van up to 10p'
      },
      {
        icon: ShieldCheck,
        title: 'Licensed operator',
        desc: 'Active Cadastur & COOP-IGU'
      },
      {
        icon: UserCheck,
        title: 'Direct service',
        desc: 'Talk directly with your host'
      }
    ],
    paymentEyebrow: 'NO SURPRISES',
    paymentTitle: 'Payment methods',
    paymentMethods: [
      {
        icon: Wallet,
        title: 'Instant Pix',
        desc: 'Pay the flat vehicle rate via Pix as arranged upon booking.'
      },
      {
        icon: CreditCard,
        title: 'Credit card up to 10x',
        desc: 'Installments up to 10x by credit card, with card-terminal fees confirmed on WhatsApp.'
      }
    ],
    faqEyebrow: 'BEFORE YOU GO',
    faqTitle: 'Frequently asked questions',
    faqs: [
      {
        id: 'docs-fronteira',
        q: 'What documents do I need to cross into Argentina and Paraguay?',
        a: 'You must carry a valid physical government-issued photo ID (Passport or eligible Mercosur ID). Minors under 18 traveling without both parents are subject to specific authorization rules.'
      },
      {
        id: 'criancas-adolescentes',
        q: 'Can children and teenagers join the tours?',
        a: 'Yes! Our private tours welcome families with children and teens, offering door-to-door pickup and flexible pacing.'
      },
      {
        id: 'o-que-esta-incluso',
        q: 'What is included in the tour price?',
        a: 'The rate covers private transportation in your chosen vehicle (Spin up to 6 passengers or Van up to 10 passengers), never charged per person. Attraction tickets, meals, and extra hours are not included unless stated.'
      },
      {
        id: 'moedas-fronteira',
        q: 'Which currencies and payment methods are accepted at the border?',
        a: 'In Brazil, payments are in BRL (Pix or card). In Argentina and Paraguay, many venues accept BRL, ARS, PYG, or cards, though carrying local/accepted cash for border stops is recommended.'
      },
      {
        id: 'tempo-travessia',
        q: 'How long does the border crossing take?',
        a: 'Crossing times vary depending on customs traffic (Friendship Bridge or Tancredo Neves Bridge), day of the week, and time of day. We schedule departures to optimize your itinerary.'
      },
      {
        id: 'remarcar-cancelar',
        q: 'Can I reschedule or cancel?',
        a: 'Yes—reach out on WhatsApp in advance to check rescheduling or cancellation terms for your booking date.'
      }
    ]
  }
};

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

class SafeBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Erro capturado na aplicação:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF7F2] text-[#162847] flex flex-col items-center justify-center p-6 text-center">
          <h2 className="font-display text-2xl font-bold uppercase mb-2">
            Ops! Algo interrompeu a exibição
          </h2>
          <p className="text-sm text-stone-600 max-w-md mb-5">
            Clique abaixo para recarregar a página e continuar montando seu
            roteiro.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-5 py-2.5 rounded-full bg-[#0D5C46] text-white text-xs font-extrabold uppercase cursor-pointer"
          >
            Recarregar página
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

function AppContent() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('2r_theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [activeCategory, setActiveCategory] = useState('passeios');
  const [countryFilter, setCountryFilter] = useState('TODOS');
  const [searchQuery, setSearchQuery] = useState('');
  const [lang, setLang] = useState('PT');
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const t = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.PT;
  const extraT = EXTRA_SECTIONS_I18N[lang] || EXTRA_SECTIONS_I18N.PT;

  const [cardVehicles, setCardVehicles] = useState({});
  const [selectedVehicleId, setSelectedVehicleId] = useState('spin');
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState(1);
  const [groupSize, setGroupSize] = useState(4);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const [imgErrors, setImgErrors] = useState({});
  const [openFaqIds, setOpenFaqIds] = useState({});

  const [selectedTourId, setSelectedTourId] = useState(null);
  const [modalVehicleType, setModalVehicleType] = useState('car');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [travelDate, setTravelDate] = useState('');
  const [travelersCount, setTravelersCount] = useState(
    UI_TRANSLATIONS.PT.cart.defaultTravelers
  );
  const [travelersEdited, setTravelersEdited] = useState(false);
  const [showReviewsModal, setShowReviewsModal] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('2r_theme', darkMode ? 'dark' : 'light');
    } catch {
      // Ignora caso storage esteja bloqueado
    }
  }, [darkMode]);

  useEffect(() => {
    document.title = t.pageTitle;
  }, [t.pageTitle]);

  useEffect(() => {
    if (!travelersEdited) {
      setTravelersCount(t.cart.defaultTravelers);
    }
  }, [t.cart.defaultTravelers, travelersEdited]);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const triggerToast = (msg) => {
    setToastMsg(String(msg || ''));
    setTimeout(() => setToastMsg(''), 3200);
  };

  const toggleFaq = (id) => {
    setOpenFaqIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getLocalizedTour = (item) => {
    const loc = (item.i18n && (item.i18n[lang] || item.i18n.PT)) || {};
    return {
      ...item,
      tag: loc.tag || '',
      title: loc.title || '',
      duration: loc.duration || '',
      shortDesc: loc.shortDesc || '',
      highlights: Array.isArray(loc.highlights) ? loc.highlights : [],
      notes: loc.notes || '',
      countryLabel: t.catalog.countries[item.country] || item.country,
      docWarningText: item.docWarning
        ? item.docWarning[lang] || item.docWarning.PT
        : null
    };
  };

  const selectedTour = useMemo(() => {
    if (!selectedTourId) return null;
    const raw = CATALOG_ITEMS.find((item) => item.id === selectedTourId);
    return raw ? getLocalizedTour(raw) : null;
  }, [selectedTourId, lang, t]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOG_ITEMS.filter((item) => {
      const matchCat = item.categories.includes(activeCategory);
      const matchCountry =
        countryFilter === 'TODOS' || item.country === countryFilter;
      if (!q) return matchCat && matchCountry;

      const locActive = (item.i18n && (item.i18n[lang] || item.i18n.PT)) || {};
      const locPt = (item.i18n && item.i18n.PT) || {};
      const matchSearch =
        (locActive.title || '').toLowerCase().includes(q) ||
        (locActive.shortDesc || '').toLowerCase().includes(q) ||
        (locPt.title || '').toLowerCase().includes(q) ||
        (locPt.shortDesc || '').toLowerCase().includes(q);
      return matchCat && matchCountry && matchSearch;
    }).map(getLocalizedTour);
  }, [activeCategory, countryFilter, searchQuery, lang, t]);

  const openWhatsApp = (text) => {
    const url = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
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

  const formatBRL = (value) => {
    const num = Number(value) || 0;
    return lang === 'EN'
      ? `R$ ${num.toLocaleString('en-US', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        })}`
      : `R$ ${num.toLocaleString('pt-BR', {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        })}`;
  };

  const addToCart = (item, vehicleType = 'car') => {
    if (!item) return;
    const locItem = item.i18n ? getLocalizedTour(item) : item;
    const cartKey = `${item.id}-${vehicleType}`;

    setCart((prev) => {
      const existing = prev.find((c) => c.cartKey === cartKey);
      if (existing) {
        return prev.map((c) =>
          c.cartKey === cartKey ? { ...c, qty: c.qty + 1 } : c
        );
      }
      return [
        ...prev,
        {
          cartKey,
          kind: 'tour',
          id: item.id,
          vehicleType,
          qty: 1
        }
      ];
    });

    triggerToast(t.addedToCartToast(locItem.title || item.title || 'Item'));
  };

  const addTicketToCart = (attraction, option) => {
    if (!attraction || !option) return;
    const safeOptionId = option.id || 'default';
    const cartKey = `ticket-${attraction.id}-${safeOptionId}`;

    setCart((prev) => {
      const existing = prev.find((c) => c.cartKey === cartKey);
      if (existing) {
        return prev.map((c) =>
          c.cartKey === cartKey ? { ...c, qty: c.qty + 1 } : c
        );
      }
      return [
        ...prev,
        {
          cartKey,
          kind: 'ticket',
          attractionId: attraction.id,
          optionId: safeOptionId,
          qty: 1
        }
      ];
    });

    const optLabel = option.label || option.display || '';
    const displayLabel = optLabel
      ? `${attraction.title} (${optLabel})`
      : attraction.title;
    triggerToast(t.addedToCartToast(displayLabel));
  };

  const updateCartQty = (cartKey, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (cartKey) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const hydratedCart = useMemo(() => {
    return cart
      .map((entry) => {
        if (entry.kind === 'ticket') {
          const attr = TICKET_ATTRACTIONS.find(
            (a) => a.id === entry.attractionId
          );
          if (!attr) return null;
          const loc = (attr.i18n && (attr.i18n[lang] || attr.i18n.PT)) || {};
          const availableOptions = Array.isArray(loc.options)
            ? loc.options
            : Array.isArray(attr.options)
            ? attr.options
            : [];
          const opt =
            availableOptions.find((o) => o && o.id === entry.optionId) ||
            availableOptions[0] || {
              label: loc.priceCaption || attr.priceCaption || attr.title,
              display:
                loc.priceDisplay ||
                attr.priceDisplay ||
                t.catalog.consultPrice,
              brlPrice: 0,
              consult: Boolean(attr.consultPrice || attr.seasonalRate)
            };

          return {
            ...entry,
            title: attr.title,
            countryLabel: t.catalog.countries[attr.country] || attr.country,
            vehicleLabel: opt.label || opt.display || attr.title,
            price: Number(opt.brlPrice) || 0,
            priceDisplayOverride: opt.display || '',
            isConsult: Boolean(opt.consult)
          };
        }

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
  }, [cart, lang, t]);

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
        : item.priceDisplayOverride
        ? `${item.qty}x ${item.priceDisplayOverride}`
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

  const localizedReviews = useMemo(() => {
    return REVIEWS.map((rev) => {
      const rLoc = rev.i18n[lang] || rev.i18n.PT;
      return {
        ...rev,
        origin: rLoc.origin,
        tour: rLoc.tour,
        text: rLoc.text
      };
    });
  }, [lang]);

  return (
    <div
      className={`w-full min-h-screen font-sans antialiased selection:bg-[#D4A23E] selection:text-white overflow-x-hidden transition-colors duration-300 ${
        darkMode
          ? 'theme-dark bg-[#0B1120] text-slate-100'
          : 'bg-[#FAF7F2] text-[#162847]'
      }`}
    >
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
          background-color: ${darkMode ? '#0B1120' : '#FAF7F2'} !important;
          overflow-x: hidden;
          transition: background-color 0.3s ease;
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
        .theme-dark .bg-topo-pattern {
          background-color: #0B1120;
          background-image: radial-gradient(#1E293B 1px, transparent 1px), radial-gradient(#172033 1px, #0B1120 1px);
        }

        /* Adaptação automática e limpa de componentes filhos (como Ingressos) no modo escuro */
        .theme-dark .bg-white { background-color: #111827 !important; }
        .theme-dark .bg-white\/95 { background-color: rgba(15, 23, 42, 0.95) !important; }
        .theme-dark .bg-white\/90 { background-color: rgba(17, 24, 39, 0.92) !important; }
        .theme-dark .bg-\[\#FAF7F2\] { background-color: #0F172A !important; }
        .theme-dark .text-\[\#162847\] { color: #F1F5F9 !important; }
        .theme-dark .text-stone-700 { color: #E2E8F0 !important; }
        .theme-dark .text-stone-600 { color: #CBD5E1 !important; }
        .theme-dark .text-stone-500 { color: #94A3B8 !important; }
        .theme-dark .border-stone-200,
        .theme-dark .border-stone-200\/80,
        .theme-dark .border-stone-200\/90,
        .theme-dark .border-stone-300,
        .theme-dark .border-stone-100 { border-color: #1E293B !important; }
      `}</style>

      {/* HEADER FIXO */}
      <header
        className={`fixed top-0 left-0 right-0 w-full z-40 transition-all duration-300 ${
          darkMode
            ? scrolled
              ? 'bg-[#0F172A]/95 backdrop-blur-md shadow-lg shadow-black/30 border-b border-slate-800/80 py-2'
              : 'bg-[#0F172A]/90 backdrop-blur-sm border-b border-slate-800/60 py-2.5'
            : scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-2'
            : 'bg-white/95 backdrop-blur-sm py-2.5 shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-3">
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
              <div
                className={`font-display text-xl sm:text-2xl font-bold tracking-tight uppercase flex items-center gap-1 ${
                  darkMode ? 'text-white' : 'text-[#162847]'
                }`}
              >
                <span>2R</span>
                <span className="text-[#C88A23]">TURISMO</span>
              </div>
              <div
                className={`text-[9px] font-bold tracking-[0.18em] uppercase mt-0.5 ${
                  darkMode ? 'text-slate-400' : 'text-[#8C7A6B]'
                }`}
              >
                {t.tagline}
              </div>
            </div>

            <div
              className={`hidden sm:block h-7 w-[1px] mx-1 ${
                darkMode ? 'bg-slate-800' : 'bg-stone-200'
              }`}
            />

            <div className="hidden sm:block leading-tight">
              <div
                className={`text-sm font-extrabold ${
                  darkMode ? 'text-slate-100' : 'text-[#162847]'
                }`}
              >
                {t.subtitleTitle}
              </div>
              <div className="text-[10px] font-bold tracking-[0.14em] text-[#B8864B] uppercase">
                {t.subtitleRole}
              </div>
            </div>
          </a>

          <div className="flex items-center gap-2">
            {/* Botão Modo Claro / Modo Escuro */}
            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={darkMode ? extraT.lightModeAria : extraT.darkModeAria}
              title={darkMode ? extraT.lightModeAria : extraT.darkModeAria}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-bold tracking-wider border transition-all cursor-pointer ${
                darkMode
                  ? 'bg-slate-800/90 hover:bg-slate-700 text-amber-300 border-slate-700'
                  : 'bg-stone-100 hover:bg-stone-200 text-[#162847] border-stone-200/80'
              }`}
            >
              {darkMode ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-300" />
                  <span className="hidden sm:inline">{extraT.lightModeBtn}</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#162847]" />
                  <span className="hidden sm:inline">{extraT.darkModeBtn}</span>
                </>
              )}
            </button>

            <button
              onClick={() => handleShare()}
              className={`hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold tracking-wider transition cursor-pointer ${
                darkMode
                  ? 'text-slate-200 hover:bg-slate-800'
                  : 'text-[#162847] hover:bg-stone-100'
              }`}
            >
              <Share2
                className={`w-3.5 h-3.5 ${
                  darkMode ? 'text-slate-400' : 'text-[#8C7A6B]'
                }`}
              />
              {t.shareBtn}
            </button>

            <a
              href={BRAND_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold tracking-wider transition ${
                darkMode
                  ? 'bg-pink-950/60 text-pink-300 border border-pink-800/40 hover:bg-pink-900/60'
                  : 'bg-[#F8EDF2] text-[#A62C63] hover:bg-[#F2DCE6]'
              }`}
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
                className={`appearance-none text-xs font-bold pl-3 pr-6 py-2 rounded-full cursor-pointer focus:outline-none transition ${
                  darkMode
                    ? 'bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700'
                    : 'bg-stone-100 hover:bg-stone-200 text-[#162847]'
                }`}
              >
                <option value="PT">🇧🇷 PT</option>
                <option value="ES">🇦🇷 ES</option>
                <option value="EN">🇺🇸 EN</option>
              </select>
              <Globe
                className={`w-3 h-3 pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 ${
                  darkMode ? 'text-slate-400' : 'text-stone-500'
                }`}
              />
            </div>
          </div>
        </div>

        <div className="max-w-fit mx-auto mt-2 px-2">
          <nav
            className={`flex items-center gap-1 border shadow-md rounded-full p-1 overflow-x-auto max-w-[95vw] transition-colors ${
              darkMode
                ? 'bg-[#1E293B] border-slate-700/80'
                : 'bg-white border-stone-200/80'
            }`}
          >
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
                      : darkMode
                      ? 'text-slate-200 hover:bg-slate-800'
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
              className={`hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                darkMode
                  ? 'text-slate-200 hover:bg-slate-800'
                  : 'text-[#162847] hover:bg-stone-100'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#B8864B]" />
              {t.nav.frota}
            </button>

            <button
              onClick={() => scrollToSection('sobre')}
              className={`hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                darkMode
                  ? 'text-slate-200 hover:bg-slate-800'
                  : 'text-[#162847] hover:bg-stone-100'
              }`}
            >
              {extraT.navSobre}
            </button>

            <button
              onClick={() => scrollToSection('faq')}
              className={`hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                darkMode
                  ? 'text-slate-200 hover:bg-slate-800'
                  : 'text-[#162847] hover:bg-stone-100'
              }`}
            >
              {extraT.navFaq}
            </button>

            <div
              className={`h-4 w-[1px] mx-0.5 ${
                darkMode ? 'bg-slate-700' : 'bg-stone-200'
              }`}
            />

            <button
              onClick={() => setIsCartOpen(true)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition cursor-pointer relative ${
                darkMode
                  ? 'text-slate-200 hover:bg-slate-800'
                  : 'text-[#162847] hover:bg-amber-50'
              }`}
            >
              <ShoppingCart className="w-3.5 h-3.5 text-[#F59331]" />
              <span>{t.nav.carrinho}</span>
              {cart.length > 0 && (
                <span
                  className={`ml-0.5 px-1.5 py-0.2 text-[10px] font-extrabold rounded-full ${
                    darkMode
                      ? 'bg-[#F59331] text-white'
                      : 'bg-[#162847] text-white'
                  }`}
                >
                  {cart.reduce((acc, i) => acc + i.qty, 0)}
                </span>
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* HERO */}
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
        <div
          className={`absolute inset-0 bg-gradient-to-b ${
            darkMode
              ? 'from-[#080E1A]/75 via-[#080E1A]/55 to-[#0B1120]'
              : 'from-[#0E1E2F]/65 via-[#0E1E2F]/45 to-[#0E1E2F]/80'
          }`}
        />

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

      {/* CATÁLOGO / INGRESSOS */}
      <section
        id="catalogo"
        className="w-full py-16 sm:py-20 bg-topo-pattern relative"
      >
        {activeCategory === 'ingressos' ? (
          <TicketsSection
            t={t}
            lang={lang}
            brandName={BRAND_CONFIG.name}
            onShare={handleShare}
            onAddTicketToCart={addTicketToCart}
            onOpenWhatsApp={openWhatsApp}
          />
        ) : (
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-xs font-extrabold tracking-[0.22em] text-[#B8864B] uppercase mb-1.5">
                  {t.catalog.eyebrow}
                </p>
                <h2
                  className={`font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight ${
                    darkMode ? 'text-white' : 'text-[#162847]'
                  }`}
                >
                  {t.catalog.titles[activeCategory]}
                </h2>
                <p
                  className={`text-sm sm:text-base max-w-2xl mt-2 leading-relaxed ${
                    darkMode ? 'text-slate-300' : 'text-stone-600'
                  }`}
                >
                  {t.catalog.descBeforeCar}
                  <strong className={darkMode ? 'text-white' : ''}>
                    {t.catalog.descCarBold}
                  </strong>
                  {t.catalog.descBetween}
                  <strong className={darkMode ? 'text-white' : ''}>
                    {t.catalog.descVanBold}
                  </strong>
                  {t.catalog.descAfterVan}
                  <strong className={darkMode ? 'text-amber-300' : ''}>
                    {t.catalog.descInstallmentsBold}
                  </strong>
                  .
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <div
                  className={`inline-flex p-1 rounded-full border shadow-xs ${
                    darkMode
                      ? 'bg-[#111827] border-slate-800'
                      : 'bg-white border-stone-200'
                  }`}
                >
                  {['TODOS', 'BRASIL', 'ARGENTINA', 'PARAGUAI'].map((pais) => (
                    <button
                      key={pais}
                      onClick={() => setCountryFilter(pais)}
                      className={`px-3 py-1.5 rounded-full text-[11px] font-extrabold tracking-wider transition cursor-pointer ${
                        countryFilter === pais
                          ? darkMode
                            ? 'bg-[#F59331] text-white'
                            : 'bg-[#162847] text-white'
                          : darkMode
                          ? 'text-slate-300 hover:text-white'
                          : 'text-stone-600 hover:text-[#162847]'
                      }`}
                    >
                      {t.catalog.countries[pais]}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <Search
                    className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 ${
                      darkMode ? 'text-slate-400' : 'text-stone-400'
                    }`}
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.catalog.searchPlaceholder}
                    className={`w-full sm:w-48 pl-9 pr-4 py-2 rounded-full border text-xs font-medium focus:outline-none focus:border-[#F59331] ${
                      darkMode
                        ? 'bg-[#111827] border-slate-800 text-slate-100 placeholder:text-slate-500'
                        : 'bg-white border-stone-200 text-[#162847] placeholder:text-stone-400'
                    }`}
                  />
                </div>
              </div>
            </div>

            {filteredItems.length === 0 ? (
              <div
                className={`rounded-2xl p-10 text-center border ${
                  darkMode
                    ? 'bg-[#111827] border-slate-800'
                    : 'bg-white border-stone-200'
                }`}
              >
                <p
                  className={`font-medium ${
                    darkMode ? 'text-slate-300' : 'text-stone-600'
                  }`}
                >
                  {t.catalog.emptyText}
                </p>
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
                    !item.perPerson &&
                    !item.consultPrice &&
                    item.priceVan !== null;
                  const activePrice =
                    selectedType === 'van' && hasVanPrice
                      ? item.priceVan
                      : item.priceCar;

                  return (
                    <article
                      key={item.id}
                      className={`rounded-2xl overflow-hidden border shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group ${
                        darkMode
                          ? 'bg-[#111827] border-slate-800 hover:border-slate-700'
                          : 'bg-white border-stone-200/80'
                      }`}
                    >
                      <div
                        className={`relative h-56 overflow-hidden ${
                          darkMode ? 'bg-slate-900' : 'bg-stone-200'
                        }`}
                      >
                        <SmartImage
                          src={item.image}
                          fallbacks={item.fallbackImages}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0E1E2F]/90 via-[#0E1E2F]/25 to-transparent" />

                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-1.5">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold tracking-wider shadow-xs ${
                                darkMode
                                  ? 'bg-slate-900/90 text-slate-100 border border-slate-700/70'
                                  : 'bg-white/95 text-[#162847]'
                              }`}
                            >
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
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full hover:bg-[#F59331] hover:text-white text-[10px] font-extrabold tracking-wider shadow-xs transition cursor-pointer ${
                              darkMode
                                ? 'bg-slate-900/90 text-slate-100 border border-slate-700/70'
                                : 'bg-white/95 text-[#162847]'
                            }`}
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
                          <p
                            className={`text-xs line-clamp-2 mb-3 leading-relaxed ${
                              darkMode ? 'text-slate-300' : 'text-stone-600'
                            }`}
                          >
                            {item.shortDesc}
                          </p>

                          {item.id === 'cataratas-argentinas' && (
                            <div
                              className={`mb-3 rounded-xl border px-3 py-2 text-[11px] flex items-start gap-1.5 leading-snug ${
                                darkMode
                                  ? 'bg-amber-950/40 border-amber-500/30 text-amber-200'
                                  : 'bg-amber-50 border-amber-200/90 text-amber-900'
                              }`}
                            >
                              <AlertTriangle className="w-3.5 h-3.5 text-[#F59331] shrink-0 mt-0.5" />
                              <span>{extraT.gargantaNotice}</span>
                            </div>
                          )}

                          {hasVanPrice && (
                            <div
                              className={`grid grid-cols-2 gap-1.5 p-1 rounded-xl border mb-3 ${
                                darkMode
                                  ? 'bg-[#0B1120] border-slate-800'
                                  : 'bg-[#FAF7F2] border-stone-200/80'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() =>
                                  setCardVehicles((prev) => ({
                                    ...prev,
                                    [item.id]: 'car'
                                  }))
                                }
                                className={`py-1.5 px-2 rounded-lg text-[11px] font-extrabold transition cursor-pointer ${
                                  selectedType === 'car'
                                    ? darkMode
                                      ? 'bg-[#F59331] text-white shadow-2xs'
                                      : 'bg-[#162847] text-white shadow-2xs'
                                    : darkMode
                                    ? 'text-slate-400 hover:text-white'
                                    : 'text-stone-600 hover:text-[#162847]'
                                }`}
                              >
                                {t.catalog.carPill}
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setCardVehicles((prev) => ({
                                    ...prev,
                                    [item.id]: 'van'
                                  }))
                                }
                                className={`py-1.5 px-2 rounded-lg text-[11px] font-extrabold transition cursor-pointer ${
                                  selectedType === 'van'
                                    ? darkMode
                                      ? 'bg-[#F59331] text-white shadow-2xs'
                                      : 'bg-[#162847] text-white shadow-2xs'
                                    : darkMode
                                    ? 'text-slate-400 hover:text-white'
                                    : 'text-stone-600 hover:text-[#162847]'
                                }`}
                              >
                                {t.catalog.vanPill}
                              </button>
                            </div>
                          )}

                          <div
                            className={`flex items-end justify-between border-t border-b py-3 mb-3.5 ${
                              darkMode
                                ? 'border-slate-800'
                                : 'border-stone-100'
                            }`}
                          >
                            <div>
                              {item.consultPrice ? (
                                <>
                                  <span
                                    className={`block text-[10px] font-bold tracking-wider uppercase ${
                                      darkMode
                                        ? 'text-slate-400'
                                        : 'text-stone-400'
                                    }`}
                                  >
                                    {t.catalog.vehicleRateLabel}
                                  </span>
                                  <span
                                    className={`text-xl font-extrabold ${
                                      darkMode
                                        ? 'text-white'
                                        : 'text-[#162847]'
                                    }`}
                                  >
                                    {t.catalog.consultPrice}
                                  </span>
                                </>
                              ) : (
                                <>
                                  <span
                                    className={`block text-[10px] font-bold tracking-wider uppercase ${
                                      darkMode
                                        ? 'text-slate-400'
                                        : 'text-stone-400'
                                    }`}
                                  >
                                    {item.perPerson
                                      ? t.catalog.ticketPerPersonLabel
                                      : selectedType === 'van' && hasVanPrice
                                      ? t.catalog.vanUpTo10Label
                                      : t.catalog.carUpTo6Label}
                                  </span>
                                  <span
                                    className={`text-xl sm:text-2xl font-extrabold ${
                                      darkMode
                                        ? 'text-white'
                                        : 'text-[#162847]'
                                    }`}
                                  >
                                    {formatBRL(activePrice)}
                                  </span>
                                </>
                              )}
                            </div>

                            <div
                              className={`text-right text-[11px] leading-tight ${
                                darkMode ? 'text-slate-400' : 'text-stone-500'
                              }`}
                            >
                              {item.consultPrice ? (
                                <>
                                  <span
                                    className={`block font-semibold ${
                                      darkMode
                                        ? 'text-slate-200'
                                        : 'text-stone-700'
                                    }`}
                                  >
                                    {t.catalog.seats6or10}
                                  </span>
                                  <span>{t.catalog.noPerPersonCharge}</span>
                                </>
                              ) : item.perPerson ? (
                                <>
                                  <span
                                    className={`block font-semibold ${
                                      darkMode
                                        ? 'text-slate-200'
                                        : 'text-stone-700'
                                    }`}
                                  >
                                    {t.catalog.ticketIncluded}
                                  </span>
                                  <span>{t.catalog.parkHoursShort}</span>
                                </>
                              ) : (
                                <>
                                  <span
                                    className={`block font-semibold ${
                                      darkMode
                                        ? 'text-slate-200'
                                        : 'text-stone-700'
                                    }`}
                                  >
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
                                    : `${item.title} (${formatBRL(
                                        activePrice
                                      )}) · ${BRAND_CONFIG.name}`
                                )
                              }
                              title={t.catalog.shareTourTitle}
                              className={`w-10 h-10 rounded-full border flex items-center justify-center transition shrink-0 cursor-pointer ${
                                darkMode
                                  ? 'border-slate-700 hover:border-amber-400 text-slate-200'
                                  : 'border-stone-200 hover:border-[#162847] text-[#162847]'
                              }`}
                            >
                              <Share2 className="w-4 h-4" />
                            </button>

                            <button
                              onClick={() => {
                                const vehicleText = item.consultPrice
                                  ? ''
                                  : item.perPerson
                                  ? ` (${t.cart.vehicleLabels.perPerson})`
                                  : selectedType === 'van' && hasVanPrice
                                  ? ` (${
                                      t.cart.vehicleLabels.vanWithPrice
                                    } - ${formatBRL(activePrice)})`
                                  : ` (${
                                      t.cart.vehicleLabels.car
                                    } - ${formatBRL(activePrice)})`;
                                openWhatsApp(
                                  t.whatsapp.cardBook(item.title, vehicleText)
                                );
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
                            className={`w-full h-9 rounded-full border text-[11px] font-extrabold tracking-wider uppercase inline-flex items-center justify-center gap-1 transition cursor-pointer ${
                              darkMode
                                ? 'border-slate-700 hover:border-amber-400 hover:bg-slate-800/70 text-slate-200'
                                : 'border-stone-200 hover:border-[#162847] hover:bg-stone-50 text-[#162847]'
                            }`}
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

            <div
              className={`mt-8 border rounded-xl px-5 py-3.5 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-2xs ${
                darkMode
                  ? 'bg-[#111827] border-slate-800 text-slate-300'
                  : 'bg-white/90 border-stone-200/90 text-stone-600'
              }`}
            >
              <span>
                <strong className={darkMode ? 'text-white' : ''}>
                  {t.catalog.bannerBold}
                </strong>
                {t.catalog.bannerText}
              </span>
              <span
                className={`font-bold shrink-0 ${
                  darkMode ? 'text-amber-300' : 'text-[#162847]'
                }`}
              >
                {t.catalog.bannerInstallments}
              </span>
            </div>
          </div>
        )}
      </section>

      {/* FROTA PRIVATIVA */}
      <section
        id="frota"
        className={`w-full py-16 sm:py-20 border-t border-b transition-colors ${
          darkMode
            ? 'bg-[#0F172A] border-slate-800/80'
            : 'bg-white border-stone-200/80'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-extrabold tracking-[0.22em] text-[#B8864B] uppercase mb-1.5">
                {t.fleet.eyebrow}
              </p>
              <h2
                className={`font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight ${
                  darkMode ? 'text-white' : 'text-[#162847]'
                }`}
              >
                {t.fleet.title}
              </h2>
              <p
                className={`text-sm sm:text-base max-w-2xl mt-2 ${
                  darkMode ? 'text-slate-300' : 'text-stone-600'
                }`}
              >
                {t.fleet.desc}
              </p>
            </div>

            <div
              className={`inline-flex p-1.5 rounded-full border self-start ${
                darkMode
                  ? 'bg-[#111827] border-slate-800'
                  : 'bg-[#FAF7F2] border-stone-200'
              }`}
            >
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
                        ? darkMode
                          ? 'bg-[#F59331] text-white shadow-sm'
                          : 'bg-[#162847] text-white shadow-sm'
                        : darkMode
                        ? 'text-slate-300 hover:text-white'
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
            <div className="lg:col-span-7 space-y-4">
              <div
                className={`relative rounded-2xl overflow-hidden bg-[#162847] border shadow-lg aspect-[4/3] group ${
                  darkMode ? 'border-slate-800' : 'border-stone-200'
                }`}
              >
                {!imgErrors[currentPhoto.src] ? (
                  <img
                    src={currentPhoto.src}
                    alt={currentPhoto.alt}
                    onError={() =>
                      setImgErrors((prev) => ({
                        ...prev,
                        [currentPhoto.src]: true
                      }))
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
                        prev === 0
                          ? currentVehicle.photos.length - 1
                          : prev - 1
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
                        prev === currentVehicle.photos.length - 1
                          ? 0
                          : prev + 1
                      );
                      setActiveHotspot(1);
                    }}
                    className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#162847] flex items-center justify-center shadow cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div
                className={`flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 rounded-2xl border ${
                  darkMode
                    ? 'bg-[#111827] border-slate-800'
                    : 'bg-[#FAF7F2] border-stone-200/80'
                }`}
              >
                <div className="flex-1">
                  {(() => {
                    const spot =
                      currentPhoto.hotspots.find(
                        (h) => h.id === activeHotspot
                      ) || currentPhoto.hotspots[0];
                    return (
                      <div>
                        <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#F59331] uppercase">
                          <span className="w-5 h-5 rounded-full bg-[#F59331] text-white inline-flex items-center justify-center text-[10px]">
                            {spot.id}
                          </span>
                          {spot.title}
                        </div>
                        <p
                          className={`text-xs sm:text-sm mt-1 ${
                            darkMode ? 'text-slate-300' : 'text-stone-600'
                          }`}
                        >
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
                          ? darkMode
                            ? 'bg-[#F59331] text-white border-[#F59331]'
                            : 'bg-[#162847] text-white border-[#162847]'
                          : darkMode
                          ? 'bg-[#1E293B] text-slate-200 border-slate-700 hover:border-[#F59331]'
                          : 'bg-white text-[#162847] border-stone-200 hover:border-[#F59331]'
                      }`}
                    >
                      {t.fleet.photoLabel} {idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div
              className={`lg:col-span-5 rounded-2xl p-6 border space-y-6 ${
                darkMode
                  ? 'bg-[#111827] border-slate-800'
                  : 'bg-[#FAF7F2] border-stone-200/90'
              }`}
            >
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#F59331]/15 text-[#F59331] text-[11px] font-extrabold tracking-wider uppercase">
                  {currentVehicle.badge}
                </span>
                <h3
                  className={`font-display text-2xl sm:text-3xl font-bold uppercase mt-2 ${
                    darkMode ? 'text-white' : 'text-[#162847]'
                  }`}
                >
                  {currentVehicle.name}
                </h3>
                <p
                  className={`text-xs sm:text-sm mt-1 ${
                    darkMode ? 'text-slate-300' : 'text-stone-600'
                  }`}
                >
                  {currentVehicle.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {currentVehicle.specs.map((spec, idx) => {
                  const Icon = spec.icon;
                  return (
                    <div
                      key={idx}
                      className={`flex items-center gap-2.5 p-3 rounded-xl border ${
                        darkMode
                          ? 'bg-[#0F172A] border-slate-800'
                          : 'bg-white border-stone-200/70'
                      }`}
                    >
                      <Icon className="w-4 h-4 text-[#F59331] shrink-0" />
                      <span
                        className={`text-xs font-semibold ${
                          darkMode ? 'text-slate-200' : 'text-[#162847]'
                        }`}
                      >
                        {spec.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div
                className={`p-4 rounded-xl border space-y-3 ${
                  darkMode
                    ? 'bg-[#0F172A] border-slate-800'
                    : 'bg-white border-stone-200'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span
                    className={`font-bold ${
                      darkMode ? 'text-slate-200' : 'text-[#162847]'
                    }`}
                  >
                    {t.fleet.simulatorLabel}
                  </span>
                  <span className="font-extrabold text-[#F59331]">
                    {groupSize}{' '}
                    {groupSize === 1
                      ? t.fleet.personSingular
                      : t.fleet.personPlural}
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={groupSize}
                  onChange={(e) => handleGroupSliderChange(e.target.value)}
                  className="w-full accent-[#F59331] cursor-pointer"
                />
                <div
                  className={`flex justify-between text-[10px] font-semibold ${
                    darkMode ? 'text-slate-400' : 'text-stone-400'
                  }`}
                >
                  <span>1</span>
                  <span>{t.fleet.sliderMid}</span>
                  <span>{t.fleet.sliderMax}</span>
                </div>
                <div
                  className={`pt-2 border-t flex items-center justify-between text-xs ${
                    darkMode ? 'border-slate-800' : 'border-stone-100'
                  }`}
                >
                  <span
                    className={darkMode ? 'text-slate-300' : 'text-stone-600'}
                  >
                    {t.fleet.estimatedSplit(
                      formatBRL(currentVehicle.basePrice)
                    )}
                  </span>
                  <span
                    className={`font-extrabold text-sm ${
                      darkMode ? 'text-amber-300' : 'text-[#162847]'
                    }`}
                  >
                    {formatBRL(currentVehicle.basePrice / groupSize)}
                  </span>
                </div>
              </div>

              <button
                onClick={() =>
                  openWhatsApp(
                    t.whatsapp.quoteFleet(groupSize, currentVehicle.name)
                  )
                }
                className="w-full py-3.5 px-5 rounded-full bg-[#F59331] hover:bg-[#E07E1E] text-white text-xs font-extrabold tracking-wider uppercase inline-flex items-center justify-center gap-2 shadow-md transition cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                {t.fleet.quoteBtn(currentVehicle.name, groupSize)}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* QUEM RECEBE VOCÊ + FORMAS DE PAGAMENTO */}
      <section
        id="sobre"
        className={`w-full py-16 sm:py-20 bg-topo-pattern border-b ${
          darkMode ? 'border-slate-800/80' : 'border-stone-200/80'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
          <div
            className={`rounded-2xl border shadow-sm p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
              darkMode
                ? 'bg-[#111827] border-slate-800'
                : 'bg-white border-stone-200/80'
            }`}
          >
            <div className="lg:col-span-4">
              <div
                className={`relative rounded-2xl overflow-hidden bg-[#162847] border aspect-[4/5] shadow-md ${
                  darkMode ? 'border-slate-800' : 'border-stone-200'
                }`}
              >
                <SmartImage
                  src="/fotos/rafael-2r.jpg"
                  fallbacks={[
                    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80'
                  ]}
                  alt="Rafael — 2R Turismo Foz"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 px-3 py-1.5 rounded-xl bg-[#162847]/90 backdrop-blur-xs text-white text-[11px] font-bold flex items-center gap-1.5">
                  <BadgeCheck className="w-4 h-4 text-[#F3C669] shrink-0" />
                  <span>Cadastur & COOP-IGU</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <div>
                <p className="text-xs font-extrabold tracking-[0.22em] text-[#B8864B] uppercase mb-1.5">
                  {extraT.aboutEyebrow}
                </p>
                <h2
                  className={`font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight ${
                    darkMode ? 'text-white' : 'text-[#162847]'
                  }`}
                >
                  {extraT.aboutTitle}
                </h2>
                <p
                  className={`text-sm sm:text-base mt-3 leading-relaxed ${
                    darkMode ? 'text-slate-300' : 'text-stone-600'
                  }`}
                >
                  {extraT.aboutBodyPrefix}
                  <strong
                    className={darkMode ? 'text-white' : 'text-[#162847]'}
                  >
                    {extraT.aboutBodyBrand}
                  </strong>
                  {extraT.aboutBodySuffix}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {extraT.aboutBadges.map((badge, idx) => {
                  const Icon = badge.icon;
                  return (
                    <div
                      key={idx}
                      className={`rounded-xl p-4 border flex items-start gap-3 ${
                        darkMode
                          ? 'bg-[#0F172A] border-slate-800'
                          : 'bg-[#FAF7F2] border-stone-200/80'
                      }`}
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#F59331]/15 text-[#F59331] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div
                          className={`text-xs sm:text-sm font-extrabold ${
                            darkMode ? 'text-slate-100' : 'text-[#162847]'
                          }`}
                        >
                          {badge.title}
                        </div>
                        <p
                          className={`text-xs mt-0.5 ${
                            darkMode ? 'text-slate-400' : 'text-stone-600'
                          }`}
                        >
                          {badge.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* FORMAS DE PAGAMENTO */}
          <div>
            <div className="mb-6">
              <p className="text-xs font-extrabold tracking-[0.22em] text-[#B8864B] uppercase mb-1.5">
                {extraT.paymentEyebrow}
              </p>
              <h2
                className={`font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight ${
                  darkMode ? 'text-white' : 'text-[#162847]'
                }`}
              >
                {extraT.paymentTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {extraT.paymentMethods.map((method, idx) => {
                const Icon = method.icon;
                return (
                  <div
                    key={idx}
                    className={`rounded-2xl p-6 border shadow-xs flex items-start gap-4 ${
                      darkMode
                        ? 'bg-[#111827] border-slate-800'
                        : 'bg-white border-stone-200/80'
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                        darkMode
                          ? 'bg-[#1E293B] text-[#F3C669] border border-slate-700'
                          : 'bg-[#162847] text-[#F3C669]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3
                        className={`text-base font-extrabold ${
                          darkMode ? 'text-white' : 'text-[#162847]'
                        }`}
                      >
                        {method.title}
                      </h3>
                      <p
                        className={`text-xs sm:text-sm mt-1.5 leading-relaxed ${
                          darkMode ? 'text-slate-300' : 'text-stone-600'
                        }`}
                      >
                        {method.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* PERGUNTAS FREQUENTES (FAQ) */}
      <section
        id="faq"
        className={`w-full py-16 sm:py-20 border-b transition-colors ${
          darkMode
            ? 'bg-[#0F172A] border-slate-800/80'
            : 'bg-white border-stone-200/80'
        }`}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-xs font-extrabold tracking-[0.22em] text-[#B8864B] uppercase mb-1.5">
              {extraT.faqEyebrow}
            </p>
            <h2
              className={`font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight ${
                darkMode ? 'text-white' : 'text-[#162847]'
              }`}
            >
              {extraT.faqTitle}
            </h2>
          </div>

          <div className="space-y-3">
            {extraT.faqs.map((faq) => {
              const isOpen = Boolean(openFaqIds[faq.id]);
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border overflow-hidden transition-all ${
                    darkMode
                      ? 'bg-[#111827] border-slate-800'
                      : 'bg-[#FAF7F2] border-stone-200/80'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    className={`w-full px-5 py-4 text-left flex items-center justify-between gap-4 transition cursor-pointer ${
                      darkMode ? 'hover:bg-slate-800/60' : 'hover:bg-stone-100/70'
                    }`}
                  >
                    <span
                      className={`inline-flex items-center gap-2.5 text-xs sm:text-sm font-extrabold ${
                        darkMode ? 'text-slate-100' : 'text-[#162847]'
                      }`}
                    >
                      <HelpCircle className="w-4 h-4 text-[#F59331] shrink-0" />
                      <span>{faq.q}</span>
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#F59331] shrink-0" />
                    ) : (
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 ${
                          darkMode ? 'text-slate-400' : 'text-stone-400'
                        }`}
                      />
                    )}
                  </button>
                  {isOpen && (
                    <div
                      className={`px-5 pb-4 pt-2 border-t text-xs sm:text-sm leading-relaxed ${
                        darkMode
                          ? 'border-slate-800 text-slate-300 bg-[#0B1120]/70'
                          : 'border-stone-200/60 text-stone-600 bg-white'
                      }`}
                    >
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ATENDIMENTO PERSONALIZADO */}
      <section
        className={`w-full py-16 sm:py-20 transition-colors ${
          darkMode ? 'bg-[#0B1120]' : 'bg-[#FAF7F2]'
        }`}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-extrabold tracking-[0.24em] text-[#B8864B] uppercase mb-2">
            {t.customService.eyebrow}
          </p>
          <h2
            className={`font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight ${
              darkMode ? 'text-white' : 'text-[#162847]'
            }`}
          >
            {t.customService.title}
          </h2>
          <p
            className={`text-sm sm:text-base max-w-2xl mx-auto mt-3 leading-relaxed ${
              darkMode ? 'text-slate-300' : 'text-stone-600'
            }`}
          >
            {t.customService.desc}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => openWhatsApp(t.whatsapp.planGreeting)}
              className="px-6 py-3.5 rounded-full bg-[#F59331] hover:bg-[#E07E1E] text-white text-xs sm:text-sm font-extrabold tracking-wider uppercase inline-flex items-center gap-2 shadow-md transition cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              WHATSAPP · {BRAND_CONFIG.whatsappDisplay}
            </button>

            <button
              onClick={() => handleShare(BRAND_CONFIG.name, t.shareCardText)}
              className={`px-6 py-3.5 rounded-full border text-xs sm:text-sm font-extrabold tracking-wider uppercase inline-flex items-center gap-2 transition cursor-pointer ${
                darkMode
                  ? 'bg-[#111827] hover:bg-slate-800 border-slate-700 text-slate-100'
                  : 'bg-white hover:bg-stone-50 border-stone-300 text-[#162847]'
              }`}
            >
              <Share2 className="w-4 h-4" />
              {t.customService.shareCardBtn}
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        className={`w-full border-t pt-14 pb-10 transition-colors ${
          darkMode
            ? 'bg-[#080D1A] border-slate-800'
            : 'bg-[#F3EFE8] border-stone-200/90'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p
              className={`text-[11px] font-extrabold tracking-[0.22em] uppercase ${
                darkMode ? 'text-slate-400' : 'text-[#8C7A6B]'
              }`}
            >
              {t.footer.googleEyebrow}
            </p>
            <h3
              className={`font-script text-3xl sm:text-4xl font-bold mt-1 ${
                darkMode ? 'text-white' : 'text-[#162847]'
              }`}
            >
              {t.footer.googleHeadline}
            </h3>

            <div
              className={`inline-flex flex-wrap items-center justify-center gap-2 mt-3 px-4 py-2 rounded-full border shadow-2xs ${
                darkMode
                  ? 'bg-[#111827] border-slate-800'
                  : 'bg-white border-stone-200/80'
              }`}
            >
              <div className="flex items-center gap-0.5 text-[#F59331]">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-[#F59331] text-[#F59331]"
                  />
                ))}
              </div>
              <span
                className={`text-sm font-extrabold ${
                  darkMode ? 'text-white' : 'text-[#162847]'
                }`}
              >
                {t.footer.ratingValue}
              </span>
              <span
                className={`text-xs ${
                  darkMode ? 'text-slate-400' : 'text-stone-500'
                }`}
              >
                ({t.footer.reviewsCount})
              </span>
              <span
                className={`text-xs font-bold ${
                  darkMode ? 'text-slate-200' : 'text-[#162847]'
                }`}
              >
                {t.footer.agencyLabel}
              </span>
            </div>

            <p
              className={`text-xs sm:text-sm mt-3 leading-relaxed ${
                darkMode ? 'text-slate-300' : 'text-stone-600'
              }`}
            >
              {t.footer.googleBody}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <a
                href={BRAND_CONFIG.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`px-5 py-2.5 rounded-full text-xs font-extrabold tracking-wider uppercase transition ${
                  darkMode
                    ? 'bg-[#F59331] hover:bg-[#E07E1E] text-white'
                    : 'bg-[#162847] hover:bg-[#1F3761] text-white'
                }`}
              >
                {t.footer.rateGoogleBtn}
              </a>
              <button
                onClick={() => setShowReviewsModal(true)}
                className={`px-5 py-2.5 rounded-full border text-xs font-extrabold tracking-wider uppercase transition cursor-pointer ${
                  darkMode
                    ? 'bg-[#111827] hover:bg-slate-800 border-slate-700 text-slate-100'
                    : 'bg-white hover:bg-stone-50 border-stone-300 text-[#162847]'
                }`}
              >
                {t.footer.viewReviewsBtn}
              </button>
            </div>
          </div>

          <div
            className={`border-t pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs ${
              darkMode
                ? 'border-slate-800 text-slate-400'
                : 'border-stone-300/70 text-stone-600'
            }`}
          >
            <div className="flex items-center gap-3">
              <BrandLogo
                sizeClass="w-9 h-9"
                imgError={logoError}
                onImgError={() => setLogoError(true)}
              />
              <div>
                <span
                  className={`font-extrabold ${
                    darkMode ? 'text-slate-100' : 'text-[#162847]'
                  }`}
                >
                  {BRAND_CONFIG.name}
                </span>
                <span className="mx-1.5">·</span>
                <a
                  href="https://cadastur.turismo.gov.br/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`underline ${
                    darkMode ? 'hover:text-white' : 'hover:text-[#162847]'
                  }`}
                >
                  {t.footer.checkCadastur}
                </a>
                <span className="mx-1.5">·</span>
                <span>{t.footer.location}</span>
              </div>
            </div>

            <button
              onClick={() => triggerToast(t.cookieToast)}
              className={`underline cursor-pointer ${
                darkMode
                  ? 'text-slate-400 hover:text-white'
                  : 'text-stone-500 hover:text-[#162847]'
              }`}
            >
              {t.footer.cookiePrefs}
            </button>
          </div>
        </div>
      </footer>

      {/* MODAL DETALHES DO PASSEIO */}
      {selectedTour && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedTourId(null)}
        >
          <div
            className={`rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border ${
              darkMode
                ? 'bg-[#111827] border-slate-800 text-slate-100'
                : 'bg-white border-stone-200 text-[#162847]'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-60 sm:h-72 bg-stone-900">
              <SmartImage
                src={selectedTour.image}
                fallbacks={selectedTour.fallbackImages}
                alt={selectedTour.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <button
                onClick={() => setSelectedTourId(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F59331] text-[10px] font-extrabold uppercase tracking-wider">
                    {selectedTour.countryFlag} {selectedTour.countryLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-white/90 font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    {selectedTour.duration}
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase leading-tight">
                  {selectedTour.title}
                </h3>
              </div>
            </div>

            <div className="p-6 space-y-5">
              <p
                className={`text-sm leading-relaxed ${
                  darkMode ? 'text-slate-300' : 'text-stone-700'
                }`}
              >
                {selectedTour.shortDesc}
              </p>

              {selectedTour.docWarningText && (
                <div
                  className={`p-3.5 rounded-xl border flex items-start gap-2.5 text-xs ${
                    darkMode
                      ? 'bg-red-950/50 border-red-500/30 text-red-200'
                      : 'bg-red-50 border-red-200 text-red-900'
                  }`}
                >
                  <AlertTriangle
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      darkMode ? 'text-red-400' : 'text-red-600'
                    }`}
                  />
                  <div>
                    <strong
                      className={`block font-extrabold uppercase text-[11px] mb-0.5 ${
                        darkMode ? 'text-red-300' : 'text-red-700'
                      }`}
                    >
                      {t.tourModal.docHeading}
                    </strong>
                    <span>{selectedTour.docWarningText}</span>
                  </div>
                </div>
              )}

              <div>
                <h4
                  className={`text-xs font-extrabold uppercase tracking-wider mb-2.5 ${
                    darkMode ? 'text-amber-300' : 'text-[#162847]'
                  }`}
                >
                  {t.tourModal.detailsHeading}
                </h4>
                <ul className="space-y-2">
                  {selectedTour.highlights.map((h, i) => (
                    <li
                      key={i}
                      className={`flex items-start gap-2 text-xs sm:text-sm ${
                        darkMode ? 'text-slate-300' : 'text-stone-700'
                      }`}
                    >
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedTour.notes && (
                <div
                  className={`p-3.5 rounded-xl border flex items-start gap-2 text-xs ${
                    darkMode
                      ? 'bg-amber-950/40 border-amber-500/30 text-amber-200'
                      : 'bg-amber-50 border-amber-200/80 text-amber-900'
                  }`}
                >
                  <Info className="w-4 h-4 text-[#F59331] shrink-0 mt-0.5" />
                  <span>{selectedTour.notes}</span>
                </div>
              )}

              {!selectedTour.consultPrice && !selectedTour.perPerson && (
                <div
                  className={`p-4 rounded-xl border space-y-2.5 ${
                    darkMode
                      ? 'bg-[#0F172A] border-slate-800'
                      : 'bg-[#FAF7F2] border-stone-200'
                  }`}
                >
                  <span
                    className={`block text-xs font-bold ${
                      darkMode ? 'text-slate-200' : 'text-[#162847]'
                    }`}
                  >
                    {t.tourModal.selectVehicleHeading}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setModalVehicleType('car')}
                      className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                        modalVehicleType === 'car'
                          ? darkMode
                            ? 'bg-[#F59331] text-white border-[#F59331]'
                            : 'bg-[#162847] text-white border-[#162847]'
                          : darkMode
                          ? 'bg-[#1E293B] text-slate-200 border-slate-700'
                          : 'bg-white text-[#162847] border-stone-200'
                      }`}
                    >
                      <div className="text-xs font-extrabold">
                        {t.tourModal.carOption}
                      </div>
                      <div className="text-sm font-bold mt-0.5">
                        {formatBRL(selectedTour.priceCar)}
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setModalVehicleType('van')}
                      className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                        modalVehicleType === 'van'
                          ? darkMode
                            ? 'bg-[#F59331] text-white border-[#F59331]'
                            : 'bg-[#162847] text-white border-[#162847]'
                          : darkMode
                          ? 'bg-[#1E293B] text-slate-200 border-slate-700'
                          : 'bg-white text-[#162847] border-stone-200'
                      }`}
                    >
                      <div className="text-xs font-extrabold">
                        {t.tourModal.vanOption}
                      </div>
                      <div className="text-sm font-bold mt-0.5">
                        {selectedTour.priceVan
                          ? formatBRL(selectedTour.priceVan)
                          : t.catalog.consultPrice}
                      </div>
                    </button>
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
                <button
                  onClick={() => {
                    addToCart(selectedTour, modalVehicleType);
                    setSelectedTourId(null);
                  }}
                  className={`flex-1 py-3 px-4 rounded-full border text-xs font-extrabold uppercase tracking-wider cursor-pointer ${
                    darkMode
                      ? 'border-slate-700 text-slate-100 hover:bg-slate-800'
                      : 'border-[#162847] text-[#162847] hover:bg-stone-50'
                  }`}
                >
                  {t.tourModal.addToCart}
                </button>
                <button
                  onClick={() => {
                    const chosenLabel = selectedTour.consultPrice
                      ? t.catalog.consultPrice
                      : selectedTour.perPerson
                      ? `${t.cart.vehicleLabels.perPerson} (${formatBRL(
                          selectedTour.priceCar
                        )})`
                      : modalVehicleType === 'van'
                      ? `${t.tourModal.vanOption} (${
                          selectedTour.priceVan
                            ? formatBRL(selectedTour.priceVan)
                            : t.catalog.consultPrice
                        })`
                      : `${t.tourModal.carOption} (${formatBRL(
                          selectedTour.priceCar
                        )})`;
                    openWhatsApp(
                      t.whatsapp.modalBook(selectedTour.title, chosenLabel)
                    );
                  }}
                  className="flex-1 py-3 px-4 rounded-full bg-[#F59331] hover:bg-[#E07E1E] text-white text-xs font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  {t.tourModal.bookWhatsapp}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* GAVETA DO CARRINHO / ROTEIRO */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex justify-end"
          onClick={() => setIsCartOpen(false)}
        >
          <div
            className={`w-full max-w-md h-full flex flex-col justify-between shadow-2xl border-l ${
              darkMode
                ? 'bg-[#111827] border-slate-800 text-slate-100'
                : 'bg-white border-stone-200 text-[#162847]'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`p-5 border-b flex items-center justify-between ${
                darkMode ? 'border-slate-800' : 'border-stone-200'
              }`}
            >
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-[#F59331]" />
                <h3
                  className={`font-display text-xl font-bold uppercase ${
                    darkMode ? 'text-white' : 'text-[#162847]'
                  }`}
                >
                  {t.cart.title}
                </h3>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className={`w-8 h-8 rounded-full flex items-center justify-center cursor-pointer ${
                  darkMode
                    ? 'hover:bg-slate-800 text-slate-400'
                    : 'hover:bg-stone-100 text-stone-600'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {hydratedCart.length === 0 ? (
                <div className="text-center py-12 space-y-2">
                  <ShoppingCart
                    className={`w-10 h-10 mx-auto ${
                      darkMode ? 'text-slate-700' : 'text-stone-300'
                    }`}
                  />
                  <p
                    className={`text-sm font-bold ${
                      darkMode ? 'text-slate-200' : 'text-[#162847]'
                    }`}
                  >
                    {t.cart.emptyTitle}
                  </p>
                  <p
                    className={`text-xs max-w-xs mx-auto ${
                      darkMode ? 'text-slate-400' : 'text-stone-500'
                    }`}
                  >
                    {t.cart.emptyDesc}
                  </p>
                </div>
              ) : (
                hydratedCart.map((item) => (
                  <div
                    key={item.cartKey}
                    className={`p-3.5 rounded-xl border space-y-2.5 ${
                      darkMode
                        ? 'bg-[#0F172A] border-slate-800'
                        : 'bg-[#FAF7F2] border-stone-200/80'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#B8864B]">
                          {item.countryLabel}
                        </span>
                        <h4
                          className={`text-xs font-extrabold leading-snug ${
                            darkMode ? 'text-slate-100' : 'text-[#162847]'
                          }`}
                        >
                          {item.title}
                        </h4>
                        <p
                          className={`text-[11px] ${
                            darkMode ? 'text-slate-400' : 'text-stone-500'
                          }`}
                        >
                          {item.vehicleLabel}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.cartKey)}
                        title={t.cart.removeItemTitle}
                        className="text-stone-400 hover:text-red-500 p-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <div
                        className={`inline-flex items-center gap-2 border rounded-full px-2 py-0.5 ${
                          darkMode
                            ? 'bg-[#1E293B] border-slate-700'
                            : 'bg-white border-stone-200'
                        }`}
                      >
                        <button
                          onClick={() => updateCartQty(item.cartKey, -1)}
                          className={`w-5 h-5 flex items-center justify-center cursor-pointer ${
                            darkMode
                              ? 'text-slate-300 hover:text-white'
                              : 'text-stone-600 hover:text-[#162847]'
                          }`}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span
                          className={`text-xs font-extrabold w-4 text-center ${
                            darkMode ? 'text-white' : 'text-[#162847]'
                          }`}
                        >
                          {item.qty}
                        </span>
                        <button
                          onClick={() => updateCartQty(item.cartKey, 1)}
                          className={`w-5 h-5 flex items-center justify-center cursor-pointer ${
                            darkMode
                              ? 'text-slate-300 hover:text-white'
                              : 'text-stone-600 hover:text-[#162847]'
                          }`}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span
                        className={`text-xs font-extrabold ${
                          darkMode ? 'text-amber-300' : 'text-[#162847]'
                        }`}
                      >
                        {item.isConsult
                          ? t.catalog.consultPrice
                          : item.priceDisplayOverride
                          ? `${item.qty}x ${item.priceDisplayOverride}`
                          : formatBRL(item.price * item.qty)}
                      </span>
                    </div>
                  </div>
                ))
              )}

              {hydratedCart.length > 0 && (
                <div
                  className={`space-y-3 pt-2 border-t ${
                    darkMode ? 'border-slate-800' : 'border-stone-200'
                  }`}
                >
                  <div>
                    <label
                      className={`block text-[11px] font-bold mb-1 ${
                        darkMode ? 'text-slate-300' : 'text-stone-600'
                      }`}
                    >
                      <Calendar className="w-3.5 h-3.5 inline mr-1 text-[#F59331]" />
                      {t.cart.travelDateLabel}
                    </label>
                    <input
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className={`w-full px-3 py-2 rounded-xl border text-xs ${
                        darkMode
                          ? 'bg-[#0F172A] border-slate-700 text-slate-100'
                          : 'border-stone-200 text-[#162847]'
                      }`}
                    />
                  </div>

                  <div>
                    <label
                      className={`block text-[11px] font-bold mb-1 ${
                        darkMode ? 'text-slate-300' : 'text-stone-600'
                      }`}
                    >
                      <Users className="w-3.5 h-3.5 inline mr-1 text-[#F59331]" />
                      {t.cart.travelersCountLabel}
                    </label>
                    <input
                      type="text"
                      value={travelersCount}
                      onChange={(e) => {
                        setTravelersEdited(true);
                        setTravelersCount(e.target.value);
                      }}
                      placeholder={t.cart.travelersPlaceholder}
                      className={`w-full px-3 py-2 rounded-xl border text-xs ${
                        darkMode
                          ? 'bg-[#0F172A] border-slate-700 text-slate-100 placeholder:text-slate-500'
                          : 'border-stone-200 text-[#162847]'
                      }`}
                    />
                  </div>
                </div>
              )}
            </div>

            {hydratedCart.length > 0 && (
              <div
                className={`p-5 border-t space-y-3 ${
                  darkMode
                    ? 'border-slate-800 bg-[#0F172A]'
                    : 'border-stone-200 bg-[#FAF7F2]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-bold ${
                      darkMode ? 'text-slate-300' : 'text-stone-600'
                    }`}
                  >
                    {t.cart.estimatedTotal}
                  </span>
                  <div className="text-right">
                    <span
                      className={`text-lg font-extrabold block ${
                        darkMode ? 'text-amber-300' : 'text-[#162847]'
                      }`}
                    >
                      {formatBRL(cartTotal)}
                    </span>
                    <span
                      className={`text-[10px] ${
                        darkMode ? 'text-slate-400' : 'text-stone-500'
                      }`}
                    >
                      {t.cart.installmentsNote}
                      {hasConsultItems ? ` ${t.cart.plusConsult}` : ''}
                    </span>
                  </div>
                </div>

                <button
                  onClick={sendCartToWhatsApp}
                  className="w-full py-3.5 px-4 rounded-full bg-[#25D366] hover:bg-[#1EBD59] text-white text-xs font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-2 shadow-md transition cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  {t.cart.sendWhatsappBtn}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODAL DEPOIMENTOS */}
      {showReviewsModal && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowReviewsModal(false)}
        >
          <div
            className={`rounded-2xl max-w-xl w-full max-h-[85vh] overflow-y-auto p-6 shadow-2xl space-y-4 border ${
              darkMode
                ? 'bg-[#111827] border-slate-800 text-slate-100'
                : 'bg-white border-stone-200 text-[#162847]'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`flex items-center justify-between border-b pb-3 ${
                darkMode ? 'border-slate-800' : 'border-stone-200'
              }`}
            >
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#F59331]">
                  {t.reviewsModal.googleBadge}
                </span>
                <h3
                  className={`font-display text-2xl font-bold uppercase ${
                    darkMode ? 'text-white' : 'text-[#162847]'
                  }`}
                >
                  {t.reviewsModal.title}
                </h3>
              </div>
              <button
                onClick={() => setShowReviewsModal(false)}
                className={`w-8 h-8 rounded-full flex items-center justify-center cursor-pointer ${
                  darkMode ? 'hover:bg-slate-800' : 'hover:bg-stone-100'
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              {localizedReviews.map((rev, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border space-y-1.5 ${
                    darkMode
                      ? 'bg-[#0F172A] border-slate-800'
                      : 'bg-[#FAF7F2] border-stone-200/80'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-extrabold ${
                        darkMode ? 'text-slate-100' : 'text-[#162847]'
                      }`}
                    >
                      {rev.name} ·{' '}
                      <span
                        className={`font-normal ${
                          darkMode ? 'text-slate-400' : 'text-stone-500'
                        }`}
                      >
                        {rev.origin}
                      </span>
                    </span>
                    <div className="flex text-[#F59331]">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5 fill-[#F59331] text-[#F59331]"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-[11px] font-semibold text-[#B8864B]">
                    {rev.tour}
                  </p>
                  <p
                    className={`text-xs leading-relaxed ${
                      darkMode ? 'text-slate-300' : 'text-stone-700'
                    }`}
                  >
                    “{rev.text}”
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* LIGHTBOX FROTA */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightboxPhoto(null)}
              className="absolute -top-10 right-0 text-white hover:text-[#F59331] flex items-center gap-1 text-xs font-bold uppercase cursor-pointer"
            >
              <X className="w-5 h-5" /> Fechar
            </button>
            <img
              src={lightboxPhoto.src}
              alt={lightboxPhoto.alt}
              className="w-full max-h-[80vh] object-contain rounded-xl"
            />
          </div>
        </div>
      )}

      {/* TOAST */}
      {toastMsg && (
        <div
          className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-50 text-xs font-bold px-4 py-2.5 rounded-full shadow-xl border ${
            darkMode
              ? 'bg-[#1E293B] text-amber-200 border-amber-400/30'
              : 'bg-[#162847] text-white border-white/15'
          }`}
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <SafeBoundary>
      <AppContent />
    </SafeBoundary>
  );
}
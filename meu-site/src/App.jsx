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
  ArrowRight,
  Users,
  ShieldCheck,
  Sparkles,
  Snowflake,
  Briefcase,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  Calendar,
  Info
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
// CONFIGURAÇÃO DA MARCA 2R TURISMO & CONTATOS (EDITE AQUI FACILMENTE)
// ============================================================================
const BRAND_CONFIG = {
  name: '2R Turismo',
  tagline: 'AGÊNCIA DE TURISMO',
  subtitleTitle: 'Tríplice Fronteira',
  subtitleRole: 'RECEPTIVO & PASSEIOS PRIVATIVOS',
  logoPath: '/fotos/logo-2r.jpg',
  whatsappNumber: '5545999999999', // Substitua pelo número real com DDI + DDD
  instagramHandle: '@2rturismo',
  instagramUrl: 'https://instagram.com/',
  googleReviewUrl: 'https://google.com',
  institutoOncaUrl: 'https://www.jaguar.org.br/'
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

// ============================================================================
// DADOS DO CATÁLOGO (PASSEIOS, INGRESSOS, TRANSFERS, GASTRONOMIA)
// ============================================================================
const CATALOG_ITEMS = [
  // PASSEIOS
  {
    id: 'cataratas-br',
    category: 'passeios',
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    tag: 'PRIVATIVO',
    title: 'CATARATAS BRASILEIRAS COM GUIA',
    priceCar: 500,
    priceVan: 850,
    duration: '4h a 5h',
    image:
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80'
    ],
    shortDesc:
      'Passeio guiado pelo Parque Nacional do Iguaçu com acompanhamento personalizado e paradas nos melhores mirantes.',
    highlights: [
      'Busca e retorno no seu hotel ou Airbnb em Foz do Iguaçu',
      'Acompanhamento de equipe credenciada (Cadastur)',
      'Suporte na compra de ingressos e organização de horários',
      'Opção de combinar com Parque das Aves ou Macuco Safari'
    ],
    notes: 'Ingressos do Parque Nacional não estão incluídos no valor do transporte.'
  },
  {
    id: 'city-tour-foz',
    category: 'passeios',
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    tag: 'PRIVATIVO',
    title: 'CITY TOUR FOZ DO IGUAÇU',
    priceCar: 400,
    priceVan: 700,
    duration: '4h',
    image:
      'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1000&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=80'
    ],
    shortDesc:
      'Conheça os principais pontos culturais e históricos de Foz: Marco das Três Fronteiras, Mesquita Omar Ibn Al-Khattab e Templo Budista.',
    highlights: [
      'Roteiro flexível adaptado ao ritmo da sua família ou grupo',
      'Paradas estratégicas para fotos e explicação histórica local',
      'Dicas exclusivas de gastronomia e comércio na cidade',
      'Veículo climatizado à disposição durante todo o trajeto'
    ],
    notes: 'Taxa de entrada no Marco das Três Fronteiras não inclusa.'
  },
  {
    id: 'cataratas-ar',
    category: 'passeios',
    country: 'ARGENTINA',
    countryFlag: '🇦🇷',
    tag: 'PRIVATIVO',
    title: 'CATARATAS ARGENTINA COM GUIA',
    priceCar: 600,
    priceVan: 980,
    duration: '6h a 7h',
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80'
    ],
    shortDesc:
      'Explore os circuitos Superior, Inferior e a impressionante Garganta do Diabo no Parque Nacional Iguazú com total tranquilidade na aduana.',
    highlights: [
      'Auxílio completo nos trâmites de imigração Brasil / Argentina',
      'Roteiro otimizado para aproveitar os três circuitos do parque',
      'Equipe experiente com conhecimento das trilhas e horários de trem',
      'Conforto porta a porta sem espera por ônibus ou filas de táxi'
    ],
    notes: 'Obrigatório portar RG original (emitido há menos de 10 anos) ou Passaporte válido.'
  },
  {
    id: 'argentina-by-night',
    category: 'passeios',
    country: 'ARGENTINA',
    countryFlag: '🇦🇷',
    tag: 'PRIVATIVO',
    title: 'ARGENTINA BY NIGHT',
    priceCar: 480,
    priceVan: 820,
    duration: '4h a 5h',
    image:
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=80',
    shortDesc:
      'Noite especial em Puerto Iguazú com parada na Feirinha, degustação de azeites e queijos, Duty Free Shop e jantar típico argentino.',
    highlights: [
      'Visita à famosa Feirinha de Puerto Iguazú (picadas, vinhos e alfajores)',
      'Indicação e reserva nos melhores restaurantes de carnes argentinas',
      'Parada opcional no Duty Free Shop Puerto Iguazú',
      'Retorno seguro ao hotel no horário combinado com o grupo'
    ],
    notes: 'Documentação internacional obrigatória para travessia da fronteira.'
  },
  {
    id: 'compras-paraguai',
    category: 'passeios',
    country: 'PARAGUAI',
    countryFlag: '🇵🇾',
    tag: 'PRIVATIVO',
    title: 'COMPRAS NO PARAGUAI',
    priceCar: 450,
    priceVan: 780,
    duration: '5h a 6h',
    image:
      'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1000&q=80',
    shortDesc:
      'Vá às compras em Ciudad del Este com segurança, orientação sobre lojas oficiais e suporte completo durante todo o período.',
    highlights: [
      'Orientação sobre lojas confiáveis (Cellshop, Shopping China, Nissei, etc.)',
      'Guarda segura das compras no veículo climatizado entre uma loja e outra',
      'Acompanhamento na travessia da Ponte da Amizade',
      'Dicas sobre cota de isenção alfandegária'
    ],
    notes: 'Obrigatório documento oficial com foto (RG recente, CNH física/digital ou Passaporte).'
  },
  {
    id: 'city-tour-paraguai',
    category: 'passeios',
    country: 'PARAGUAI',
    countryFlag: '🇵🇾',
    tag: 'PRIVATIVO',
    title: 'CITY TOUR PARAGUAI',
    priceCar: 750,
    priceVan: 1150,
    duration: '6h',
    image:
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1000&q=80',
    shortDesc:
      'Descubra além das compras: Saltos del Monday, Usina de Itaipu lado paraguaio, Lago de la República e Catedral San Blas.',
    highlights: [
      'Visita às quedas dos Saltos del Monday em Presidente Franco',
      'Roteiro cultural por Ciudad del Este e Hernandarias',
      'Transporte exclusivo com paradas para fotos e almoço típico',
      'Atendimento bilíngue com total domínio da região'
    ],
    notes: 'Ingressos nos atrativos do Paraguai não estão incluídos.'
  },

  // INGRESSOS
  {
    id: 'ingresso-parque-aves',
    category: 'ingressos',
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    tag: 'FACILITADO',
    title: 'PARQUE DAS AVES + ASSESSORIA',
    priceCar: 90,
    priceVan: 90,
    perPerson: true,
    duration: '2h',
    image:
      'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=1000&q=80',
    shortDesc:
      'Emissão antecipada sem fila para o maior parque de aves da América Latina, bem em frente às Cataratas.',
    highlights: [
      'Entrada com horário agendado sem filas na bilheteria',
      'Viveiros de imersão com araras, tucanos e flamingos',
      'Combina perfeitamente com o passeio das Cataratas Brasileiras'
    ],
    notes: 'Valor por pessoa (consulte tarifas reduzidas para estudantes, crianças e 60+).'
  },
  {
    id: 'ingresso-marco-fronteiras',
    category: 'ingressos',
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    tag: 'FACILITADO',
    title: 'MARCO DAS TRÊS FRONTEIRAS',
    priceCar: 55,
    priceVan: 55,
    perPerson: true,
    duration: '2h30',
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=80',
    shortDesc:
      'Pôr do sol inesquecível no encontro dos rios Iguaçu e Paraná com apresentações culturais típicas.',
    highlights: [
      'Show cultural das três nações ao entardecer',
      'Vista panorâmica para Argentina e Paraguai',
      'Estrutura completa com restaurante Cabeza de Vaca'
    ],
    notes: 'Valor por pessoa.'
  },

  // TRANSFERS
  {
    id: 'transfer-aeroporto-igu',
    category: 'transfers',
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    tag: 'PRIVATIVO',
    title: 'TRANSFER AEROPORTO FOZ (IGU)',
    priceCar: 160,
    priceVan: 320,
    duration: '30 a 45 min',
    image:
      'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1000&q=80',
    shortDesc:
      'Recepção personalizada no desembarque do Aeroporto Internacional de Foz do Iguaçu direto para seu hotel.',
    highlights: [
      'Monitoramento em tempo real do horário do seu voo',
      'Recepção com placa nominal 2R Turismo no saguão de desembarque',
      'Veículo amplo para bagagens e ar-condicionado'
    ],
    notes: 'Valor por trecho para hotéis na região central ou Av. das Cataratas.'
  },
  {
    id: 'transfer-aeroporto-igr',
    category: 'transfers',
    country: 'ARGENTINA',
    countryFlag: '🇦🇷',
    tag: 'PRIVATIVO',
    title: 'TRANSFER AEROPORTO PUERTO IGUAZÚ (IGR)',
    priceCar: 340,
    priceVan: 580,
    duration: '50 min',
    image:
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1000&q=80',
    shortDesc:
      'Traslado internacional seguro entre o Aeroporto Cataratas del Iguazú (Argentina) e hotéis em Foz do Iguaçu.',
    highlights: [
      'Assistência completa na aduana argentina e brasileira',
      'Sem troca de carro na fronteira: viagem direta porta a porta',
      'Pontualidade garantida para voos nacionais e internacionais'
    ],
    notes: 'Necessário documento válido para travessia internacional.'
  },

  // GASTRONOMIA
  {
    id: 'noite-italiana-rafain',
    category: 'gastronomia',
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    tag: 'EXPERIÊNCIA',
    title: 'JANTAR COM SHOW LATINO-AMERICANO',
    priceCar: 240,
    priceVan: 420,
    duration: '3h30',
    image:
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1000&q=80',
    shortDesc:
      'Transporte privativo ida e volta com reserva garantida para uma das noites gastronômicas mais tradicionais de Foz.',
    highlights: [
      'Reserva de mesa bem posicionada sem preocupação com horário',
      'Motorista aguardando para retorno imediato após o show',
      'Ideal para casais, famílias e grupos'
    ],
    notes: 'Valor referente ao transporte privativo + assessoria de reserva.'
  },
  {
    id: 'rota-parrilla-puerto',
    category: 'gastronomia',
    country: 'ARGENTINA',
    countryFlag: '🇦🇷',
    tag: 'EXPERIÊNCIA',
    title: 'ROTA DA PARRILLA & VINHOS EM PUERTO IGUAZÚ',
    priceCar: 460,
    priceVan: 790,
    duration: '4h',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
    shortDesc:
      'Curadoria dos melhores cortes argentinos (Bife de Chorizo e Ojo de Bife) harmonizados com rótulos Mendoza.',
    highlights: [
      'Curadoria entre El Quincho del Tío Querido, Aqva ou La Rueda',
      'Parada em vinoteca selecionada para compras de rótulos',
      'Travessia de fronteira tranquila e motorista dedicado'
    ],
    notes: 'Consumo no restaurante pago diretamente no local.'
  }
];

// ============================================================================
// FROTA PRIVATIVA REAL (ARQUIVOS EM /public/fotos/)
// ============================================================================
const FLEET_DATA = [
  {
    id: 'spin',
    badge: 'ATÉ 6 PASSAGEIROS',
    name: 'Chevrolet Spin Executiva',
    subtitle: 'Ideal para casais, famílias e pequenos grupos com agilidade nas fronteiras',
    capacity: 6,
    luggage: 'Até 4 malas grandes',
    basePrice: 400,
    specs: [
      { icon: Users, label: 'Até 6 passageiros + guia' },
      { icon: Snowflake, label: 'Ar-condicionado integral' },
      { icon: ShieldCheck, label: 'Credenciada COOP-IGU & Cadastur' },
      { icon: Briefcase, label: 'Amplo porta-malas para compras' }
    ],
    photos: [
      {
        src: '/fotos/1bd9a186-c754-413b-984d-e7d5dc6cb2eb.jpg',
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
            title: 'Registro Legalizado',
            desc: 'Identificação fiscal e autorização turística visível para fiscalização rápida nas aduanas.'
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
      {
        src: '/fotos/b916343e-dcb7-4c51-992b-60d31596214e.jpg',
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
      }
    ]
  },
  {
    id: 'van',
    badge: '7 A 15 PASSAGEIROS',
    name: 'Van Executiva Climatizada',
    subtitle: 'Perfeita para famílias grandes, grupos de amigos e excursões privativas',
    capacity: 15,
    luggage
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
  Info,
  BadgeCheck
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
  whatsappNumber: '5545920005513', // Substitua pelo número real com DDI + DDD
  instagramHandle: '@2rturismo_foz',
  instagramUrl: 'https://instagram.com/2rturismo_foz',
  googleReviewUrl: 'https://www.google.com/maps/place/2R+Turismo+Foz/@-35.2465779,-84.8424529,4z/data=!4m8!3m7!1s0xa91bcecf8af6e10d:0x12ead75650646c6b!8m2!3d-37.2048565!4d-63.5989752!9m1!1b1!16s%2Fg%2F11zx6pqfkq?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D',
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
// DADOS DO CATÁLOGO OFICIAL 2R TURISMO (PRECIFICAÇÃO ATUALIZADA)
// ============================================================================
const CATALOG_ITEMS = [
  {
    id: 'cataratas-brasileiras',
    categories: ['passeios', 'transfers'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    tag: 'PROMOÇÃO',
    title: 'CATARATAS BRASILEIRAS – UMA DAS 7 MARAVILHAS',
    priceCar: 200.0,
    oldPriceCar: 299.0,
    duration: '4h a 5h',
    image:
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80'
    ],
    shortDesc:
      'Cataratas do Iguaçu – Lado Brasileiro. Encante-se com uma das 7 Maravilhas da Natureza com transporte privativo porta a porta.',
    highlights: [
      'Busca e retorno no seu hotel ou Airbnb em Foz do Iguaçu',
      'Transporte privativo climatizado com equipe credenciada (Cadastur)',
      'Suporte na compra antecipada de ingressos e horários',
      'Opção de combinar com Parque das Aves ou Macuco Safári'
    ],
    notes: 'Valor referente ao transporte privativo por grupo (até 6 pessoas). Ingressos não inclusos.'
  },
  {
    id: 'cataratas-argentinas',
    categories: ['passeios'],
    country: 'ARGENTINA',
    countryFlag: '🇦🇷',
    tag: 'PROMOÇÃO',
    title: 'CATARATAS ARGENTINAS – VISTA DA GARGANTA DO DIABO',
    priceCar: 500.0,
    oldPriceCar: 700.0,
    duration: '6h a 7h',
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80'
    ],
    shortDesc:
      'Cataratas do Iguaçu – Lado Argentino. Experiência completa pelos circuitos Superior, Inferior e a impressionante Garganta do Diabo.',
    highlights: [
      'Auxílio completo nos trâmites de aduana Brasil / Argentina',
      'Roteiro otimizado para aproveitar os três circuitos do parque',
      'Conforto porta a porta sem espera por ônibus ou filas de táxi',
      'Veículo exclusivo aguardando seu grupo durante todo o passeio'
    ],
    notes: 'Obrigatório portar RG original (emitido há menos de 10 anos) ou Passaporte válido.'
  },
  {
    id: 'transporte-cataratas-ar-jantar-comercio',
    categories: ['passeios', 'gastronomia'],
    country: 'ARGENTINA',
    countryFlag: '🇦🇷',
    tag: 'COMBO COMPLETO',
    title: 'TRANSPORTE CATARATAS ARGENTINA, JANTAR E COMÉRCIO',
    priceCar: 700.0,
    oldPriceCar: 850.0,
    duration: 'Dia inteiro + Noite',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80'
    ],
    shortDesc:
      'Transporte Cataratas Argentina + Almoço/Jantar e Comércio em Puerto Iguazú em um roteiro completo sem pressa.',
    highlights: [
      'Passeio nas Cataratas Argentinas durante o dia',
      'Parada no comércio local e Feirinha de Puerto Iguazú',
      'Curadoria e reserva para almoço ou jantar típico argentino',
      'Assistência completa na fronteira ida e volta'
    ],
    notes: 'Documentação internacional obrigatória. Ingressos e refeições pagos à parte.'
  },
  {
    id: 'by-night-argentina',
    categories: ['passeios', 'gastronomia'],
    country: 'ARGENTINA',
    countryFlag: '🇦🇷',
    tag: 'PROMOÇÃO',
    title: 'BY NIGHT NA ARGENTINA',
    priceCar: 399.99,
    oldPriceCar: 650.0,
    duration: '4h a 5h',
    image:
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=80',
    shortDesc:
      'Duty Free Argentina + Feirinha de Puerto Iguazú + passeio noturno gastronômico com degustação de vinhos, queijos e alfajores.',
    highlights: [
      'Parada no Duty Free Shop Puerto Iguazú',
      'Visita à tradicional Feirinha de Puerto Iguazú (azeites, picadas e vinhos)',
      'Indicação dos melhores restaurantes de carnes e massas argentinas',
      'Retorno seguro ao seu hotel em Foz do Iguaçu'
    ],
    notes: 'Obrigatório RG original (menos de 10 anos) ou Passaporte válido.'
  },
  {
    id: 'city-tour-paraguai-compras',
    categories: ['passeios'],
    country: 'PARAGUAI',
    countryFlag: '🇵🇾',
    tag: 'PROMOÇÃO',
    title: 'CITY TOUR PARAGUAI (COMPRAS)',
    priceCar: 400.0,
    oldPriceCar: 600.0,
    duration: '5h a 6h',
    image:
      'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1000&q=80',
    shortDesc:
      'Tour de compras no Paraguai (Ciudad del Este) nas melhores lojas oficiais com segurança, orientação e veículo à disposição.',
    highlights: [
      'Roteiro pelas lojas confiáveis (Cellshop, Shopping China, Nissei, etc.)',
      'Guarda segura das compras no veículo climatizado entre uma parada e outra',
      'Travessia tranquila pela Ponte Internacional da Amizade',
      'Dicas práticas sobre cota de isenção alfandegária'
    ],
    notes: 'Obrigatório documento oficial com foto (RG recente, CNH física/digital ou Passaporte).'
  },
  {
    id: 'city-tour-foz-iguacu',
    categories: ['passeios'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    tag: 'PRIVATIVO',
    title: 'CITY TOUR FOZ DO IGUAÇU',
    priceCar: 349.99,
    oldPriceCar: null,
    duration: '4h',
    image:
      'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1000&q=80',
    shortDesc:
      'Conheça as belezas da região trinacional com a 2R Turismo em um roteiro panorâmico pelos principais cartões-postais de Foz.',
    highlights: [
      'Roteiro privativo adaptado ao ritmo da sua família ou grupo',
      'Paradas estratégicas para fotos e dicas locais exclusivas',
      'Busca e retorno no hotel ou Airbnb',
      'Veículo climatizado credenciado COOP-IGU'
    ],
    notes: 'Ingressos nos atrativos pagos diretamente nas bilheterias, quando aplicável.'
  },
  {
    id: 'roteiro-city-tour-cultura-fe',
    categories: ['passeios'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    tag: 'CULTURAL',
    title: 'ROTEIRO CITY TOUR: CULTURA E FÉ',
    priceCar: 400.0,
    oldPriceCar: null,
    duration: '4h',
    image:
      'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1000&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1000&q=80'
    ],
    shortDesc:
      'Roteiro City Tour: Cultura e Fé passando pelo Templo Budista Chen Tien, Mesquita Omar Ibn Al-Khattab e Catedral Nossa Senhora de Guadalupe.',
    highlights: [
      'Visita ao Templo Budista Chen Tien com vista panorâmica do Rio Paraná',
      'Conhecimento cultural na Mesquita Omar Ibn Al-Khattab',
      'Visita à imponente Catedral Nossa Senhora de Guadalupe',
      'Acompanhamento privativo com paradas tranquilas para visitação'
    ],
    notes: 'Recomenda-se vestimenta adequada para entrada nos templos religiosos.'
  },
  {
    id: 'parque-das-aves',
    categories: ['passeios', 'transfers'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    tag: 'PROMOÇÃO',
    title: 'PARQUE DAS AVES – CONTATO DIRETO COM A NATUREZA',
    priceCar: 200.0,
    oldPriceCar: 300.0,
    duration: '2h a 3h',
    image:
      'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=1000&q=80',
    shortDesc:
      'Transporte privativo ida e volta para o Parque das Aves. Um verdadeiro paraíso natural com viveiros de imersão da Mata Atlântica.',
    highlights: [
      'Transporte privativo porta a porta sem preocupação com estacionamento',
      'Viveiros de imersão com araras, tucanos, flamingos e harpias',
      'Pode ser combinado no mesmo dia das Cataratas Brasileiras',
      'Assessoria na compra antecipada dos ingressos'
    ],
    notes: 'Valor referente ao transporte privativo por grupo. Ingressos não inclusos.'
  },
  {
    id: 'dreams-park-show',
    categories: ['passeios', 'transfers'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    tag: 'PROMOÇÃO',
    title: 'DREAMS PARK SHOW – DIVERSÃO PARA TODA A FAMÍLIA',
    priceCar: 200.0,
    oldPriceCar: 300.0,
    duration: '3h',
    image:
      'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?auto=format&fit=crop&w=1000&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1000&q=80'
    ],
    shortDesc:
      'Transporte privativo para o Complexo Dreams Park Show: Museu de Cera, Vale dos Dinossauros, Maravilhas do Mundo, Ice Bar e Motor Show.',
    highlights: [
      'Transporte exclusivo ida e volta para toda a família',
      'Acesso prático às 5 atrações do complexo na Av. das Cataratas',
      'Horário flexível combinado diretamente com o motorista',
      'Conforto e ar-condicionado na ida e no retorno'
    ],
    notes: 'Valor referente ao transporte privativo por grupo. Ingressos do complexo à parte.'
  },
  {
    id: 'movie-cars-entertainment',
    categories: ['passeios', 'transfers'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    tag: 'PROMOÇÃO',
    title: 'MOVIE CARS ENTERTAINMENT – CARROS DE FILMES',
    priceCar: 200.99,
    oldPriceCar: 300.99,
    duration: '2h30',
    image:
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=80',
    shortDesc:
      'Transporte até o Movie Cars Foz do Iguaçu. Cenários cinematográficos com mais de 50 veículos icônicos de filmes, séries e desenhos.',
    highlights: [
      'Transporte privativo ida e volta do seu hotel até o parque temático',
      'Cenários imersivos de De Volta para o Futuro, Caça-Fantasmas, Velozes e Furiosos e mais',
      'Ideal para fotos em família e fãs de cinema',
      'Suporte na reserva de combos com Wonder Park / Show das Águas'
    ],
    notes: 'Valor referente ao transporte privativo por grupo. Ingressos não inclusos.'
  },
  {
    id: 'itaipu-binacional-panoramico',
    categories: ['passeios', 'transfers'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    tag: 'PROMOÇÃO',
    title: 'ITAIPU BINACIONAL (PANORÂMICO)',
    priceCar: 200.0,
    oldPriceCar: 300.0,
    duration: '3h',
    image:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1000&q=80'
    ],
    shortDesc:
      'Transporte privativo até a Usina Hidrelétrica de Itaipu para realizar o passeio Panorâmico e conhecer uma das maiores obras de engenharia do mundo.',
    highlights: [
      'Busca no hotel e traslado direto ao Centro de Visitantes de Itaipu',
      'Auxílio no agendamento do horário do Passeio Panorâmico ou Especial',
      'Motorista aguardando para retorno confortável após a visita',
      'Possibilidade de combinar com Templo Budista na região norte'
    ],
    notes: 'Valor referente ao transporte privativo por grupo. Ingressos Itaipu não inclusos.'
  },
  {
    id: 'marco-tres-fronteiras',
    categories: ['passeios', 'transfers'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    tag: 'PROMOÇÃO',
    title: 'MARCO DAS TRÊS FRONTEIRAS – PÔR DO SOL E SHOW',
    priceCar: 200.0,
    oldPriceCar: 300.0,
    duration: '3h',
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=80',
    shortDesc:
      'Transporte privativo para um dos pontos mais encantadores de Foz: pôr do sol no encontro dos rios Iguaçu e Paraná com apresentações culturais.',
    highlights: [
      'Chegada no horário ideal para apreciar o pôr do sol trinacional',
      'Shows culturais típicos de Brasil, Argentina e Paraguai à noite',
      'Retorno garantido após o encerramento das apresentações',
      'Sem espera por transporte por aplicativo no fim da noite'
    ],
    notes: 'Valor referente ao transporte privativo por grupo. Ingresso de entrada não incluso.'
  },
  {
    id: 'macuco-safari-cataratas',
    categories: ['ingressos', 'passeios'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    tag: 'INGRESSO / EXPERIÊNCIA',
    title: 'MACUCO SAFÁRI CATARATAS',
    priceCar: 386.0,
    oldPriceCar: null,
    perPerson: true,
    duration: '2h',
    image:
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=80',
    fallbackImages: [
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1000&q=80'
    ],
    shortDesc:
      'Um dos cartões-postais mais emocionantes de Foz do Iguaçu: trilha ecológica pela selva e passeio de barco bimotor até bem perto das quedas.',
    highlights: [
      'Trilha interpretativa de 2 km em veículo elétrico pela Mata Atlântica',
      'Navegação emocionante no Rio Iguaçu com banho nas quedas das Cataratas',
      'Emissão facilitada com suporte da equipe 2R Turismo',
      'Realizado dentro do Parque Nacional do Iguaçu'
    ],
    notes: 'Valor por pessoa (R$ 386,00). Ingresso de acesso ao Parque Nacional adquirido à parte.'
  },
  {
    id: 'transfer-aeroporto-hotel',
    categories: ['transfers'],
    country: 'BRASIL',
    countryFlag: '🇧🇷',
    tag: 'PRIVATIVO',
    title: 'TRANSFER AEROPORTO ⇄ HOTEL – CONFORTO E PONTUALIDADE',
    priceCar: 0,
    consultPrice: true,
    duration: '30 a 50 min',
    image:
      'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1000&q=80',
    shortDesc:
      'Serviço de transfer privativo Aeroporto (Foz IGU ou Puerto Iguazú IGR) ⇄ Hotel com monitoramento de voo e recepção personalizada.',
    highlights: [
      'Recepção nominal no desembarque com placa 2R Turismo',
      'Monitoramento em tempo real para atrasos ou adiantamentos de voo',
      'Veículo amplo para acomodar todas as malas com conforto',
      'Atendimento para hotéis em Foz do Iguaçu, Puerto Iguazú e resorts'
    ],
    notes: 'Valor sob consulta conforme aeroporto (IGU ou IGR), hotel de destino e número de passageiros.'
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
    basePrice: 200,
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
    luggage: 'Bagageiro amplo para o grupo',
    basePrice: 400,
    specs: [
      { icon: Users, label: 'Até 15 passageiros com conforto' },
      { icon: Snowflake, label: 'Ar-condicionado de teto central' },
      { icon: Sparkles, label: 'Porta lateral automática' },
      { icon: ShieldCheck, label: 'Frota credenciada COOP-IGU' }
    ],
    photos: [
      {
        src: '/fotos/cdb5a88f-2cdf-402d-8be2-8c9e18135dc6.jpg',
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
      {
        src: '/fotos/68e30948-8cf2-4e6d-86fe-c19bc855f6af.jpg',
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
      }
    ]
  }
];

// ============================================================================
// AVALIAÇÕES DE CLIENTES
// ============================================================================
const REVIEWS = [
  {
    name: 'Mariana & Rodrigo S.',
    origin: 'São Paulo, SP',
    tour: 'Cataratas Brasileiras + Argentinas',
    rating: 5,
    text: 'A equipe da 2R Turismo foi impecável nos dois dias! Conhecem todos os horários estratégicos das Cataratas e facilitaram demais nossa passagem pela aduana argentina. Carro super limpo e pontualidade britânica.'
  },
  {
    name: 'Carlos Eduardo M.',
    origin: 'Curitiba, PR',
    tour: 'City Tour Paraguai (Compras) + Cultura e Fé',
    rating: 5,
    text: 'Viajamos em 9 pessoas de van. Fez toda diferença ter um receptivo de confiança indicando as lojas certas em Ciudad del Este e cuidando das nossas compras no carro. Recomendo de olhos fechados!'
  },
  {
    name: 'Fernanda Oliveira',
    origin: 'Belo Horizonte, MG',
    tour: 'By Night na Argentina',
    rating: 5,
    text: 'Atendimento nota 10 desde o primeiro contato no WhatsApp. Nos levaram no Duty Free, na Feirinha de Puerto Iguazú, indicaram um restaurante maravilhoso e ainda nos ajudaram com o Macuco Safári.'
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

  // Estados de Frota Interativa
  const [selectedVehicleId, setSelectedVehicleId] = useState('spin');
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState(1);
  const [groupSize, setGroupSize] = useState(4);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const [imgErrors, setImgErrors] = useState({});

  // Estados de Modais & Carrinho
  const [selectedTour, setSelectedTour] = useState(null);
  const [modalVehicleType, setModalVehicleType] = useState('car');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [travelDate, setTravelDate] = useState('');
  const [travelersCount, setTravelersCount] = useState('4 pessoas');
  const [showOncaModal, setShowOncaModal] = useState(false);
  const [showReviewsModal, setShowReviewsModal] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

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

  // Filtragem de itens do catálogo
  const filteredItems = useMemo(() => {
    return CATALOG_ITEMS.filter((item) => {
      const matchCat = item.categories.includes(activeCategory);
      const matchCountry = countryFilter === 'TODOS' || item.country === countryFilter;
      const matchSearch =
        !searchQuery.trim() ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchCountry && matchSearch;
    });
  }, [activeCategory, countryFilter, searchQuery]);

  // Helpers de WhatsApp & Compartilhamento
  const openWhatsApp = (text) => {
    const url = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleShare = async (
    title = `${BRAND_CONFIG.name} · Foz do Iguaçu e Tríplice Fronteira`,
    text = 'Confira os passeios privativos no Brasil, Argentina e Paraguai com a 2R Turismo!'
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
      triggerToast('Link copiado para a área de transferência!');
    } catch {
      triggerToast('Pronto para compartilhar!');
    }
  };

  const formatBRL = (value) =>
    `R$ ${value.toFixed(2).replace('.', ',')}`;

  // Gerenciamento do Carrinho
  const addToCart = (item, vehicleType = 'car') => {
    const isConsult = item.consultPrice || vehicleType === 'van';
    const price = item.consultPrice
      ? 0
      : item.perPerson
      ? item.priceCar
      : vehicleType === 'van'
      ? 0
      : item.priceCar;

    const vehicleLabel = item.consultPrice
      ? 'Sob consulta'
      : item.perPerson
      ? 'Por pessoa'
      : vehicleType === 'van'
      ? 'Van (7 a 15 pessoas · Sob consulta)'
      : 'Carro (até 6 pessoas)';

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
          title: item.title,
          country: item.country,
          vehicleLabel,
          price,
          isConsult,
          qty: 1
        }
      ];
    });

    triggerToast(`"${item.title}" adicionado ao roteiro!`);
  };

  const removeFromCart = (cartKey) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  const hasConsultItems = useMemo(
    () => cart.some((item) => item.isConsult),
    [cart]
  );

  const sendCartToWhatsApp = () => {
    if (cart.length === 0) return;
    const lines = cart.map((item, idx) => {
      const priceText = item.isConsult
        ? 'Sob consulta'
        : `${item.qty}x ${formatBRL(item.price)}`;
      return `${idx + 1}. *${item.title}* (${item.vehicleLabel}) — ${priceText}`;
    });
    const msg =
      `Olá equipe *${BRAND_CONFIG.name}*! Montei um roteiro pelo site e gostaria de verificar disponibilidade:\n\n` +
      `${lines.join('\n')}\n\n` +
      `📅 *Data prevista:* ${travelDate || 'A definir'}\n` +
      `👥 *Grupo:* ${travelersCount}\n` +
      `💰 *Estimativa parcial:* ${formatBRL(cartTotal)}${
        hasConsultItems ? ' (+ itens sob consulta)' : ''
      }`;

    openWhatsApp(msg);
  };

  // Frota selecionada
  const currentVehicle =
    FLEET_DATA.find((v) => v.id === selectedVehicleId) || FLEET_DATA[0];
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
                {BRAND_CONFIG.tagline}
              </div>
            </div>

            <div className="hidden sm:block h-7 w-[1px] bg-stone-200 mx-1" />

            <div className="hidden sm:block leading-tight">
              <div className="text-sm font-extrabold text-[#162847]">
                {BRAND_CONFIG.subtitleTitle}
              </div>
              <div className="text-[10px] font-bold tracking-[0.14em] text-[#B8864B] uppercase">
                {BRAND_CONFIG.subtitleRole}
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
              COMPARTILHAR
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
              onClick={() =>
                openWhatsApp(
                  `Olá equipe ${BRAND_CONFIG.name}! Vim pelo site e gostaria de informações sobre passeios em Foz do Iguaçu.`
                )
              }
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold tracking-wider bg-[#F59331] hover:bg-[#E07E1E] text-white shadow-sm hover:shadow transition cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WHATSAPP
            </button>

            {/* Seletor de Idioma */}
            <div className="relative">
              <select
                aria-label="Idioma"
                value={lang}
                onChange={(e) => {
                  setLang(e.target.value);
                  triggerToast(`Idioma alterado para ${e.target.value}`);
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
              { id: 'passeios', label: 'Passeios', icon: MapPin },
              { id: 'ingressos', label: 'Ingressos', icon: Ticket },
              { id: 'transfers', label: 'Transfers', icon: Car },
              { id: 'gastronomia', label: 'Gastronomia', icon: Utensils }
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
              Nossa Frota
            </button>

            <div className="h-4 w-[1px] bg-stone-200 mx-0.5" />

            <button
              onClick={() => setIsCartOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap text-[#162847] hover:bg-amber-50 transition cursor-pointer relative"
            >
              <ShoppingCart className="w-3.5 h-3.5 text-[#F59331]" />
              <span>Carrinho</span>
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
          alt="Cataratas do Iguaçu - Foz do Iguaçu"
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
          {/* Selo Circular 2R Turismo em destaque */}
          <div className="mb-5 drop-shadow-[0_10px_25px_rgba(0,0,0,0.65)]">
            <BrandLogo
              sizeClass="w-24 h-24 sm:w-28 sm:h-28"
              imgError={logoError}
              onImgError={() => setLogoError(true)}
            />
          </div>

          <p className="text-xs sm:text-sm font-extrabold tracking-[0.28em] uppercase text-[#F3C669] mb-1.5 drop-shadow">
            {lang === 'ES'
              ? 'DESCUBRE CON 2R TURISMO'
              : lang === 'EN'
              ? 'DISCOVER WITH 2R TURISMO'
              : 'DESCUBRA COM A 2R TURISMO'}
          </p>

          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight uppercase leading-[0.95] drop-shadow-lg">
            FOZ DO IGUAÇU
          </h1>

          <p className="text-xl sm:text-3xl font-medium text-white/95 mt-2 drop-shadow">
            {lang === 'ES'
              ? 'y la Triple Frontera'
              : lang === 'EN'
              ? 'and the Triple Frontier'
              : 'e a Tríplice Fronteira'}
          </p>

          <p className="text-sm sm:text-base text-white/90 max-w-xl mx-auto mt-4 font-medium drop-shadow">
            {lang === 'ES'
              ? 'Paseos privados en Brasil, Argentina y Paraguay, a tu manera.'
              : lang === 'EN'
              ? 'Private tours in Brazil, Argentina and Paraguay, your way.'
              : 'Passeios privativos no Brasil, Argentina e Paraguai, do seu jeito.'}
          </p>

          {/* Selo de Confiança Cadastur */}
          <div className="mt-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-white/25 text-xs font-semibold text-white/95">
            <BadgeCheck className="w-4 h-4 text-[#F3C669]" />
            <span>Empresa autorizada com registro Cadastur & COOP-IGU</span>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => scrollToSection('catalogo', 'passeios')}
              className="px-6 py-3 rounded-full bg-[#F59331] hover:bg-[#E07E1E] text-white text-xs sm:text-sm font-extrabold tracking-wider uppercase shadow-lg hover:shadow-xl transition cursor-pointer"
            >
              Explorar Passeios
            </button>
            <button
              onClick={() => scrollToSection('frota')}
              className="px-6 py-3 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/40 text-white text-xs sm:text-sm font-extrabold tracking-wider uppercase transition cursor-pointer"
            >
              Conhecer Frota Privativa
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
                BRASIL · ARGENTINA · PARAGUAI
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#162847] uppercase tracking-tight">
                {activeCategory === 'passeios' && 'NOSSOS PASSEIOS'}
                {activeCategory === 'ingressos' && 'INGRESSOS & EXPERIÊNCIAS'}
                {activeCategory === 'transfers' && 'TRANSFERS PRIVATIVOS'}
                {activeCategory === 'gastronomia' && 'EXPERIÊNCIAS GASTRONÔMICAS'}
              </h2>
              <p className="text-sm sm:text-base text-stone-600 max-w-2xl mt-2 leading-relaxed">
                Escolha sua experiência. O transporte é privativo e os valores são por
                veículo/grupo: <strong>carro até 6 pessoas</strong> ou{' '}
                <strong>van de 7 a 15 pessoas</strong> (sob consulta).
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
                    {pais}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar experiência..."
                  className="w-full sm:w-48 pl-9 pr-4 py-2 rounded-full bg-white border border-stone-200 text-xs font-medium text-[#162847] placeholder:text-stone-400 focus:outline-none focus:border-[#F59331]"
                />
              </div>
            </div>
          </div>

          {/* Grid de Cards */}
          {filteredItems.length === 0 ? (
            <div className="bg-white rounded-2xl p-10 text-center border border-stone-200">
              <p className="text-stone-600 font-medium">
                Nenhuma experiência encontrada para esse filtro.
              </p>
              <button
                onClick={() => {
                  setCountryFilter('TODOS');
                  setSearchQuery('');
                }}
                className="mt-3 px-4 py-2 rounded-full bg-[#F59331] text-white text-xs font-bold cursor-pointer"
              >
                Limpar filtros
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => (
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
                          {item.country}
                        </span>
                        <span
                          className={`px-2.5 py-1 rounded-full backdrop-blur-xs text-white text-[10px] font-extrabold tracking-wider ${
                            item.oldPriceCar ? 'bg-[#E07E1E]' : 'bg-[#162847]/85'
                          }`}
                        >
                          {item.tag}
                        </span>
                      </div>

                      <button
                        onClick={() => {
                          setSelectedTour(item);
                          setModalVehicleType('car');
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 hover:bg-[#F59331] text-[#162847] hover:text-white text-[10px] font-extrabold tracking-wider shadow-xs transition cursor-pointer"
                      >
                        <Search className="w-3 h-3" />
                        INFORMAÇÕES
                      </button>
                    </div>

                    <h3 className="absolute bottom-3 left-4 right-4 font-display text-lg sm:text-xl font-bold text-white uppercase tracking-tight leading-snug drop-shadow">
                      {item.title}
                    </h3>
                  </div>

                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-stone-600 line-clamp-2 mb-3.5 leading-relaxed">
                        {item.shortDesc}
                      </p>

                      <div className="flex items-end justify-between border-t border-b border-stone-100 py-3 mb-3.5">
                        <div>
                          {item.consultPrice ? (
                            <>
                              <span className="block text-[10px] font-bold tracking-wider text-stone-400 uppercase">
                                TARIFA PERSONALIZADA
                              </span>
                              <span className="text-xl font-extrabold text-[#162847]">
                                Sob consulta
                              </span>
                            </>
                          ) : (
                            <>
                              <div className="flex items-center gap-1.5">
                                <span className="text-[10px] font-bold tracking-wider text-stone-400 uppercase">
                                  {item.perPerson ? 'VALOR' : 'A PARTIR DE'}
                                </span>
                                {item.oldPriceCar && (
                                  <span className="text-xs font-semibold text-stone-400 line-through">
                                    {formatBRL(item.oldPriceCar)}
                                  </span>
                                )}
                              </div>
                              <span className="text-xl sm:text-2xl font-extrabold text-[#162847]">
                                {formatBRL(item.priceCar)}
                              </span>
                            </>
                          )}
                        </div>

                        <div className="text-right text-[11px] text-stone-500 leading-tight">
                          {item.consultPrice ? (
                            <>
                              <span className="block font-semibold text-stone-700">
                                IGU ou IGR
                              </span>
                              <span>aeroporto ⇄ hotel</span>
                            </>
                          ) : item.perPerson ? (
                            <>
                              <span className="block font-semibold text-stone-700">
                                por pessoa
                              </span>
                              <span>ingresso facilitado</span>
                            </>
                          ) : (
                            <>
                              <span className="block font-semibold text-stone-700">
                                por grupo
                              </span>
                              <span>até 6 pessoas</span>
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
                                ? `${item.title} com a ${BRAND_CONFIG.name}`
                                : `${item.title} em Foz do Iguaçu por ${formatBRL(item.priceCar)}`
                            )
                          }
                          title="Compartilhar passeio"
                          className="w-10 h-10 rounded-full border border-stone-200 hover:border-[#162847] flex items-center justify-center text-[#162847] transition shrink-0 cursor-pointer"
                        >
                          <Share2 className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() =>
                            openWhatsApp(
                              `Olá equipe ${BRAND_CONFIG.name}! Gostaria de reservar/cotar *${item.title}* (${item.country}).`
                            )
                          }
                          className="flex-1 h-10 px-4 rounded-full bg-[#F59331] hover:bg-[#E07E1E] text-white text-[11px] font-extrabold tracking-wider uppercase inline-flex items-center justify-center gap-1.5 shadow-xs transition cursor-pointer"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          {item.consultPrice ? 'COTAR NO WHATSAPP' : 'RESERVAR PELO WHATSAPP'}
                        </button>
                      </div>

                      <button
                        onClick={() => addToCart(item, 'car')}
                        className="w-full h-9 rounded-full border border-stone-200 hover:border-[#162847] hover:bg-stone-50 text-[#162847] text-[11px] font-extrabold tracking-wider uppercase inline-flex items-center justify-center gap-1 transition cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        ADICIONAR AO CARRINHO
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="mt-8 bg-white/90 border border-stone-200/90 rounded-xl px-5 py-3.5 text-xs text-stone-500 text-center sm:text-left shadow-2xs">
            Valores promocionais válidos para transporte privativo por grupo (carro até 6
            pessoas). Ingressos, alimentação e despesas pessoais não estão incluídos, salvo
            quando expressamente informado.
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* NOVA SEÇÃO INTERATIVA: NOSSA FROTA PRIVATIVA (FOTOS REAIS)         */}
      {/* ================================================================== */}
      <section
        id="frota"
        className="w-full py-16 sm:py-20 bg-white border-t border-b border-stone-200/80"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-extrabold tracking-[0.22em] text-[#B8864B] uppercase mb-1.5">
                CONFIANÇA É FUNDAMENTAL · CADASTUR & COOP-IGU
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#162847] uppercase tracking-tight">
                NOSSA FROTA PRIVATIVA
              </h2>
              <p className="text-sm sm:text-base text-stone-600 max-w-2xl mt-2">
                Empresa autorizada e com registro turístico em Foz do Iguaçu. Clique
                nos pontos numerados sobre as fotos para explorar os veículos.
              </p>
            </div>

            <div className="inline-flex bg-[#FAF7F2] p-1.5 rounded-full border border-stone-200 self-start">
              {FLEET_DATA.map((vehicle) => {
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
                      Verifique se a foto está em{' '}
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
                  title="Ampliar foto"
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
                      Foto {idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Painel de Especificações & Simulador de Grupo */}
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

              {/* Simulador de Passageiros */}
              <div className="bg-white p-4 rounded-xl border border-stone-200 space-y-3">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="group-slider"
                    className="text-xs font-extrabold uppercase tracking-wider text-[#162847]"
                  >
                    Simulador de Grupo
                  </label>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#162847] text-white text-xs font-extrabold">
                    {groupSize} {groupSize === 1 ? 'pessoa' : 'pessoas'}
                  </span>
                </div>

                <input
                  id="group-slider"
                  type="range"
                  min="1"
                  max="15"
                  value={groupSize}
                  onChange={(e) => handleGroupSliderChange(e.target.value)}
                  className="w-full accent-[#F59331] cursor-pointer"
                />

                <div className="flex justify-between text-[10px] font-bold text-stone-400">
                  <span>1 pessoa</span>
                  <span>6 (Spin)</span>
                  <span>15 (Van)</span>
                </div>

                <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-xs">
                  <span className="text-stone-500">
                    Média estimada por pessoa (passeio a partir de R$ 200):
                  </span>
                  <span className="font-extrabold text-[#162847] text-sm">
                    {groupSize <= 6
                      ? formatBRL(200 / groupSize)
                      : 'Sob consulta'}
                  </span>
                </div>
              </div>

              <button
                onClick={() =>
                  openWhatsApp(
                    `Olá equipe ${BRAND_CONFIG.name}! Somos um grupo de *${groupSize} pessoas* e gostaríamos de cotar passeios com o veículo *${currentVehicle.name}*.`
                  )
                }
                className="w-full py-3.5 px-5 rounded-full bg-[#F59331] hover:bg-[#E07E1E] text-white text-xs font-extrabold tracking-wider uppercase flex items-center justify-center gap-2 shadow-md transition cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                COTAR {currentVehicle.name.toUpperCase()} PARA {groupSize} PESSOAS
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* BANNER INSTITUTO ONÇA-PINTADA (VERDE FLORESTA)                     */}
      {/* ================================================================== */}
      <section className="w-full relative bg-[#142E25] text-white overflow-hidden">
        <SmartImage
          src="https://images.unsplash.com/photo-1575550959106-5a7defe28b56?auto=format&fit=crop&w=1800&q=80"
          alt="Onça-pintada - Conservação da biodiversidade"
          className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#142E25] via-[#142E25]/85 to-transparent" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12 flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-extrabold tracking-[0.22em] text-[#7CD992] uppercase mb-1">
              UMA CAUSA QUE MERECE SEU APOIO
            </p>
            <h3 className="font-display text-2xl sm:text-4xl font-bold tracking-tight">
              Instituto Onça-Pintada
            </h3>
            <p className="text-xs sm:text-sm text-white/85 mt-1">
              Conheça o trabalho e ajude a conservar a espécie
            </p>
          </div>

          <button
            onClick={() => setShowOncaModal(true)}
            aria-label="Saiba mais sobre o Instituto Onça-Pintada"
            className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#7CD992] hover:text-[#142E25] flex items-center justify-center transition shrink-0 cursor-pointer"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* ================================================================== */}
      {/* SEÇÃO: ATENDIMENTO PERSONALIZADO (AZUL MARINHO + PARTÍCULAS)       */}
      {/* ================================================================== */}
      <section className="w-full relative bg-[#162847] text-white pt-16 sm:pt-20 pb-36 sm:pb-40 overflow-hidden">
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
          <div className="lg:col-span-7">
            <p className="text-xs font-extrabold tracking-[0.22em] text-[#F59331] uppercase mb-2">
              ATENDIMENTO PERSONALIZADO · {BRAND_CONFIG.name.toUpperCase()}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase leading-[1.05]">
              VAMOS PLANEJAR SUA PRÓXIMA EXPERIÊNCIA?
            </h2>
            <p className="text-sm sm:text-base text-white/80 max-w-lg mt-3 leading-relaxed">
              Conte as datas e quantas pessoas viajam. Nossa equipe ajuda você a
              escolher o passeio ideal, organizar os horários das fronteiras e
              aproveitar cada minuto.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            <button
              onClick={() =>
                openWhatsApp(
                  `Olá equipe ${BRAND_CONFIG.name}! Gostaria de planejar meu roteiro em Foz do Iguaçu e Tríplice Fronteira.`
                )
              }
              className="w-full py-3.5 px-6 rounded-full bg-[#F59331] hover:bg-[#E07E1E] text-white text-xs font-extrabold tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg transition cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              FALAR PELO WHATSAPP
            </button>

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
              onClick={() =>
                handleShare(
                  `${BRAND_CONFIG.name} · Foz do Iguaçu e Tríplice Fronteira`,
                  'Salve o contato da 2R Turismo para seus passeios privativos em Foz do Iguaçu!'
                )
              }
              className="w-full py-3.5 px-6 rounded-full border border-white/30 hover:border-white hover:bg-white/10 text-white text-xs font-extrabold tracking-wider uppercase flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              COMPARTILHAR CARTÃO
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* CARD AVALIAÇÕES NO GOOGLE + RODAPÉ COM LOGO 2R TURISMO             */}
      {/* ================================================================== */}
      <footer className="w-full bg-[#FAF7F2] pb-12 px-4 sm:px-6 relative">
        <div className="max-w-5xl mx-auto -mt-24 sm:-mt-28 relative z-20">
          <div className="rounded-2xl bg-gradient-to-r from-[#285272] via-[#316388] to-[#3B739C] text-white p-6 sm:p-8 shadow-2xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0 shadow-md">
                <span className="font-extrabold text-2xl bg-gradient-to-tr from-[#4285F4] via-[#EA4335] to-[#FBBC05] bg-clip-text text-transparent">
                  G
                </span>
              </div>

              <div>
                <p className="text-[10px] font-extrabold tracking-[0.2em] text-white/80 uppercase">
                  SOMOS 5 ESTRELAS NO GOOGLE
                </p>
                <h3 className="text-lg sm:text-xl font-extrabold mt-0.5">
                  Quem viaja com a {BRAND_CONFIG.name} recomenda
                </h3>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <span className="text-base font-extrabold">5,0</span>
                  <div className="flex text-[#FBBF24]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <button
                    onClick={() => setShowReviewsModal(true)}
                    className="text-xs font-bold underline hover:text-amber-200 cursor-pointer"
                  >
                    18 avaliações
                  </button>
                  <span className="text-xs text-white/80">
                    · Agência de turismo
                  </span>
                </div>
                <p className="text-xs text-white/85 max-w-xl mt-2 leading-relaxed">
                  Sua viagem termina aqui, mas sua experiência pode ajudar outros
                  viajantes a escolher um receptivo de confiança em Foz do Iguaçu
                  e na Tríplice Fronteira.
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
                ★ AVALIAR NO GOOGLE
              </a>
              <button
                onClick={() => setShowReviewsModal(true)}
                className="px-5 py-2.5 rounded-full border border-white/40 hover:bg-white/15 text-white text-xs font-extrabold tracking-wider uppercase text-center transition cursor-pointer"
              >
                VER AVALIAÇÕES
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
              {BRAND_CONFIG.name} · {BRAND_CONFIG.tagline}
            </span>
            <span>·</span>
            <span>{BRAND_CONFIG.subtitleRole}</span>
            <span>·</span>
            <a
              href="https://cadastur.turismo.gov.br/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F59331] underline"
            >
              Consultar no Cadastur
            </a>
            <span>·</span>
            <span>Foz do Iguaçu e Tríplice Fronteira</span>
            <span>·</span>
            <button
              onClick={() => triggerToast('Preferências de cookies salvas.')}
              className="hover:text-[#F59331] underline cursor-pointer"
            >
              Preferências de cookies
            </button>
          </div>
        </div>
      </footer>

      {/* ================================================================== */}
      {/* MODAL DE INFORMAÇÕES DO PASSEIO                                    */}
      {/* ================================================================== */}
      {selectedTour && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedTour(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl"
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
                onClick={() => setSelectedTour(null)}
                className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/90 text-[#162847] flex items-center justify-center hover:bg-[#F59331] hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="text-[11px] font-extrabold tracking-widest uppercase text-[#F59331]">
                  {selectedTour.countryFlag} {selectedTour.country} · Duração média:{' '}
                  {selectedTour.duration}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase">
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
                  O que esperar desta experiência:
                </h4>
                <ul className="space-y-1.5">
                  {selectedTour.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs text-stone-700"
                    >
                      <Check className="w-4 h-4 text-[#F59331] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {!selectedTour.perPerson && !selectedTour.consultPrice && (
                <div className="bg-[#FAF7F2] p-3.5 rounded-2xl border border-stone-200">
                  <span className="block text-[11px] font-extrabold uppercase tracking-wider text-stone-500 mb-2">
                    Selecione o porte do grupo:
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
                      <div className="text-xs font-extrabold">
                        Carro (até 6 pessoas)
                      </div>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="text-sm font-bold text-[#F59331]">
                          {formatBRL(selectedTour.priceCar)}
                        </span>
                        {selectedTour.oldPriceCar && (
                          <span className="text-[11px] line-through opacity-60">
                            {formatBRL(selectedTour.oldPriceCar)}
                          </span>
                        )}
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
                      <div className="text-xs font-extrabold">
                        Van (7 a 15 pessoas)
                      </div>
                      <div className="text-sm font-bold text-[#F59331] mt-0.5">
                        Sob consulta
                      </div>
                    </button>
                  </div>
                </div>
              )}

              <p className="text-[11px] text-stone-500 flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-[#B8864B] shrink-0" />
                {selectedTour.notes}
              </p>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <button
                  onClick={() => {
                    addToCart(selectedTour, modalVehicleType);
                    setSelectedTour(null);
                  }}
                  className="flex-1 py-3 px-4 rounded-full border border-[#162847] text-[#162847] hover:bg-stone-100 text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                >
                  + Adicionar ao Carrinho
                </button>
                <button
                  onClick={() => {
                    const chosenLabel = selectedTour.consultPrice
                      ? 'Transfer Privativo'
                      : selectedTour.perPerson
                      ? 'Por pessoa'
                      : modalVehicleType === 'van'
                      ? 'Van (7 a 15 pessoas)'
                      : 'Carro (até 6 pessoas)';
                    openWhatsApp(
                      `Olá equipe ${BRAND_CONFIG.name}! Quero reservar/cotar *${selectedTour.title}* na opção *${chosenLabel}*.`
                    );
                  }}
                  className="flex-1 py-3 px-4 rounded-full bg-[#F59331] hover:bg-[#E07E1E] text-white text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  Reservar no WhatsApp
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
                  Meu Roteiro · {BRAND_CONFIG.name}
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
              {cart.length === 0 ? (
                <div className="text-center py-14 space-y-3">
                  <ShoppingCart className="w-12 h-12 text-stone-300 mx-auto" />
                  <p className="text-sm font-bold text-[#162847]">
                    Seu roteiro ainda está vazio
                  </p>
                  <p className="text-xs text-stone-500 max-w-xs mx-auto">
                    Adicione os passeios, ingressos ou transfers desejados para
                    enviar tudo organizado pelo WhatsApp.
                  </p>
                </div>
              ) : (
                <>
                  {cart.map((item) => (
                    <div
                      key={item.cartKey}
                      className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-stone-200 flex items-start justify-between gap-3"
                    >
                      <div>
                        <span className="text-[10px] font-extrabold text-[#B8864B] uppercase">
                          {item.country} · {item.vehicleLabel}
                        </span>
                        <h4 className="text-xs font-extrabold text-[#162847] mt-0.5">
                          {item.title}
                        </h4>
                        <p className="text-sm font-extrabold text-[#F59331] mt-1">
                          {item.isConsult
                            ? 'Sob consulta'
                            : `${item.qty}x ${formatBRL(item.price)}`}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.cartKey)}
                        className="p-1.5 text-stone-400 hover:text-red-600 transition cursor-pointer"
                        title="Remover item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}

                  <div className="pt-3 border-t border-stone-200 space-y-3">
                    <div>
                      <label className="block text-[11px] font-extrabold uppercase text-stone-500 mb-1">
                        Data prevista da viagem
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
                        Quantidade de viajantes
                      </label>
                      <input
                        type="text"
                        value={travelersCount}
                        onChange={(e) => setTravelersCount(e.target.value)}
                        placeholder="Ex: 4 adultos e 1 criança"
                        className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs font-semibold text-[#162847]"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-5 border-t border-stone-200 bg-[#FAF7F2] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-stone-500 uppercase">
                    Estimativa Total
                  </span>
                  <div className="text-right">
                    <span className="text-xl font-extrabold text-[#162847] block">
                      {formatBRL(cartTotal)}
                    </span>
                    {hasConsultItems && (
                      <span className="text-[10px] font-semibold text-stone-500">
                        + itens sob consulta
                      </span>
                    )}
                  </div>
                </div>
                <button
                  onClick={sendCartToWhatsApp}
                  className="w-full py-3.5 px-5 rounded-full bg-[#F59331] hover:bg-[#E07E1E] text-white text-xs font-extrabold tracking-wider uppercase flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  ENVIAR ROTEIRO PELO WHATSAPP
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* MODAL INSTITUTO ONÇA-PINTADA                                       */}
      {/* ================================================================== */}
      {showOncaModal && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowOncaModal(false)}
        >
          <div
            className="bg-[#142E25] text-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-white/15 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold tracking-widest uppercase text-[#7CD992]">
                CONSERVAÇÃO DA BIODIVERSIDADE
              </span>
              <button
                onClick={() => setShowOncaModal(false)}
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <h3 className="font-display text-3xl font-bold">
              Instituto Onça-Pintada (IOP)
            </h3>
            <p className="text-sm text-white/85 leading-relaxed">
              A região do Parque Nacional do Iguaçu é um dos últimos grandes
              refúgios da onça-pintada na Mata Atlântica. A {BRAND_CONFIG.name}{' '}
              apoia a divulgação científica e a preservação da fauna silvestre
              brasileira.
            </p>
            <div className="pt-2 flex justify-end gap-3">
              <a
                href={BRAND_CONFIG.institutoOncaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-[#7CD992] text-[#142E25] text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-1.5"
              >
                Visitar Site Oficial
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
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
                    5,0 no Google
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-[#162847] uppercase mt-1">
                  Depoimentos de Viajantes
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
              {REVIEWS.map((rev, i) => (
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
                        {rev.origin} · {rev.tour}
                      </div>
                    </div>
                    <div className="flex text-amber-500">
                      {[...Array(rev.rating)].map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-stone-700 mt-2 leading-relaxed">
                    "{rev.text}"
                  </p>
                </div>
              ))}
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

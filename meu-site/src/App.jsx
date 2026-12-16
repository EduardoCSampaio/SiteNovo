import {
  Camera,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  CreditCard,
  Eye,
  FileCheck2,
  Globe,
  HelpCircle,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Search,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Trash2,
  UserCheck,
  Users,
  Wallet,
  X,
  ZoomIn
} from 'lucide-react';
import { BRAND_CONFIG, ARGENTINA_DOC_WARNING } from './config/brand';
import { CATALOG_ITEMS } from './data/catalog';
import { FLEET_DATA } from './data/fleet';
import { TICKET_ATTRACTIONS } from './data/tickets';
import { REVIEWS } from './data/reviews';
import { UI_TRANSLATIONS } from './data/translations';
import BrandLogo from './components/BrandLogo';
import SmartImage from './components/SmartImage';
import TicketsSection from './components/TicketsSection';
import React from 'react';
import React, { useEffect, useMemo, useState } from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen bg-zinc-950 p-6 text-zinc-100">
          <div className="mx-auto max-w-2xl rounded-2xl border border-rose-500/40 bg-zinc-900 p-6">
            <h2 className="text-lg font-bold text-rose-400">
              Erro ao renderizar a interface
            </h2>
            <pre className="mt-3 overflow-x-auto rounded-lg bg-zinc-950 p-4 text-xs text-rose-200">
              {String(this.state.error?.stack || this.state.error)}
            </pre>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const FAQ_ITEMS = [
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
    a: 'No Brasil o pagamento é em Reais (R$, Pix ou cartão). Na Argentina e no Paraguai, muitos estabelecimentos aceitam Reais, Pesos Argentinos, Guaranis ou cartão, mas vale confirmar previamente e levar dinheiro/meios adequados para cada parada.'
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
];

function formatBRL(value) {
  return Number(value || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
}

function buildWhatsAppUrl(phone, message) {
  const digits = String(phone || '').replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export default function App() {
  const [lang, setLang] = useState('PT');
  const [activeCategory, setActiveCategory] = useState('passeios');
  const [countryFilter, setCountryFilter] = useState('TODOS');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVehicleByItem, setSelectedVehicleByItem] = useState({});
  const [selectedTourModal, setSelectedTourModal] = useState(null);
  const [modalVehicle, setModalVehicle] = useState('car');
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [travelDate, setTravelDate] = useState('');
  const [travelersCount, setTravelersCount] = useState('');
  const [reviewsModalOpen, setReviewsModalOpen] = useState(false);
  const [cookieBannerVisible, setCookieBannerVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Estados da Frota e Simulador
  const [fleetPhotoIdx, setFleetPhotoIdx] = useState({ spin: 0, van: 0 });
  const [activeHotspot, setActiveHotspot] = useState({});
  const [zoomPhoto, setZoomPhoto] = useState(null);
  const [groupSize, setGroupSize] = useState(4);

  // Estado do acordeão de Perguntas Frequentes
  const [openFaqIds, setOpenFaqIds] = useState({});

  const t = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.PT;

  useEffect(() => {
    document.title = t.pageTitle;
  }, [t.pageTitle]);

  const showToast = (msg) => {
    setToastMessage(msg);
    window.clearTimeout(window.__2rToastTimer);
    window.__2rToastTimer = window.setTimeout(() => {
      setToastMessage('');
    }, 3200);
  };

  const handleLangChange = (nextLang) => {
    setLang(nextLang);
    showToast(t.langChanged(nextLang));
  };

  const toggleFaqItem = (id) => {
    setOpenFaqIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getItemVehicle = (item) => {
    const chosen = selectedVehicleByItem[item.id];
    if (chosen === 'van' && item.priceVan != null) return 'van';
    if (chosen === 'car' && item.priceCar != null) return 'car';
    if (item.priceCar != null) return 'car';
    return 'van';
  };

  const handleShare = async (customTitle, customText, customUrl) => {
    const shareData = {
      title: customTitle || t.shareDefaultTitle,
      text: customText || t.shareDefaultText,
      url: customUrl || window.location.href
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        showToast(t.shareReadyToast);
        return;
      }
    } catch {
      // Fallback para copiar link
    }
    try {
      await navigator.clipboard.writeText(shareData.url);
      showToast(t.shareCopiedToast);
    } catch {
      showToast(t.shareReadyToast);
    }
  };

  const addTourToCart = (item, vehicleType = null) => {
    const vType = vehicleType || getItemVehicle(item);
    const isVan = vType === 'van';
    const unitPrice = item.consultPrice
      ? null
      : isVan
      ? item.priceVan
      : item.priceCar;

    const vehicleLabel = item.consultPrice
      ? t.cart.vehicleLabels.transferConsult
      : isVan
      ? t.cart.vehicleLabels.vanWithPrice
      : t.cart.vehicleLabels.car;

    const title = item.i18n?.[lang]?.title || item.i18n?.PT?.title || item.id;

    setCartItems((prev) => [
      ...prev,
      {
        uid: `${item.id}-${vType}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        kind: 'tour',
        id: item.id,
        title,
        vehicleLabel,
        unitPrice,
        quantity: 1,
        consult: Boolean(item.consultPrice || unitPrice == null)
      }
    ]);
    showToast(t.addedToCartToast(title));
  };

  const handleAddTicketToCart = (attraction, option) => {
    const isConsult = Boolean(option.consult);
    const unitPrice = isConsult ? null : Number(option.brlPrice || 0);
    const title = `${attraction.title} — ${option.label}`;

    setCartItems((prev) => [
      ...prev,
      {
        uid: `${attraction.id}-${option.id}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        kind: 'ticket',
        id: `${attraction.id}-${option.id}`,
        title,
        vehicleLabel: t.cart.vehicleLabels.perPerson,
        unitPrice,
        quantity: 1,
        consult: isConsult
      }
    ]);
    showToast(t.addedToCartToast(title));
  };

  const handleQuoteTicketWhatsApp = (attraction, option) => {
    const msg = t.whatsapp.ticketQuote(
      attraction.title,
      option.label,
      option.display
    );
    window.open(buildWhatsAppUrl(BRAND_CONFIG.whatsapp, msg), '_blank', 'noopener,noreferrer');
  };

  const handleDirectTourWhatsApp = (item) => {
    const vType = getItemVehicle(item);
    const title = item.i18n?.[lang]?.title || item.i18n?.PT?.title || item.id;
    const vehicleText = item.consultPrice
      ? ''
      : vType === 'van'
      ? ` (${t.catalog.vanPill})`
      : ` (${t.catalog.carPill})`;
    const msg = t.whatsapp.cardBook(title, vehicleText);
    window.open(buildWhatsAppUrl(BRAND_CONFIG.whatsapp, msg), '_blank', 'noopener,noreferrer');
  };

  const removeCartItem = (uid) => {
    setCartItems((prev) => prev.filter((entry) => entry.uid !== uid));
  };

  const filteredCatalog = useMemo(() => {
    return CATALOG_ITEMS.filter((item) => {
      const matchesCat =
        !activeCategory ||
        activeCategory === 'todos' ||
        (Array.isArray(item.categories) && item.categories.includes(activeCategory));
      const matchesCountry =
        countryFilter === 'TODOS' || item.country === countryFilter;

      const q = searchQuery.trim().toLowerCase();
      if (!q) return matchesCat && matchesCountry;

      const content = item.i18n?.[lang] || item.i18n?.PT || {};
      const haystack = [
        content.title,
        content.shortDesc,
        content.duration,
        item.country,
        ...(content.highlights || [])
      ]
        .join(' ')
        .toLowerCase();

      return matchesCat && matchesCountry && haystack.includes(q);
    });
  }, [activeCategory, countryFilter, searchQuery, lang]);

  // Simulador de frota (Spin até 6p / Van até 10p)
  const simulatedVehicle = useMemo(() => {
    const data =
      groupSize <= 6
        ? FLEET_DATA.find((f) => f.id === 'spin') || FLEET_DATA[0]
        : FLEET_DATA.find((f) => f.id === 'van') || FLEET_DATA[1];
    const i18nData = data.i18n?.[lang] || data.i18n?.PT;
    const perPersonEstimate = data.basePrice / Math.max(1, groupSize);
    return {
      ...data,
      localizedName: i18nData.name,
      perPersonEstimate
    };
  }, [groupSize, lang]);

  const cartSummary = useMemo(() => {
    let total = 0;
    let hasConsultItems = false;
    const lines = cartItems.map((entry, idx) => {
      if (entry.consult || entry.unitPrice == null) {
        hasConsultItems = true;
        return `${idx + 1}. *${entry.title}* — ${entry.vehicleLabel} (Sob consulta)`;
      }
      const lineTotal = Number(entry.unitPrice) * Number(entry.quantity || 1);
      total += lineTotal;
      return `${idx + 1}. *${entry.title}* — ${entry.vehicleLabel} (${formatBRL(lineTotal)})`;
    });

    return {
      lines,
      total,
      totalFormatted: formatBRL(total),
      hasConsultItems
    };
  }, [cartItems]);

  const handleSendCartWhatsApp = () => {
    const msg = t.whatsapp.cartMessage({
      lines: cartSummary.lines.length
        ? cartSummary.lines
        : ['• Consulta geral de roteiro em Foz do Iguaçu'],
      travelDate,
      travelersCount: travelersCount.trim() || t.cart.defaultTravelers,
      totalFormatted: cartSummary.totalFormatted,
      hasConsultItems: cartSummary.hasConsultItems
    });
    window.open(buildWhatsAppUrl(BRAND_CONFIG.whatsapp, msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 selection:bg-amber-400/30 selection:text-amber-200">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl border border-amber-400/40 bg-zinc-900/95 px-4 py-3 text-sm font-medium text-amber-200 shadow-2xl backdrop-blur">
          {toastMessage}
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/90 bg-zinc-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <a href="#top" className="flex items-center gap-3">
            <BrandLogo />
            <div>
              <div className="text-sm font-bold tracking-wider text-amber-400">
                {BRAND_CONFIG.name}
              </div>
              <div className="text-[11px] uppercase tracking-widest text-zinc-400">
                {t.tagline} · {t.subtitleTitle}
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-5 text-sm text-zinc-300 lg:flex">
            <a
              href="#passeios"
              onClick={() => setActiveCategory('passeios')}
              className="hover:text-amber-400 transition-colors"
            >
              {t.nav.passeios}
            </a>
            <a href="#ingressos" className="hover:text-amber-400 transition-colors">
              {t.nav.ingressos}
            </a>
            <a
              href="#passeios"
              onClick={() => setActiveCategory('transfers')}
              className="hover:text-amber-400 transition-colors"
            >
              {t.nav.transfers}
            </a>
            <a
              href="#passeios"
              onClick={() => setActiveCategory('gastronomia')}
              className="hover:text-amber-400 transition-colors"
            >
              {t.nav.gastronomia}
            </a>
            <a href="#frota" className="hover:text-amber-400 transition-colors">
              {t.nav.frota}
            </a>
            <a href="#sobre" className="hover:text-amber-400 transition-colors">
              Sobre
            </a>
            <a href="#faq" className="hover:text-amber-400 transition-colors">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-2">
            {/* Idiomas */}
            <div
              aria-label={t.langAria}
              className="flex items-center rounded-lg border border-zinc-800 bg-zinc-900 p-0.5 text-xs font-semibold"
            >
              {['PT', 'ES', 'EN'].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => handleLangChange(code)}
                  className={`rounded-md px-2.5 py-1 transition-colors ${
                    lang === code
                      ? 'bg-amber-400 text-zinc-950'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            {/* Compartilhar */}
            <button
              type="button"
              onClick={() => handleShare()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:border-amber-400/60 hover:text-amber-300 transition-colors"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.shareBtn}</span>
            </button>

            {/* Carrinho / Roteiro */}
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-3 py-1.5 text-xs font-bold text-zinc-950 hover:bg-amber-300 transition-colors"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>{t.nav.carrinho}</span>
              <span className="rounded-full bg-zinc-950 px-1.5 py-0.5 text-[11px] font-bold text-amber-400">
                {cartItems.length}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden border-b border-zinc-800/80">
        <div className="relative mx-auto max-w-7xl px-4 py-16 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-400">
              {t.hero.eyebrow}
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              {t.hero.title}{' '}
              <span className="block text-amber-400">{t.hero.subtitle}</span>
            </h1>
            <p className="mt-5 text-base text-zinc-300 sm:text-lg">{t.hero.lead}</p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-xs text-zinc-300">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900/90 px-3.5 py-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-amber-400" />
                Cadastur: {BRAND_CONFIG.cadastur}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900/90 px-3.5 py-1.5">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                Google {t.footer.ratingValue} ({t.footer.reviewsCount})
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1.5 text-amber-300">
                <CreditCard className="h-3.5 w-3.5" />
                {t.hero.installmentsBadge}
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#passeios"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-zinc-950 hover:bg-amber-300 transition-colors"
              >
                {t.hero.ctaTours}
              </a>
              <a
                href="#frota"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-6 py-3 text-sm font-semibold text-zinc-100 hover:border-amber-400/60 transition-colors"
              >
                {t.hero.ctaFleet}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Catálogo de Passeios, Transfers e Gastronomia */}
      <section id="passeios" className="mx-auto max-w-7xl px-4 py-14">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
            {t.catalog.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
            {t.catalog.titles[activeCategory] || t.catalog.titles.passeios}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-zinc-400">
            {t.catalog.descBeforeCar}
            <strong className="text-zinc-200">{t.catalog.descCarBold}</strong>
            {t.catalog.descBetween}
            <strong className="text-zinc-200">{t.catalog.descVanBold}</strong>
            {t.catalog.descAfterVan}
            <strong className="text-amber-400">{t.catalog.descInstallmentsBold}</strong>.
          </p>
        </div>

        {/* Filtros de Categoria, País e Busca */}
        <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'passeios', label: t.nav.passeios },
              { id: 'transfers', label: t.nav.transfers },
              { id: 'gastronomia', label: t.nav.gastronomia },
              { id: 'todos', label: t.catalog.countries.TODOS }
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
                  activeCategory === cat.id
                    ? 'bg-amber-400 text-zinc-950'
                    : 'bg-zinc-800/80 text-zinc-300 hover:bg-zinc-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {['TODOS', 'BRASIL', 'ARGENTINA', 'PARAGUAI'].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCountryFilter(c)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  countryFilter === c
                    ? 'border border-amber-400 bg-amber-400/15 text-amber-300'
                    : 'border border-zinc-700 bg-zinc-950 text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {t.catalog.countries[c] || c}
              </button>
            ))}

            <div className="relative min-w-[210px] flex-1 sm:flex-initial">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.catalog.searchPlaceholder}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-950 py-1.5 pl-9 pr-3 text-sm text-zinc-100 placeholder-zinc-500 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Grid de Cards */}
        {filteredCatalog.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-10 text-center">
            <p className="text-zinc-300">{t.catalog.emptyText}</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('passeios');
                setCountryFilter('TODOS');
                setSearchQuery('');
              }}
              className="mt-4 rounded-lg bg-amber-400 px-4 py-2 text-xs font-bold text-zinc-950"
            >
              {t.catalog.clearFilters}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCatalog.map((item) => {
              const content = item.i18n?.[lang] || item.i18n?.PT || {};
              const activeVeh = getItemVehicle(item);
              const displayPrice = item.consultPrice
                ? t.catalog.consultPrice
                : activeVeh === 'van' && item.priceVan != null
                ? formatBRL(item.priceVan)
                : formatBRL(item.priceCar);

              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/70 transition-colors hover:border-amber-400/40"
                >
                  <div>
                    <div className="relative h-48 w-full overflow-hidden bg-zinc-950">
                      <SmartImage
                        src={item.image}
                        fallbackSrcs={item.fallbackImages}
                        alt={content.title || item.id}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                        <span className="rounded-md bg-zinc-950/90 px-2.5 py-1 text-[11px] font-bold text-amber-400">
                          {item.countryFlag} {item.country}
                        </span>
                        {content.tag && (
                          <span className="rounded-md bg-amber-400/95 px-2.5 py-1 text-[11px] font-bold text-zinc-950">
                            {content.tag}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-5">
                      <h3 className="text-lg font-bold text-white">{content.title}</h3>
                      {content.duration && (
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-amber-300/90">
                          <Clock className="h-3.5 w-3.5" />
                          {content.duration}
                        </p>
                      )}
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                        {content.shortDesc}
                      </p>

                      {item.id === 'cataratas-argentinas' && (
                        <div className="mt-3 rounded-lg border border-amber-400/30 bg-amber-400/10 p-2.5 text-xs text-amber-200">
                          A passarela da Garganta do Diabo está sujeita a condições operacionais do parque; consulte o status no dia do passeio.
                        </div>
                      )}

                      {!item.consultPrice && item.priceVan != null && (
                        <div className="mt-4 flex gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedVehicleByItem((prev) => ({
                                ...prev,
                                [item.id]: 'car'
                              }))
                            }
                            className={`flex-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                              activeVeh === 'car'
                                ? 'border-amber-400 bg-amber-400/15 text-amber-300'
                                : 'border-zinc-700 bg-zinc-950 text-zinc-400'
                            }`}
                          >
                            {t.catalog.carPill}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedVehicleByItem((prev) => ({
                                ...prev,
                                [item.id]: 'van'
                              }))
                            }
                            className={`flex-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                              activeVeh === 'van'
                                ? 'border-amber-400 bg-amber-400/15 text-amber-300'
                                : 'border-zinc-700 bg-zinc-950 text-zinc-400'
                            }`}
                          >
                            {t.catalog.vanPill}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="border-t border-zinc-800/80 bg-zinc-950/60 p-5">
                    <div className="flex items-end justify-between gap-2">
                      <div>
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                          {t.catalog.vehicleRateLabel}
                        </span>
                        <span className="text-xl font-extrabold text-amber-400">
                          {displayPrice}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedTourModal(item);
                          setModalVehicle(activeVeh);
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:border-amber-400/60"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        {t.catalog.detailsBtn}
                      </button>
                    </div>

                    <div className="mt-4 flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() => handleDirectTourWhatsApp(item)}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-zinc-950 hover:bg-emerald-400 transition-colors"
                      >
                        <MessageCircle className="h-4 w-4" />
                        {t.catalog.bookWhatsappBtn}
                      </button>

                      <button
                        type="button"
                        onClick={() => addTourToCart(item, activeVeh)}
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-400/10 px-4 py-2 text-xs font-bold text-amber-300 hover:bg-amber-400/20 transition-colors"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        {t.catalog.addToCartBtn}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Ingressos e Atrativos */}
      <section id="ingressos" className="border-t border-zinc-800/80 bg-zinc-950/50 py-14">
        <div className="mx-auto max-w-7xl px-4">
          <TicketsSection
            lang={lang}
            t={t}
            attractions={TICKET_ATTRACTIONS}
            onAddTicketToCart={handleAddTicketToCart}
            onQuoteTicketWhatsApp={handleQuoteTicketWhatsApp}
            onShareTickets={() =>
              handleShare(t.shareTicketsTitle, t.shareTicketsText)
            }
          />
        </div>
      </section>

      {/* Frota e Simulador de Rateio */}
      <section id="frota" className="mx-auto max-w-7xl px-4 py-14">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
            {t.fleet.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
            {t.fleet.title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-zinc-400">{t.fleet.desc}</p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {FLEET_DATA.map((vehicle) => {
            const vInfo = vehicle.i18n?.[lang] || vehicle.i18n?.PT;
            const currentIdx = fleetPhotoIdx[vehicle.id] || 0;
            const photo = vehicle.photos[currentIdx] || vehicle.photos[0];
            const photoInfo = photo?.i18n?.[lang] || photo?.i18n?.PT;
            const activeSpot = activeHotspot[vehicle.id];

            return (
              <div
                key={vehicle.id}
                className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/70"
              >
                <div className="relative h-64 w-full overflow-hidden bg-zinc-950">
                  <SmartImage
                    src={photo.src}
                    alt={photoInfo?.alt || vInfo.name}
                    className="h-full w-full object-cover"
                  />

                  {/* Hotspots */}
                  {(photoInfo?.hotspots || []).map((spot) => (
                    <button
                      key={spot.id}
                      type="button"
                      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                      onClick={() =>
                        setActiveHotspot((prev) => ({
                          ...prev,
                          [vehicle.id]:
                            prev[vehicle.id]?.id === spot.id ? null : spot
                        }))
                      }
                      className="absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-zinc-950 bg-amber-400 text-xs font-extrabold text-zinc-950 shadow-lg hover:scale-110 transition-transform"
                    >
                      {spot.id}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => setZoomPhoto({ src: photo.src, alt: photoInfo?.alt })}
                    title={t.fleet.zoomTitle}
                    className="absolute bottom-3 right-3 rounded-lg bg-zinc-950/85 p-2 text-zinc-200 hover:text-amber-400"
                  >
                    <ZoomIn className="h-4 w-4" />
                  </button>
                </div>

                {activeSpot && (
                  <div className="border-b border-zinc-800 bg-amber-400/10 px-5 py-3 text-xs">
                    <div className="flex items-center justify-between font-bold text-amber-300">
                      <span>{activeSpot.title}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveHotspot((prev) => ({ ...prev, [vehicle.id]: null }))
                        }
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="mt-1 text-zinc-200">{activeSpot.desc}</p>
                  </div>
                )}

                <div className="p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-amber-400/15 px-2.5 py-1 text-[11px] font-bold text-amber-300">
                      {vInfo.badge}
                    </span>
                    <div className="flex gap-1.5">
                      {vehicle.photos.map((p, idx) => (
                        <button
                          key={p.src}
                          type="button"
                          onClick={() =>
                            setFleetPhotoIdx((prev) => ({ ...prev, [vehicle.id]: idx }))
                          }
                          className={`rounded px-2 py-1 text-[11px] font-semibold ${
                            currentIdx === idx
                              ? 'bg-amber-400 text-zinc-950'
                              : 'bg-zinc-800 text-zinc-300'
                          }`}
                        >
                          {p.i18n?.[lang]?.angleLabel || `${t.fleet.photoLabel} ${idx + 1}`}
                        </button>
                      ))}
                    </div>
                  </div>

                  <h3 className="mt-3 text-xl font-bold text-white">{vInfo.name}</h3>
                  <p className="mt-1 text-sm text-zinc-400">{vInfo.subtitle}</p>

                  <ul className="mt-4 space-y-2 text-xs text-zinc-300">
                    {(vInfo.specs || []).map((spec, idx) => {
                      const IconComp = vehicle.specIcons?.[idx] || Check;
                      return (
                        <li key={spec} className="flex items-center gap-2">
                          <IconComp className="h-4 w-4 shrink-0 text-amber-400" />
                          <span>{spec}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Simulador de Rateio por Pessoa */}
        <div className="mt-8 rounded-2xl border border-amber-400/30 bg-zinc-900/80 p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                {t.fleet.simulatorLabel}
              </span>
              <h3 className="mt-1 text-xl font-bold text-white">
                {groupSize}{' '}
                {groupSize === 1 ? t.fleet.personSingular : t.fleet.personPlural}
              </h3>
            </div>
            <div className="text-right">
              <span className="block text-xs text-zinc-400">
                {t.fleet.estimatedSplit(formatBRL(simulatedVehicle.basePrice))}
              </span>
              <span className="text-2xl font-extrabold text-amber-400">
                {formatBRL(simulatedVehicle.perPersonEstimate)}
              </span>
            </div>
          </div>

          <input
            type="range"
            min={1}
            max={10}
            value={groupSize}
            onChange={(e) => setGroupSize(Number(e.target.value))}
            className="mt-4 w-full accent-amber-400"
          />
          <div className="mt-1 flex justify-between text-[11px] text-zinc-400">
            <span>1</span>
            <span>{t.fleet.sliderMid}</span>
            <span>{t.fleet.sliderMax}</span>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800 pt-4">
            <span className="text-xs text-zinc-300">
              Veículo sugerido: <strong className="text-white">{simulatedVehicle.localizedName}</strong>
            </span>
            <button
              type="button"
              onClick={() => {
                const msg = t.whatsapp.quoteFleet(
                  groupSize,
                  simulatedVehicle.localizedName
                );
                window.open(
                  buildWhatsAppUrl(BRAND_CONFIG.whatsapp, msg),
                  '_blank',
                  'noopener,noreferrer'
                );
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-zinc-950 hover:bg-emerald-400"
            >
              <MessageCircle className="h-4 w-4" />
              {t.fleet.quoteBtn(simulatedVehicle.localizedName, groupSize)}
            </button>
          </div>
        </div>
      </section>

      {/* Quem recebe você + Formas de pagamento */}
      <section id="sobre" className="border-t border-zinc-800/80 bg-zinc-950/60 py-14">
        <div className="mx-auto max-w-7xl space-y-12 px-4">
          <div className="grid gap-8 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 md:grid-cols-12 md:items-center">
            <div className="md:col-span-4">
              <div className="overflow-hidden rounded-xl border border-zinc-700 bg-zinc-950">
                <SmartImage
                  src="/fotos/rafael-2r.jpg"
                  alt="Rafael — 2R Turismo Foz"
                  className="h-72 w-full object-cover"
                />
              </div>
            </div>

            <div className="md:col-span-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
                QUEM RECEBE VOCÊ
              </p>
              <h2 className="mt-1 text-3xl font-extrabold text-white">
                Prazer, eu sou o Rafael
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                A <strong className="text-white">2R Turismo Foz</strong> é especializada em
                passeios privativos pela Tríplice Fronteira: Cataratas dos dois lados,
                Parque das Aves, Itaipu, compras no Paraguai e noites em Puerto Iguazú,
                sempre no ritmo do seu grupo e com valor fechado por veículo.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  { icon: Clock, title: 'Busca combinada', desc: 'Horários alinhados no WhatsApp' },
                  { icon: Users, title: 'Grupos de até 10', desc: 'Spin até 6p ou Van até 10p' },
                  { icon: ShieldCheck, title: 'Empresa regularizada', desc: `Cadastur ${BRAND_CONFIG.cadastur}` },
                  { icon: UserCheck, title: 'Atendimento direto', desc: 'Fale direto com a equipe' }
                ].map((box) => {
                  const Icon = box.icon;
                  return (
                    <div
                      key={box.title}
                      className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-3.5"
                    >
                      <div className="flex items-center gap-2 text-sm font-bold text-amber-300">
                        <Icon className="h-4 w-4" />
                        <span>{box.title}</span>
                      </div>
                      <p className="mt-1 text-xs text-zinc-400">{box.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Formas de pagamento */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
              SEM SURPRESA
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-white">
              Formas de pagamento
            </h2>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
                <div className="flex items-center gap-2.5 text-lg font-bold text-white">
                  <Wallet className="h-5 w-5 text-amber-400" />
                  <span>Pix à vista</span>
                </div>
                <p className="mt-2 text-sm text-zinc-300">
                  Pague o valor do veículo no Pix conforme combinado na reserva e
                  garanta seu horário com praticidade.
                </p>
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-5">
                <div className="flex items-center gap-2.5 text-lg font-bold text-white">
                  <CreditCard className="h-5 w-5 text-amber-400" />
                  <span>Cartão de crédito em até 10x</span>
                </div>
                <p className="mt-2 text-sm text-zinc-300">
                  Parcelamento em até 10x no cartão de crédito, com juros da
                  maquininha conforme condições combinadas no WhatsApp.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Perguntas Frequentes (FAQ) */}
      <section id="faq" className="mx-auto max-w-4xl px-4 py-14">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
            ANTES DE EMBARCAR
          </p>
          <h2 className="mt-1 text-3xl font-extrabold text-white">
            Perguntas frequentes
          </h2>
        </div>

        <div className="mt-8 space-y-3">
          {FAQ_ITEMS.map((faq) => {
            const isOpen = Boolean(openFaqIds[faq.id]);
            return (
              <div
                key={faq.id}
                className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/70"
              >
                <button
                  type="button"
                  onClick={() => toggleFaqItem(faq.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-white hover:text-amber-300"
                >
                  <span className="flex items-center gap-2.5">
                    <HelpCircle className="h-4 w-4 shrink-0 text-amber-400" />
                    <span>{faq.q}</span>
                  </span>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 shrink-0 text-amber-400" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0 text-zinc-400" />
                  )}
                </button>
                {isOpen && (
                  <div className="border-t border-zinc-800/80 px-5 py-4 text-sm leading-relaxed text-zinc-300">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Chamada Final + Footer */}
      <footer className="border-t border-zinc-800 bg-zinc-950">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <div className="rounded-2xl border border-amber-400/30 bg-zinc-900/80 p-8 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
              {t.customService.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
              {t.customService.title}
            </h2>
            <p className="mx-auto mt-2.5 max-w-2xl text-sm text-zinc-300">
              {t.customService.desc}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={buildWhatsAppUrl(BRAND_CONFIG.whatsapp, t.whatsapp.planGreeting)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-zinc-950 hover:bg-emerald-400"
              >
                <MessageCircle className="h-4 w-4" />
                Chamar no WhatsApp ({BRAND_CONFIG.phoneDisplay})
              </a>
              <button
                type="button"
                onClick={() => setReviewsModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-950 px-5 py-3 text-sm font-semibold text-zinc-200 hover:border-amber-400/60"
              >
                <Star className="h-4 w-4 text-amber-400" />
                {t.footer.viewReviewsBtn}
              </button>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-6 border-t border-zinc-800/80 pt-8 text-xs text-zinc-400 sm:flex-row sm:items-center">
            <div>
              <div className="font-bold text-zinc-200">{BRAND_CONFIG.name}</div>
              <div className="mt-1 flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-amber-400" />
                  {t.footer.location}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Phone className="h-3.5 w-3.5 text-amber-400" />
                  {BRAND_CONFIG.phoneDisplay}
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="inline-flex items-center gap-1">
  <Globe className="h-3.5 w-3.5 text-amber-400" />
  @{BRAND_CONFIG.instagram}
</span>
                  @{BRAND_CONFIG.instagram}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setCookieBannerVisible((prev) => !prev)}
                className="underline hover:text-zinc-200"
              >
                {t.footer.cookiePrefs}
              </button>
            </div>
          </div>

          {cookieBannerVisible && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900 p-4 text-xs text-zinc-300">
              <span>Utilizamos cookies essenciais para melhorar sua experiência no site.</span>
              <button
                type="button"
                onClick={() => {
                  setCookieBannerVisible(false);
                  showToast(t.cookieToast);
                }}
                className="rounded-lg bg-amber-400 px-3 py-1.5 font-bold text-zinc-950"
              >
                Salvar preferências
              </button>
            </div>
          )}
        </div>
      </footer>

      {/* Modal de Detalhes do Passeio */}
      {selectedTourModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-zinc-700 bg-zinc-900 p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-amber-400">
                  {selectedTourModal.countryFlag} {selectedTourModal.country}
                </span>
                <h3 className="mt-1 text-xl font-extrabold text-white">
                  {selectedTourModal.i18n?.[lang]?.title ||
                    selectedTourModal.i18n?.PT?.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTourModal(null)}
                className="rounded-lg bg-zinc-800 p-1.5 text-zinc-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-sm text-zinc-300">
              {selectedTourModal.i18n?.[lang]?.shortDesc ||
                selectedTourModal.i18n?.PT?.shortDesc}
            </p>

            <h4 className="mt-5 text-xs font-bold uppercase tracking-wider text-amber-400">
              {t.tourModal.detailsHeading}
            </h4>
            <ul className="mt-2 space-y-2 text-xs text-zinc-200">
              {(
                selectedTourModal.i18n?.[lang]?.highlights ||
                selectedTourModal.i18n?.PT?.highlights ||
                []
              ).map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            {selectedTourModal.docWarning && (
              <div className="mt-4 rounded-xl border border-amber-400/30 bg-amber-400/10 p-3.5 text-xs text-amber-200">
                <div className="flex items-center gap-1.5 font-bold">
                  <FileCheck2 className="h-4 w-4" />
                  <span>{t.tourModal.docHeading}</span>
                </div>
                <p className="mt-1">
                  {selectedTourModal.docWarning[lang] ||
                    selectedTourModal.docWarning.PT}
                </p>
              </div>
            )}

            {!selectedTourModal.consultPrice && selectedTourModal.priceVan != null && (
              <div className="mt-5">
                <p className="text-xs font-bold text-zinc-300">
                  {t.tourModal.selectVehicleHeading}
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setModalVehicle('car')}
                    className={`rounded-xl border p-3 text-left text-xs ${
                      modalVehicle === 'car'
                        ? 'border-amber-400 bg-amber-400/15 text-amber-200'
                        : 'border-zinc-700 bg-zinc-950 text-zinc-400'
                    }`}
                  >
                    <div className="font-bold">{t.tourModal.carOption}</div>
                    <div className="mt-1 text-sm font-extrabold text-amber-400">
                      {formatBRL(selectedTourModal.priceCar)}
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalVehicle('van')}
                    className={`rounded-xl border p-3 text-left text-xs ${
                      modalVehicle === 'van'
                        ? 'border-amber-400 bg-amber-400/15 text-amber-200'
                        : 'border-zinc-700 bg-zinc-950 text-zinc-400'
                    }`}
                  >
                    <div className="font-bold">{t.tourModal.vanOption}</div>
                    <div className="mt-1 text-sm font-extrabold text-amber-400">
                      {formatBRL(selectedTourModal.priceVan)}
                    </div>
                  </button>
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  addTourToCart(selectedTourModal, modalVehicle);
                  setSelectedTourModal(null);
                }}
                className="flex-1 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-bold text-zinc-950 hover:bg-amber-300"
              >
                {t.tourModal.addToCart}
              </button>
              <button
                type="button"
                onClick={() => {
                  const title =
                    selectedTourModal.i18n?.[lang]?.title ||
                    selectedTourModal.i18n?.PT?.title;
                  const chosenLabel = selectedTourModal.consultPrice
                    ? t.catalog.consultPrice
                    : modalVehicle === 'van'
                    ? `${t.tourModal.vanOption} (${formatBRL(selectedTourModal.priceVan)})`
                    : `${t.tourModal.carOption} (${formatBRL(selectedTourModal.priceCar)})`;
                  const msg = t.whatsapp.modalBook(title, chosenLabel);
                  window.open(
                    buildWhatsAppUrl(BRAND_CONFIG.whatsapp, msg),
                    '_blank',
                    'noopener,noreferrer'
                  );
                }}
                className="flex-1 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-zinc-950 hover:bg-emerald-400"
              >
                {t.tourModal.bookWhatsapp}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Drawer / Modal do Carrinho (Roteiro) */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm">
          <div className="flex h-full w-full max-w-md flex-col justify-between border-l border-zinc-800 bg-zinc-950 p-6">
            <div className="overflow-y-auto pr-1">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <h3 className="text-lg font-extrabold text-white">{t.cart.title}</h3>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  className="rounded-lg bg-zinc-900 p-1.5 text-zinc-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {cartItems.length === 0 ? (
                <div className="mt-10 text-center">
                  <p className="text-sm font-semibold text-zinc-200">{t.cart.emptyTitle}</p>
                  <p className="mt-1 text-xs text-zinc-400">{t.cart.emptyDesc}</p>
                </div>
              ) : (
                <ul className="mt-4 space-y-3">
                  {cartItems.map((entry) => (
                    <li
                      key={entry.uid}
                      className="flex items-start justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900/70 p-3.5"
                    >
                      <div>
                        <div className="text-sm font-bold text-white">{entry.title}</div>
                        <div className="mt-0.5 text-xs text-zinc-400">
                          {entry.vehicleLabel}
                        </div>
                        <div className="mt-1.5 text-xs font-extrabold text-amber-400">
                          {entry.consult || entry.unitPrice == null
                            ? t.catalog.consultPrice
                            : formatBRL(entry.unitPrice)}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeCartItem(entry.uid)}
                        title={t.cart.removeItemTitle}
                        className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-800 hover:text-rose-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-6 space-y-3 border-t border-zinc-800 pt-4 text-xs">
                <div>
                  <label className="block font-semibold text-zinc-300">
                    {t.cart.travelDateLabel}
                  </label>
                  <input
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-zinc-100"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-zinc-300">
                    {t.cart.travelersCountLabel}
                  </label>
                  <input
                    type="text"
                    value={travelersCount}
                    onChange={(e) => setTravelersCount(e.target.value)}
                    placeholder={t.cart.travelersPlaceholder}
                    className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-zinc-100"
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-zinc-800 pt-4">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-semibold text-zinc-400">
                  {t.cart.estimatedTotal}
                </span>
                <span className="text-xl font-extrabold text-amber-400">
                  {cartSummary.totalFormatted}
                </span>
              </div>
              {cartSummary.hasConsultItems && (
                <p className="mt-0.5 text-right text-[11px] text-amber-300">
                  {t.cart.plusConsult}
                </p>
              )}
              <button
                type="button"
                onClick={handleSendCartWhatsApp}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-xs font-extrabold text-zinc-950 hover:bg-emerald-400"
              >
                <MessageCircle className="h-4 w-4" />
                {t.cart.sendWhatsappBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Avaliações */}
      {reviewsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-700 bg-zinc-900 p-6">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div>
                <span className="rounded-md bg-amber-400/15 px-2.5 py-1 text-xs font-bold text-amber-300">
                  {t.reviewsModal.googleBadge}
                </span>
                <h3 className="mt-2 text-xl font-extrabold text-white">
                  {t.reviewsModal.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setReviewsModalOpen(false)}
                className="rounded-lg bg-zinc-800 p-1.5 text-zinc-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {REVIEWS.map((rev) => {
                const info = rev.i18n?.[lang] || rev.i18n?.PT;
                return (
                  <div
                    key={rev.name}
                    className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <div className="text-sm font-bold text-white">{rev.name}</div>
                        <div className="text-xs text-zinc-400">
                          {info.origin} · {info.tour}
                        </div>
                      </div>
                      <div className="flex gap-0.5 text-amber-400">
                        {Array.from({ length: rev.rating || 5 }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-amber-400" />
                        ))}
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      “{info.text}”
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Zoom da Foto */}
      {zoomPhoto && (
        <div
          onClick={() => setZoomPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        >
          <div className="relative max-h-[90vh] max-w-4xl">
            <button
              type="button"
              onClick={() => setZoomPhoto(null)}
              className="absolute -right-2 -top-2 rounded-full bg-zinc-900 p-2 text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={zoomPhoto.src}
              alt={zoomPhoto.alt || 'Foto ampliada'}
              className="max-h-[85vh] rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
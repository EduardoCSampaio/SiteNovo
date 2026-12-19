import React, { useMemo, useState } from 'react';
import {
  Share2,
  Search,
  X,
  ChevronDown,
  Plus,
  MessageCircle
} from 'lucide-react';
import { TICKET_ATTRACTIONS } from '../data/tickets';
import SmartImage from './SmartImage';

export default function TicketsSection({
  t,
  lang = 'PT',
  brandName,
  onShare,
  onAddTicketToCart,
  onOpenWhatsApp
}) {
  const [ticketCountryFilter, setTicketCountryFilter] = useState('TODOS');
  const [ticketSearchQuery, setTicketSearchQuery] = useState('');
  const [expandedTicketIds, setExpandedTicketIds] = useState({});

  const toggleTicketExpand = (id) => {
    setExpandedTicketIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const groupedTickets = useMemo(() => {
    const q = ticketSearchQuery.trim().toLowerCase();
    const countryOrder = ['BRASIL', 'ARGENTINA', 'PARAGUAI'];

    return countryOrder
      .filter((c) => ticketCountryFilter === 'TODOS' || ticketCountryFilter === c)
      .map((countryKey) => {
        const items = (TICKET_ATTRACTIONS || [])
          .filter((attr) => {
            if (!attr || attr.country !== countryKey) return false;
            const locActive =
              (attr.i18n && (attr.i18n[lang] || attr.i18n.PT)) || {};
            const locPt = (attr.i18n && attr.i18n.PT) || {};
            const optsActive = Array.isArray(locActive.options)
              ? locActive.options
              : Array.isArray(attr.options)
              ? attr.options
              : [];
            const optsPt = Array.isArray(locPt.options)
              ? locPt.options
              : Array.isArray(attr.options)
              ? attr.options
              : [];

            if (!q) return true;
            const title = (attr.title || '').toLowerCase();
            const subtitle = (
              locActive.subtitle ||
              attr.subtitle ||
              ''
            ).toLowerCase();
            const caption = (
              locActive.priceCaption ||
              attr.priceCaption ||
              ''
            ).toLowerCase();

            return (
              title.includes(q) ||
              subtitle.includes(q) ||
              caption.includes(q) ||
              optsActive.some((opt) =>
                (opt?.label || '').toLowerCase().includes(q)
              ) ||
              optsPt.some((opt) =>
                (opt?.label || '').toLowerCase().includes(q)
              )
            );
          })
          .map((attr) => {
            const loc =
              (attr.i18n && (attr.i18n[lang] || attr.i18n.PT)) || {};
            const rawOptions = Array.isArray(loc.options)
              ? loc.options
              : Array.isArray(attr.options)
              ? attr.options
              : [];

            const safeOptions =
              rawOptions.length > 0
                ? rawOptions
                : [
                    {
                      id: 'default',
                      label:
                        loc.priceCaption || attr.priceCaption || attr.title,
                      display:
                        loc.priceDisplay ||
                        attr.priceDisplay ||
                        t.tickets.consultLabel,
                      brlPrice: 0,
                      consult: Boolean(
                        attr.consultPrice || attr.seasonalRate
                      )
                    }
                  ];

            return {
              ...attr,
              subtitle: loc.subtitle ?? attr.subtitle ?? '',
              priceCaption: loc.priceCaption ?? attr.priceCaption ?? '',
              priceDisplay: loc.priceDisplay ?? attr.priceDisplay ?? '',
              oldPriceDisplay:
                loc.oldPriceDisplay ?? attr.oldPriceDisplay ?? '',
              approxBrlDisplay:
                loc.approxBrlDisplay ?? attr.approxBrlDisplay ?? '',
              options: safeOptions
            };
          });

        return {
          countryKey,
          header: t.tickets.countryHeaders[countryKey],
          items
        };
      })
      .filter((group) => group.items.length > 0);
  }, [ticketCountryFilter, ticketSearchQuery, lang, t]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      {/* Cabeçalho */}
      <div className="mb-6">
        <h2 className="text-2xl sm:text-4xl font-extrabold text-[#162847] tracking-tight">
          {t.tickets.title}
        </h2>
        <p className="text-sm sm:text-base text-stone-600 mt-2 leading-relaxed">
          {t.tickets.subtitleLine1}{' '}
          <br className="hidden sm:inline" />
          {t.tickets.subtitleLine2}
        </p>

        <div className="mt-4">
          <button
            type="button"
            onClick={() => onShare(t.shareTicketsTitle, t.shareTicketsText)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#0D5C46]/30 hover:border-[#0D5C46] text-[#0D5C46] text-xs font-bold shadow-2xs transition cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            {t.tickets.shareBtn}
          </button>
        </div>

        <p className="text-xs text-stone-500 mt-3">{t.tickets.fxNote}</p>
      </div>

      {/* Campo de busca */}
      <div className="mb-4">
        <label
          htmlFor="ticket-search-input"
          className="block text-xs sm:text-sm font-extrabold text-[#162847] mb-1.5"
        >
          {t.tickets.searchLabel}
        </label>
        <div className="relative">
          <input
            id="ticket-search-input"
            type="text"
            value={ticketSearchQuery}
            onChange={(e) => setTicketSearchQuery(e.target.value)}
            placeholder={t.tickets.searchPlaceholder}
            className="w-full px-4 py-2.5 pr-10 rounded-xl bg-white border border-stone-300/90 text-sm text-[#162847] placeholder:text-stone-400 focus:outline-none focus:border-[#0D5C46] shadow-2xs"
          />
          {ticketSearchQuery ? (
            <button
              type="button"
              onClick={() => setTicketSearchQuery('')}
              aria-label="Limpar busca"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <Search className="w-4 h-4 text-stone-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          )}
        </div>
      </div>

      {/* Filtros por país */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {[
          { key: 'TODOS', label: t.tickets.filterAll },
          { key: 'BRASIL', label: t.tickets.filterBrazil },
          { key: 'ARGENTINA', label: t.tickets.filterArgentina },
          { key: 'PARAGUAI', label: t.tickets.filterParaguay }
        ].map((pill) => {
          const isSelected = ticketCountryFilter === pill.key;
          return (
            <button
              key={pill.key}
              type="button"
              onClick={() => setTicketCountryFilter(pill.key)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                isSelected
                  ? 'bg-[#0D5C46] text-white shadow-xs'
                  : 'bg-white border border-stone-300/80 text-[#0D5C46] hover:bg-emerald-50/60'
              }`}
            >
              {pill.label}
            </button>
          );
        })}
      </div>

      {/* Listagem agrupada por país */}
      {groupedTickets.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 text-center border border-stone-200">
          <p className="text-stone-600 font-medium">{t.tickets.emptyText}</p>
          <button
            type="button"
            onClick={() => {
              setTicketCountryFilter('TODOS');
              setTicketSearchQuery('');
            }}
            className="mt-3 px-4 py-2 rounded-full bg-[#0D5C46] text-white text-xs font-bold cursor-pointer"
          >
            {t.tickets.clearFilters}
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {groupedTickets.map((group) => (
            <div key={group.countryKey}>
              <div className="flex items-baseline gap-2 mb-4">
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#162847] uppercase tracking-tight">
                  {group.header.name}
                </h3>
                <span className="text-xs text-stone-500 font-medium">
                  {group.header.currency}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-start">
                {group.items.map((attr) => {
                  const isExpanded = Boolean(expandedTicketIds[attr.id]);
                  return (
                    <article
                      key={attr.id}
                      className="bg-white rounded-2xl overflow-hidden border border-stone-200/90 shadow-xs hover:shadow-md transition-all flex flex-col"
                    >
                      {/* Foto + Título */}
                      <div className="relative h-40 overflow-hidden bg-[#0E2439]">
                        <SmartImage
                          src={attr.image}
                          fallbacks={['/fotos/cataratas-br-guia.jpg']}
                          alt={attr.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                        <div className="absolute bottom-3 left-4 right-4 text-white">
                          <h4 className="font-display text-lg sm:text-xl font-bold uppercase tracking-tight leading-tight drop-shadow">
                            {attr.title}
                          </h4>
                          {attr.subtitle && (
                            <p className="text-[10px] font-bold tracking-wider uppercase text-white/90 mt-0.5 drop-shadow">
                              {attr.subtitle}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Preço, Compartilhar e Expansão */}
                      <div className="p-4 flex flex-col gap-3">
                        <div className="flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            {attr.seasonalRate ? (
                              <span className="text-sm font-extrabold text-[#B45309] block">
                                {t.tickets.seasonalLabel}
                              </span>
                            ) : attr.consultPrice ? (
                              <span className="text-sm font-extrabold text-[#B45309] block">
                                {t.tickets.consultLabel}
                              </span>
                            ) : (
                              <>
                                <div className="flex flex-wrap items-baseline gap-1.5">
                                  <span className="text-xs text-stone-600">
                                    {t.tickets.startingFrom}
                                  </span>
                                  <span className="text-base sm:text-lg font-extrabold text-[#B45309]">
                                    {attr.priceDisplay}
                                  </span>
                                  {attr.oldPriceDisplay && (
                                    <span className="text-xs text-stone-400 whitespace-nowrap">
                                      <span>{t.tickets.ofPrice}</span>{' '}
                                      <span className="line-through">
                                        {attr.oldPriceDisplay}
                                      </span>
                                    </span>
                                  )}
                                  {attr.approxBrlDisplay && (
                                    <span className="text-xs font-extrabold text-[#162847]">
                                      {attr.approxBrlDisplay}
                                    </span>
                                  )}
                                </div>
                                {attr.priceCaption && (
                                  <p className="text-[11px] text-stone-500 mt-0.5 truncate">
                                    {attr.priceCaption}
                                  </p>
                                )}
                              </>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              onShare(
                                `${attr.title} - ${brandName}`,
                                `${attr.title} ${
                                  attr.priceDisplay
                                    ? `(${attr.priceDisplay})`
                                    : ''
                                } · ${brandName}`
                              )
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#0D5C46]/30 hover:border-[#0D5C46] text-[#0D5C46] text-xs font-bold shrink-0 transition cursor-pointer"
                          >
                            <Share2 className="w-3.5 h-3.5" />
                            {t.tickets.shareCardBtn}
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleTicketExpand(attr.id)}
                          className="w-full py-2.5 px-4 rounded-full bg-[#0D5C46] hover:bg-[#094433] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-2xs transition cursor-pointer"
                        >
                          <span>
                            {isExpanded
                              ? t.tickets.hidePricesBtn
                              : t.tickets.viewPricesBtn}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        {isExpanded && (
                          <div className="pt-2 border-t border-stone-100 space-y-2">
                            <p className="text-[11px] font-semibold text-stone-500">
                              {t.tickets.selectOptionHint}
                            </p>
                            {attr.options.map((opt, optIdx) => {
                              const optId = opt?.id || `opt-${optIdx}`;
                              const optLabel =
                                opt?.label || opt?.display || attr.title;
                              const optDisplay =
                                opt?.display || t.tickets.consultLabel;

                              return (
                                <div
                                  key={optId}
                                  className="p-2.5 rounded-xl bg-[#FAF7F2] border border-stone-200/80 flex items-center justify-between gap-2"
                                >
                                  <div className="min-w-0">
                                    <p className="text-xs font-bold text-[#162847] leading-snug">
                                      {optLabel}
                                    </p>
                                    <p className="text-xs font-extrabold text-[#B45309] mt-0.5">
                                      {optDisplay}
                                    </p>
                                  </div>

                                  <div className="flex items-center gap-1.5 shrink-0">
                                    {opt?.consult ? (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          onOpenWhatsApp(
                                            t.whatsapp.ticketQuote(
                                              attr.title,
                                              optLabel,
                                              optDisplay
                                            )
                                          )
                                        }
                                        className="px-3 py-1.5 rounded-full bg-[#F59331] hover:bg-[#E07E1E] text-white text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer"
                                      >
                                        <MessageCircle className="w-3 h-3" />
                                        {t.tickets.quoteWhatsappBtn}
                                      </button>
                                    ) : (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          if (typeof onAddTicketToCart === 'function') {
                                            onAddTicketToCart(attr, {
                                              ...opt,
                                              id: optId,
                                              label: optLabel,
                                              display: optDisplay
                                            });
                                          }
                                        }}
                                        className="px-3 py-1.5 rounded-full bg-[#0D5C46] hover:bg-[#094433] text-white text-[11px] font-extrabold inline-flex items-center gap-1 cursor-pointer"
                                      >
                                        <Plus className="w-3 h-3" />
                                        {t.tickets.addOptionBtn}
                                      </button>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
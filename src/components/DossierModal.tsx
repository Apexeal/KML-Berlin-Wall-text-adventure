import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { CHARACTER_TEMPLATES, UI_STRINGS } from '../data/registries';
import {
  ROUTE_METADATA,
  RUMOR_RELIABILITY_LABELS,
  RUMOR_SOURCE_LABELS,
} from '../data/rumors';
import {
  evaluateRouteAvailability,
  formatShortDate,
  getRelationshipDescriptor,
  localize,
} from '../engine/storyEngine';
import {
  EpistemicStatus,
  EscapeRouteId,
  GameState,
  Language,
  RouteProgress,
} from '../types/game';

export type DossierTab =
  | 'letters'
  | 'memories'
  | 'opportunities'
  | 'journal'
  | 'inventory'
  | 'contacts'
  | 'ledger';
type JournalFilter = 'all' | EpistemicStatus;
type LetterFilter = 'all' | 'incoming' | 'outgoing';

interface DossierModalProps {
  isOpen: boolean;
  initialTab?: DossierTab;
  onClose: () => void;
  state: GameState;
  language: Language;
  onMarkLetterRead: (letterId: string) => void;
}

export const DossierModal: React.FC<DossierModalProps> = ({
  isOpen,
  initialTab = 'letters',
  onClose,
  state,
  language,
  onMarkLetterRead,
}) => {
  const [activeTab, setActiveTab] = useState<DossierTab>(initialTab);
  const [journalFilter, setJournalFilter] = useState<JournalFilter>('all');
  const [letterFilter, setLetterFilter] = useState<LetterFilter>('all');
  const [selectedLetterId, setSelectedLetterId] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      if (state.letters.length > 0 && !selectedLetterId) {
        setSelectedLetterId(state.letters[0].id);
      }
    }
  }, [isOpen, initialTab, state.letters, selectedLetterId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredLetters = state.letters.filter((l) =>
    letterFilter === 'all' ? true : l.direction === letterFilter
  );

  const selectedLetter =
    filteredLetters.find((l) => l.id === selectedLetterId) ??
    filteredLetters[0] ??
    null;

  const handleSelectLetter = (id: string) => {
    setSelectedLetterId(id);
    const target = state.letters.find((l) => l.id === id);
    if (target && !target.read) {
      onMarkLetterRead(id);
    }
  };

  const evaluatedRoutes = evaluateRouteAvailability(state);
  const discoveredRoutes = (
    Object.values(evaluatedRoutes) as RouteProgress[]
  ).filter((r) => r.discovered);
  const dynamicRumors = [...(state.rumors ?? [])].reverse();

  const tabs: Array<{ id: DossierTab; label: string; count: number }> = [
    {
      id: 'letters',
      label: localize(UI_STRINGS.tabs.letters, language),
      count: state.letters.length,
    },
    {
      id: 'memories',
      label: localize(UI_STRINGS.tabs.memories, language),
      count: state.unlockedMemories?.length ?? 0,
    },
    {
      id: 'opportunities',
      label: localize(UI_STRINGS.tabs.opportunities, language),
      count: discoveredRoutes.length,
    },
    {
      id: 'journal',
      label: localize(UI_STRINGS.tabs.journal, language),
      count: state.discoveredInformation.length + dynamicRumors.length,
    },
    {
      id: 'inventory',
      label: localize(UI_STRINGS.tabs.inventory, language),
      count: state.inventory.length,
    },
    {
      id: 'contacts',
      label: localize(UI_STRINGS.tabs.contacts, language),
      count: state.knownCharacters.length,
    },
    {
      id: 'ledger',
      label: localize(UI_STRINGS.tabs.ledger, language),
      count: state.transactions?.length ?? 0,
    },
  ];

  const filteredJournal = [...state.discoveredInformation]
    .reverse()
    .filter((entry) =>
      journalFilter === 'all' ? true : entry.epistemicStatus === journalFilter
    );

  const getRouteStatusBadge = (route: RouteProgress): { text: string; tone: string } => {
    if (route.outcome === 'escaped') {
      return {
        text: language === 'de' ? 'Flucht gelungen' : 'Escaped',
        tone: 'text-[#758477]',
      };
    }
    if (route.outcome === 'wall_falls') {
      return {
        text: language === 'de' ? 'Mauerfall 1989' : 'The Wall Falls · 1989',
        tone: 'text-[#758477]',
      };
    }
    if (route.outcome === 'caught') {
      return {
        text: language === 'de' ? 'An der Grenze gefasst' : 'Captured',
        tone: 'text-[#873F3B]',
      };
    }
    if (route.outcome === 'selected') {
      return {
        text: language === 'de' ? 'Gewählter Weg' : 'Committed Path',
        tone: 'text-[#758477]',
      };
    }
    if (route.outcome === 'missed' || route.outcome === 'locked_out') {
      return {
        text:
          route.outcome === 'missed'
            ? language === 'de'
              ? 'Verpasst / Geschlossen'
              : 'Missed / Closed'
            : language === 'de'
              ? 'Nicht mehr verfügbar'
              : 'Locked Out',
        tone: 'text-[#873F3B]',
      };
    }
    if (route.available) {
      return {
        text: language === 'de' ? 'Möglichkeit offen' : 'Viable Opportunity',
        tone: 'text-[#758477]',
      };
    }
    return {
      text: language === 'de' ? 'Spur in Klärung' : 'Unresolved Lead',
      tone: 'text-[#6B4A3C]',
    };
  };

  const getEpistemicLabel = (status: EpistemicStatus): string => {
    if (status === 'confirmed') {
      return language === 'de' ? 'Gesicherte Zeitgeschichte' : 'Confirmed Historical Fact';
    }
    if (status === 'rumor') {
      return language === 'de' ? 'Unbestätigtes Gerücht' : 'Unverified Rumor';
    }
    return language === 'de' ? 'Persönliches Ereignis / Entschluss' : 'Personal Event & Decision';
  };

  const getPromiseStatusLabel = (status: 'active' | 'kept' | 'broken'): string => {
    if (status === 'kept') return language === 'de' ? 'Eingehalten' : 'Kept';
    if (status === 'broken') return language === 'de' ? 'Gebrochen' : 'Broken';
    return language === 'de' ? 'Offen' : 'Active';
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#20272B]/85 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={localize(UI_STRINGS.dossier, language)}
    >
      <div className="bg-[#D5D0C2] text-[#34332E] border border-[#3D484C] shadow-[0_24px_60px_rgba(0,0,0,0.6)] w-full max-w-4xl max-h-[86vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#20272B] text-[#D5D0C2] border-b border-[#3D484C]">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#D5D0C2]">
              {localize(UI_STRINGS.dossier, language)}
            </h2>
            <p className="font-archival text-xs text-[#A69A7C] mt-0.5">
              {state.playerName} · {formatShortDate(state.currentDate, language)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={localize(UI_STRINGS.saves.close, language)}
            className="p-2 text-[#A69A7C] hover:text-[#D5D0C2] hover:bg-[#3D484C]/50 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap border-b border-[#3D484C]/35 bg-[#A69A7C]/20 px-4 sm:px-6">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-3 text-sm font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'border-[#873F3B] text-[#34332E] bg-[#D5D0C2]/70'
                    : 'border-transparent text-[#777164] hover:text-[#34332E]'
                }`}
              >
                {tab.label}
                <span className="font-archival text-xs text-[#777164] ml-1.5">
                  ({tab.count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto paper-scroll p-6">
          {activeTab === 'letters' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1 p-1 bg-[#A69A7C]/25 border border-[#CFC5B2] w-fit">
                  {(
                    [
                      ['all', localize(UI_STRINGS.letterFilters.all, language)],
                      ['incoming', localize(UI_STRINGS.letterFilters.incoming, language)],
                      ['outgoing', localize(UI_STRINGS.letterFilters.outgoing, language)],
                    ] as Array<[LetterFilter, string]>
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setLetterFilter(key)}
                      className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        letterFilter === key
                          ? 'bg-[#34332E] text-[#F3EDE0]'
                          : 'text-[#5C564E] hover:text-[#34332E]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {state.pendingLetters.length > 0 && (
                  <p className="font-archival text-xs text-[#6B4A3C]">
                    {language === 'de'
                      ? 'Post unterwegs (Antwort auf dem Weg über Potsdam)'
                      : 'In transit via sorting post (awaiting reply)'}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-5 md:border-r md:border-[#CFC5B2] md:pr-4">
                  {filteredLetters.length === 0 ? (
                    <p className="text-sm text-[#777164]">
                      {language === 'de'
                        ? 'Keine Briefe in dieser Ansicht.'
                        : 'No letters in this view.'}
                    </p>
                  ) : (
                    <>
                      {(letterFilter === 'all' || letterFilter === 'incoming') && (
                        <section className="space-y-2">
                          <h3 className="font-archival text-[11px] uppercase tracking-wider text-[#777164] border-b border-[#CFC5B2] pb-1">
                            {language === 'de'
                              ? 'Empfangen von Anna'
                              : 'Received from Anna'}
                          </h3>
                          {filteredLetters
                            .filter((l) => l.direction === 'incoming')
                            .map((letter) => {
                              const isSelected = selectedLetter?.id === letter.id;
                              const written = letter.writtenDate ?? letter.date;
                              const received = letter.receivedDate ?? letter.date;
                              return (
                                <button
                                  key={letter.id}
                                  type="button"
                                  onClick={() => handleSelectLetter(letter.id)}
                                  className={`w-full text-left p-3 border transition-colors cursor-pointer ${
                                    isSelected
                                      ? 'bg-[#A69A7C]/25 border-[#873F3B]'
                                      : 'bg-[#A69A7C]/15 border-[#D7CEBC] hover:bg-[#EFE8DA]'
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2 font-archival text-[11px] text-[#777164]">
                                    <span>
                                      {language === 'de' ? 'Erh.' : 'Rcvd'}{' '}
                                      {formatShortDate(received, language)}
                                    </span>
                                    {!letter.read ? (
                                      <span className="text-[#873F3B] font-medium uppercase">
                                        {language === 'de' ? 'Ungelesen' : 'Unread'}
                                      </span>
                                    ) : (
                                      <span>
                                        {language === 'de' ? 'Gelesen' : 'Read'}
                                      </span>
                                    )}
                                  </div>
                                  <p className="font-medium text-sm text-[#34332E] mt-1">
                                    {localize(letter.subject, language, state)}
                                  </p>
                                  <p className="font-archival text-[10.5px] text-[#777164] mt-0.5">
                                    {language === 'de' ? 'Verf.' : 'Written'}{' '}
                                    {formatShortDate(written, language)}
                                  </p>
                                </button>
                              );
                            })}
                        </section>
                      )}

                      {(letterFilter === 'all' || letterFilter === 'outgoing') &&
                        filteredLetters.some((l) => l.direction === 'outgoing') && (
                          <section className="space-y-2">
                            <h3 className="font-archival text-[11px] uppercase tracking-wider text-[#777164] border-b border-[#CFC5B2] pb-1">
                              {language === 'de'
                                ? 'Von dir gesendet'
                                : 'Sent Letters (Your Copies)'}
                            </h3>
                            {filteredLetters
                              .filter((l) => l.direction === 'outgoing')
                              .map((letter) => {
                                const isSelected = selectedLetter?.id === letter.id;
                                const written = letter.writtenDate ?? letter.date;
                                return (
                                  <button
                                    key={letter.id}
                                    type="button"
                                    onClick={() => handleSelectLetter(letter.id)}
                                    className={`w-full text-left p-3 border transition-colors cursor-pointer ${
                                      isSelected
                                        ? 'bg-[#A69A7C]/25 border-[#873F3B]'
                                        : 'bg-[#A69A7C]/15 border-[#D7CEBC] hover:bg-[#EFE8DA]'
                                    }`}
                                  >
                                    <div className="flex items-center justify-between gap-2 font-archival text-[11px] text-[#777164]">
                                      <span>{formatShortDate(written, language)}</span>
                                      <span>
                                        {language === 'de' ? 'Gesendet' : 'Sent'}
                                      </span>
                                    </div>
                                    <p className="font-medium text-sm text-[#34332E] mt-1">
                                      {localize(letter.subject, language, state)}
                                    </p>
                                  </button>
                                );
                              })}
                          </section>
                        )}
                    </>
                  )}
                </div>

                <div className="md:col-span-2">
                  {selectedLetter ? (
                    <article className="bg-[#A69A7C]/15 border border-[#3D484C]/40 p-6">
                      <div className="border-b border-[#DFD7C6] pb-4 mb-5 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2 font-archival text-xs text-[#777164]">
                          <span>
                            {localize(selectedLetter.postmark, language, state)}
                          </span>
                          <span
                            className={
                              !selectedLetter.read
                                ? 'text-[#873F3B] font-medium uppercase'
                                : ''
                            }
                          >
                            {!selectedLetter.read
                              ? language === 'de'
                                ? 'Ungelesen'
                                : 'Unread'
                              : selectedLetter.direction === 'incoming'
                                ? language === 'de'
                                  ? 'Empfangen · Gelesen'
                                  : 'Received · Read'
                                : language === 'de'
                                  ? 'Gesendete Abschrift'
                                  : 'Sent Copy'}
                          </span>
                        </div>
                        <h3 className="font-display text-xl font-semibold text-[#34332E]">
                          {localize(selectedLetter.subject, language, state)}
                        </h3>
                        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 font-archival text-xs text-[#5C564E] pt-1">
                          <div>
                            <dt className="inline uppercase tracking-wider text-[#777164] mr-1.5">
                              {language === 'de' ? 'Absender:' : 'From:'}
                            </dt>
                            <dd className="inline">
                              {localize(selectedLetter.sender, language, state)}
                            </dd>
                          </div>
                          <div>
                            <dt className="inline uppercase tracking-wider text-[#777164] mr-1.5">
                              {language === 'de' ? 'Empfänger:' : 'To:'}
                            </dt>
                            <dd className="inline">
                              {localize(selectedLetter.recipient, language, state)}
                            </dd>
                          </div>
                          <div>
                            <dt className="inline uppercase tracking-wider text-[#777164] mr-1.5">
                              {language === 'de' ? 'Verfasst:' : 'Written:'}
                            </dt>
                            <dd className="inline">
                              {formatShortDate(
                                selectedLetter.writtenDate ?? selectedLetter.date,
                                language
                              )}
                            </dd>
                          </div>
                          <div>
                            <dt className="inline uppercase tracking-wider text-[#777164] mr-1.5">
                              {selectedLetter.direction === 'incoming'
                                ? language === 'de'
                                  ? 'Erhalten:'
                                  : 'Received:'
                                : language === 'de'
                                  ? 'Abgesandt:'
                                  : 'Dispatched:'}
                            </dt>
                            <dd className="inline">
                              {formatShortDate(
                                selectedLetter.receivedDate ?? selectedLetter.date,
                                language
                              )}
                            </dd>
                          </div>
                        </dl>
                      </div>
                      <div className="space-y-4 text-[15.5px] leading-relaxed text-[#25211C] whitespace-pre-line">
                        {localize(selectedLetter.body, language, state)}
                      </div>
                    </article>
                  ) : null}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'memories' && (
            <div className="max-w-2xl space-y-6">
              {/* Anna Persistent Profile (Qualitative Only) */}
              <section className="bg-[#A69A7C]/15 border border-[#3D484C]/40 p-5 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DFD7C6] pb-3">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#34332E]">
                      {state.annaProfile.name}
                    </h3>
                    <p className="text-xs text-[#6B4A3C] font-medium mt-0.5">
                      {language === 'de'
                        ? `${state.annaProfile.age} Jahre · ${localize(state.annaProfile.location, language, state)}`
                        : `Age ${state.annaProfile.age} · ${localize(state.annaProfile.location, language, state)}`}
                    </p>
                  </div>
                  <span className="font-archival text-xs text-[#5C564E]">
                    {getRelationshipDescriptor(state.relationshipWithAnna, language)}
                  </span>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <dt className="font-archival text-[11px] uppercase tracking-wider text-[#777164]">
                      {language === 'de' ? 'Beziehung' : 'Together'}
                    </dt>
                    <dd className="text-[#25211C] mt-0.5">
                      {localize(state.annaProfile.relationshipDuration, language, state)}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-archival text-[11px] uppercase tracking-wider text-[#777164]">
                      {language === 'de' ? 'Briefwechsel' : 'Correspondence'}
                    </dt>
                    <dd className="text-[#25211C] mt-0.5">
                      {language === 'de'
                        ? `${state.annaProfile.lettersSentCount} gesendet · ${state.annaProfile.lettersReceivedCount} erhalten`
                        : `${state.annaProfile.lettersSentCount} sent · ${state.annaProfile.lettersReceivedCount} received`}
                    </dd>
                  </div>
                </dl>

                <div className="text-sm leading-relaxed text-[#2C2823]">
                  <p className="font-archival text-[11px] uppercase tracking-wider text-[#777164] mb-1">
                    {language === 'de' ? 'Wesen & Eindrücke' : 'Personality'}
                  </p>
                  <p>{localize(state.annaProfile.personality, language, state)}</p>
                </div>

                <div>
                  <p className="font-archival text-[11px] uppercase tracking-wider text-[#777164] mb-1.5">
                    {language === 'de'
                      ? 'Was du über ihre Lage weißt'
                      : 'What You Know'}
                  </p>
                  <ul className="space-y-1.5 text-sm leading-relaxed text-[#2C2823]">
                    {state.annaProfile.discoveredFacts.map((fact, idx) => (
                      <li key={idx}>— {localize(fact, language, state)}</li>
                    ))}
                  </ul>
                </div>

                {state.annaProfile.promises.length > 0 && (
                  <div className="pt-3 border-t border-[#DFD7C6]">
                    <p className="font-archival text-[11px] uppercase tracking-wider text-[#777164] mb-1.5">
                      {language === 'de' ? 'Versprechen' : 'Promises'}
                    </p>
                    <ul className="space-y-2 text-sm text-[#2C2823]">
                      {state.annaProfile.promises.map((promise) => (
                        <li
                          key={promise.id}
                          className="flex items-baseline justify-between gap-4"
                        >
                          <span>— {localize(promise.description, language, state)}</span>
                          <span
                            className={`font-archival text-xs shrink-0 ${
                              promise.status === 'broken'
                                ? 'text-[#873F3B]'
                                : promise.status === 'kept'
                                  ? 'text-[#758477]'
                                  : 'text-[#777164]'
                            }`}
                          >
                            {getPromiseStatusLabel(promise.status)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>

              {/* Unlocked Memories */}
              <section className="space-y-3">
                <h3 className="font-archival text-xs uppercase tracking-wider text-[#777164]">
                  {language === 'de'
                    ? 'Gemeinsame Erinnerungen'
                    : 'Shared Memories'}
                </h3>

                {(!state.unlockedMemories || state.unlockedMemories.length === 0) ? (
                  <p className="text-sm text-[#777164]">
                    {language === 'de'
                      ? 'Noch keine Erinnerungen festgehalten. Sieh dich in der Wohnung um, lies Briefe oder halte im Alltag still inne.'
                      : 'No shared memories recorded yet. Look around your apartment, read letters, or pause to reflect at home.'}
                  </p>
                ) : (
                  <div className="space-y-4">
                    {state.unlockedMemories.map((memory) => (
                      <article
                        key={memory.id}
                        className="p-5 bg-[#A69A7C]/15 border border-[#3D484C]/40"
                      >
                        <p className="font-archival text-[11px] uppercase tracking-wider text-[#777164]">
                          {localize(memory.timeframe, language, state)} ·{' '}
                          {localize(memory.triggerHint, language, state)}
                        </p>
                        <h4 className="font-display text-lg font-semibold text-[#34332E] mt-1">
                          {localize(memory.title, language, state)}
                        </h4>
                        <p className="text-[15.5px] leading-relaxed text-[#2C2823] mt-2">
                          {localize(memory.body, language, state)}
                        </p>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            </div>
          )}

          {activeTab === 'opportunities' && (
            <div className="max-w-2xl space-y-5">
              {discoveredRoutes.length === 0 ? (
                <div className="p-5 bg-[#A69A7C]/15 border border-[#3D484C]/40 space-y-2">
                  <h3 className="font-display text-lg font-semibold text-[#34332E]">
                    {language === 'de'
                      ? 'Noch keine greifbaren Wege'
                      : 'No Viable Paths Uncovered Yet'}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#423D36]">
                    {language === 'de'
                      ? 'Noch haben sich keine konkreten Fluchtwege gezeigt. Halte deinen Alltag aufrecht, sprich mit vertrauten Freunden, besuche ruhige Treffen und prüfe Gerüchte sorgfältig.'
                      : 'No concrete escape opportunities have emerged yet. Maintain your daily routine, speak with trusted acquaintances, attend quiet gatherings, and weigh what you hear carefully.'}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {discoveredRoutes.map((route) => {
                    const meta = ROUTE_METADATA[route.routeId as EscapeRouteId];
                    const badge = getRouteStatusBadge(route);
                    const contactNames = route.charactersIntroduced
                      .map((id) => {
                        const known = state.knownCharacters.find((c) => c.id === id);
                        return known?.name ?? CHARACTER_TEMPLATES[id]?.name ?? id;
                      })
                      .filter(Boolean);

                    return (
                      <article
                        key={route.routeId}
                        className="p-5 bg-[#A69A7C]/15 border border-[#3D484C]/40 space-y-3"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DFD7C6] pb-2.5">
                          <h3 className="font-display text-lg font-semibold text-[#34332E]">
                            {localize(meta.title, language, state)}
                          </h3>
                          <span className={`font-archival text-xs uppercase ${badge.tone}`}>
                            {badge.text}
                          </span>
                        </div>

                        <p className="text-sm leading-relaxed text-[#2C2823]">
                          {localize(meta.summary, language, state)}
                        </p>

                        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                          {contactNames.length > 0 && (
                            <div>
                              <dt className="font-archival uppercase tracking-wider text-[#777164]">
                                {language === 'de' ? 'Beteiligte Kontakte' : 'Connected People'}
                              </dt>
                              <dd className="text-[#25211C] mt-0.5">
                                {contactNames.join(', ')}
                              </dd>
                            </div>
                          )}
                          <div>
                            <dt className="font-archival uppercase tracking-wider text-[#777164]">
                              {language === 'de' ? 'Vertrauenslage' : 'Confidence'}
                            </dt>
                            <dd className="text-[#25211C] mt-0.5">
                              {route.trustEstablished
                                ? language === 'de'
                                  ? 'Persönlich abgesichert'
                                  : 'Directly established'
                                : language === 'de'
                                  ? 'Noch nicht abgesichert'
                                  : 'Needs direct confirmation'}
                            </dd>
                          </div>
                        </dl>

                        {route.unavailableReason && !route.available && (
                          <p className="text-xs leading-relaxed text-[#873F3B] bg-[#F3EAE5] border border-[#DFC7BF] px-3 py-2">
                            {localize(route.unavailableReason, language, state)}
                          </p>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'journal' && (
            <div className="max-w-2xl space-y-5">
              {/* Interactive filter bar */}
              <div className="flex flex-wrap items-center gap-1 p-1 bg-[#A69A7C]/25 border border-[#CFC5B2] w-fit">
                {(
                  [
                    ['all', localize(UI_STRINGS.journalFilters.all, language)],
                    ['confirmed', localize(UI_STRINGS.journalFilters.confirmed, language)],
                    ['rumor', localize(UI_STRINGS.journalFilters.rumor, language)],
                    ['personal', localize(UI_STRINGS.journalFilters.personal, language)],
                  ] as Array<[JournalFilter, string]>
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setJournalFilter(key)}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      journalFilter === key
                        ? 'bg-[#34332E] text-[#F3EDE0]'
                        : 'text-[#5C564E] hover:text-[#34332E]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {(journalFilter === 'all' || journalFilter === 'rumor') &&
                dynamicRumors.length > 0 && (
                  <section className="space-y-3 pb-4 border-b border-[#CFC5B2]">
                    <h3 className="font-archival text-xs uppercase tracking-wider text-[#777164]">
                      {language === 'de'
                        ? 'Gerüchte & Verlässlichkeit'
                        : 'Tracked Rumors & Leads'}
                    </h3>
                    <div className="space-y-3">
                      {dynamicRumors.map((rumor) => (
                        <div
                          key={rumor.id}
                          className="p-4 bg-[#A69A7C]/15 border border-[#3D484C]/40 space-y-1.5"
                        >
                          <div className="flex flex-wrap items-center gap-2 font-archival text-xs text-[#777164]">
                            {rumor.discoveredDate && (
                              <>
                                <span>{formatShortDate(rumor.discoveredDate, language)}</span>
                                <span aria-hidden="true">·</span>
                              </>
                            )}
                            <span>
                              {localize(RUMOR_SOURCE_LABELS[rumor.source], language)}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span
                              className={
                                rumor.reliability === 'confirmed'
                                  ? 'text-[#758477] font-medium'
                                  : rumor.reliability === 'trusted'
                                    ? 'text-[#4F4A42] font-medium'
                                    : 'text-[#873F3B]'
                              }
                            >
                              {localize(
                                RUMOR_RELIABILITY_LABELS[rumor.reliability],
                                language
                              )}
                            </span>
                          </div>
                          <h4 className="font-display text-base font-semibold text-[#34332E]">
                            {localize(rumor.title, language, state)}
                          </h4>
                          <p className="text-sm leading-relaxed text-[#2C2823]">
                            {localize(rumor.body, language, state)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

              {filteredJournal.length === 0 &&
              (journalFilter !== 'rumor' || dynamicRumors.length === 0) ? (
                <p className="text-sm text-[#777164]">
                  {language === 'de'
                    ? 'Keine Einträge in dieser Kategorie.'
                    : 'No entries recorded in this category.'}
                </p>
              ) : (
                <div className="space-y-4">
                  {filteredJournal.map((entry) => (
                    <div
                      key={entry.id}
                      className="pb-4 border-b border-[#D7CEBC] last:border-b-0"
                    >
                      <div className="flex flex-wrap items-center gap-2 font-archival text-xs text-[#777164]">
                        <span>{formatShortDate(entry.date, language)}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            entry.epistemicStatus === 'rumor'
                              ? 'text-[#873F3B]'
                              : 'text-[#4F4A42]'
                          }
                        >
                          {getEpistemicLabel(entry.epistemicStatus)}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-semibold text-[#34332E] mt-1">
                        {localize(entry.title, language, state)}
                      </h3>
                      <p className="text-[15.5px] leading-relaxed text-[#2C2823] mt-1.5">
                        {localize(entry.body, language, state)}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'inventory' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {state.inventory.length === 0 ? (
                <p className="text-sm text-[#777164]">
                  {language === 'de' ? 'Keine Gegenstände.' : 'No items carried.'}
                </p>
              ) : (
                state.inventory.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 bg-[#A69A7C]/15 border border-[#3D484C]/40"
                  >
                    <p className="font-archival text-[11px] uppercase tracking-wider text-[#777164]">
                      {formatShortDate(item.acquiredDate, language)}
                    </p>
                    <h3 className="font-semibold text-base text-[#34332E] mt-1">
                      {localize(item.name, language, state)}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#423D36] mt-1.5">
                      {localize(item.description, language, state)}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'contacts' && (
            <div className="space-y-5 max-w-2xl">
              {state.knownCharacters.map((char) => {
                const knownLinks = (char.connections ?? [])
                  .map((connId) => state.knownCharacters.find((c) => c.id === connId)?.name)
                  .filter(Boolean) as string[];

                return (
                  <div
                    key={char.id}
                    className="p-4 bg-[#A69A7C]/15 border border-[#3D484C]/40"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold text-[#34332E]">
                        {char.name}
                      </h3>
                      <span className="font-archival text-xs text-[#777164]">
                        {localize(char.location, language, state)}
                      </span>
                    </div>
                    <p className="text-xs text-[#6B4A3C] font-medium mt-0.5">
                      {localize(char.role, language, state)}
                    </p>
                    {(char.personality || char.scheduleHint || knownLinks.length > 0) && (
                      <div className="mt-2.5 pt-2 border-t border-[#E6DFCF] text-xs text-[#5C564E] space-y-1">
                        {char.personality && (
                          <p>
                            <span className="font-archival uppercase text-[10.5px] tracking-wider text-[#777164] mr-1.5">
                              {language === 'de' ? 'Wesen:' : 'Manner:'}
                            </span>
                            {localize(char.personality, language, state)}
                          </p>
                        )}
                        {char.scheduleHint && (
                          <p>
                            <span className="font-archival uppercase text-[10.5px] tracking-wider text-[#777164] mr-1.5">
                              {language === 'de' ? 'Anzutreffen:' : 'Usually:'}
                            </span>
                            {localize(char.scheduleHint, language, state)}
                          </p>
                        )}
                        {knownLinks.length > 0 && (
                          <p>
                            <span className="font-archival uppercase text-[10.5px] tracking-wider text-[#777164] mr-1.5">
                              {language === 'de' ? 'Bekannte:' : 'Known Links:'}
                            </span>
                            {knownLinks.join(', ')}
                          </p>
                        )}
                      </div>
                    )}
                    <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[#2C2823]">
                      {char.notes.map((note, idx) => (
                        <li key={idx}>— {localize(note, language, state)}</li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'ledger' && (
            <div className="max-w-2xl">
              <div className="flex items-baseline justify-between pb-3 mb-4 border-b border-[#CFC5B2]">
                <span className="font-archival text-xs uppercase tracking-wider text-[#777164]">
                  {language === 'de' ? 'Kassenbestand' : 'Current Balance'}
                </span>
                <span className="font-archival text-base font-medium text-[#34332E]">
                  {language === 'de'
                    ? `${state.money.toFixed(2).replace('.', ',')} DM-Ost`
                    : `${state.money.toFixed(2)} DM-Ost`}
                </span>
              </div>

              {(!state.transactions || state.transactions.length === 0) ? (
                <p className="text-sm text-[#777164]">
                  {language === 'de' ? 'Noch keine Buchungen.' : 'No transactions recorded yet.'}
                </p>
              ) : (
                <div className="divide-y divide-[#DFD7C6]">
                  {state.transactions.map((tx) => {
                    const sign = tx.amount > 0 ? '+' : '';
                    const formatted =
                      language === 'de'
                        ? `${sign}${tx.amount.toFixed(2).replace('.', ',')} DM`
                        : `${sign}${tx.amount.toFixed(2)} DM`;
                    return (
                      <div
                        key={tx.id}
                        className="py-2.5 flex items-baseline justify-between gap-4 text-sm"
                      >
                        <div>
                          <span className="font-archival text-xs text-[#777164] mr-3">
                            {formatShortDate(tx.date, language)}
                          </span>
                          <span className="text-[#25211C]">
                            {localize(tx.description, language, state)}
                          </span>
                        </div>
                        <span
                          className={`font-archival text-xs shrink-0 ${
                            tx.amount > 0 ? 'text-[#758477]' : 'text-[#873F3B]'
                          }`}
                        >
                          {formatted}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

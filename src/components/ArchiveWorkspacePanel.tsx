import React, { useMemo, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { PROTOTYPE_DOCUMENTS } from '../data/prototypeScene';
import { CHARACTER_TEMPLATES, UI_STRINGS } from '../data/registries';
import {
  ROUTE_METADATA,
  RUMOR_RELIABILITY_LABELS,
  RUMOR_SOURCE_LABELS,
} from '../data/rumors';
import {
  evaluateRouteAvailability,
  formatDisplayTime,
  formatShortDate,
  getRelationshipDescriptor,
  localize,
} from '../engine/storyEngine';
import {
  EpistemicStatus,
  EscapeRouteId,
  GameState,
  HistoryEntry,
  Language,
  RouteProgress,
} from '../types/game';

export type WorkspaceSection =
  | 'story'
  | 'inventory'
  | 'documents'
  | 'contacts'
  | 'journal'
  | 'history';

type DocumentSubView = 'letters' | 'papers' | 'anna' | 'leads';
type JournalFilter = 'all' | EpistemicStatus;
type LetterFilter = 'all' | 'incoming' | 'outgoing';

interface ArchiveWorkspacePanelProps {
  section: Exclude<WorkspaceSection, 'story'>;
  language: Language;
  gameState: GameState | null;
  prototypeMode: boolean;
  prototypeHistory: HistoryEntry[];
  onSelectSection: (section: Exclude<WorkspaceSection, 'story'>) => void;
  onReturnToStory: () => void;
  onMarkLetterRead: (letterId: string) => void;
}

const PROTOTYPE_INVENTORY = [
  {
    id: 'proto_inv_id',
    acquiredDate: '1961-08-13',
    category: 'document' as const,
    name: {
      en: 'GDR Identity Booklet (Personalausweis)',
      de: 'Personalausweis der DDR',
    },
    description: {
      en: 'Blue linen booklet carried inside your coat pocket. Checked at tram stops since August 13.',
      de: 'Blauer Leinenausweis in der Manteltasche. Seit dem 13. August an Haltestellen kontrolliert.',
    },
  },
  {
    id: 'proto_inv_photo',
    acquiredDate: '1960-06-14',
    category: 'personal' as const,
    name: {
      en: 'Small Photograph on the Table',
      de: 'Kleines Foto auf dem Tisch',
    },
    description: {
      en: 'Black-and-white summer snapshot with a Charlottenburg street address penciled on the reverse.',
      de: 'Schwarz-Weiß-Sommerfoto mit einer mit Bleistift notierten Charlottenburger Adresse auf der Rückseite.',
    },
  },
  {
    id: 'proto_inv_key',
    acquiredDate: '1959-04-01',
    category: 'personal' as const,
    name: {
      en: 'Apartment Brass Key',
      de: 'Wohnungsschlüssel aus Messing',
    },
    description: {
      en: 'Worn brass key to the upstairs room overlooking the Prenzlauer Berg street.',
      de: 'Abgenutzter Messingschlüssel zum Zimmer über der Straße in Prenzlauer Berg.',
    },
  },
];

const PROTOTYPE_CONTACTS = [
  {
    id: 'proto_lindner',
    name: 'Frau Lindner',
    role: { en: 'Downstairs Neighbour', de: 'Nachbarin aus dem Stockwerk darunter' },
    location: { en: 'Second Floor Landing', de: 'Treppenabsatz im 2. Stock' },
    note: {
      en: 'Warned you quietly at dawn about identity checks at the tram stop.',
      de: 'Warnte dich im Morgengrauen leise vor Ausweiskontrollen an der Haltestelle.',
    },
  },
  {
    id: 'proto_anna',
    name: 'Anna Müller',
    role: { en: 'Stranded in West Berlin', de: 'In West-Berlin abgeschnitten' },
    location: { en: 'Charlottenburg, West Berlin', de: 'Charlottenburg, West-Berlin' },
    note: {
      en: 'Her penciled West Berlin address rests on the back of the table photograph.',
      de: 'Ihre West-Berliner Adresse steht mit Bleistift auf der Rückseite des Tischfotos.',
    },
  },
];

const PROTOTYPE_JOURNAL = [
  {
    id: 'proto_j_1',
    date: '1961-08-13',
    status: 'confirmed' as EpistemicStatus,
    title: {
      en: 'Sector Border Sealed',
      de: 'Sektorengrenze abgeriegelt',
    },
    body: {
      en: 'Barbed wire and uniformed guards halted movement between East and West Berlin overnight.',
      de: 'Stacheldraht und bewaffnete Posten unterbrachen über Nacht jeden freien Übergang.',
    },
  },
  {
    id: 'proto_j_2',
    date: '1961-08-17',
    status: 'personal' as EpistemicStatus,
    title: {
      en: 'Morning Observations',
      de: 'Beobachtungen am Morgen',
    },
    body: {
      en: 'Two weeks since closure. Mother urges caution, yet staying indefinitely feels untenable.',
      de: 'Zwei Wochen nach der Abriegelung. Mutter mahnt zur Vorsicht, doch auf Dauer hierzubleiben erscheint unmöglich.',
    },
  },
];

export const ArchiveWorkspacePanel: React.FC<ArchiveWorkspacePanelProps> = ({
  section,
  language,
  gameState,
  prototypeMode,
  prototypeHistory,
  onSelectSection,
  onReturnToStory,
  onMarkLetterRead,
}) => {
  const [docSubView, setDocSubView] = useState<DocumentSubView>(
    prototypeMode ? 'papers' : 'letters'
  );
  const [letterFilter, setLetterFilter] = useState<LetterFilter>('all');
  const [selectedLetterId, setSelectedLetterId] = useState<string | null>(null);
  const [journalFilter, setJournalFilter] = useState<JournalFilter>('all');

  const sectionTitle = localize(UI_STRINGS.sections[section], language);

  const letters = useMemo(() => gameState?.letters ?? [], [gameState?.letters]);
  const filteredLetters = useMemo(
    () =>
      letters.filter((l) =>
        letterFilter === 'all' ? true : l.direction === letterFilter
      ),
    [letters, letterFilter]
  );

  const selectedLetter =
    filteredLetters.find((l) => l.id === selectedLetterId) ??
    filteredLetters[0] ??
    null;

  const handleSelectLetter = (id: string) => {
    setSelectedLetterId(id);
    const target = letters.find((l) => l.id === id);
    if (target && !target.read) {
      onMarkLetterRead(id);
    }
  };

  const evaluatedRoutes = useMemo(
    () => (gameState ? evaluateRouteAvailability(gameState) : null),
    [gameState]
  );
  const discoveredRoutes = useMemo(
    () =>
      evaluatedRoutes
        ? (Object.values(evaluatedRoutes) as RouteProgress[]).filter(
            (r) => r.discovered
          )
        : [],
    [evaluatedRoutes]
  );

  const dynamicRumors = useMemo(
    () => [...(gameState?.rumors ?? [])].reverse(),
    [gameState?.rumors]
  );

  const filteredJournal = useMemo(() => {
    if (!gameState) return [];
    return [...gameState.discoveredInformation]
      .reverse()
      .filter((entry) =>
        journalFilter === 'all' ? true : entry.epistemicStatus === journalFilter
      );
  }, [gameState, journalFilter]);

  const activeHistory = prototypeMode
    ? prototypeHistory
    : gameState?.history ?? [];

  const getEpistemicLabel = (status: EpistemicStatus): string => {
    if (status === 'confirmed') {
      return language === 'de'
        ? 'Gesicherte Zeitgeschichte'
        : 'Confirmed Historical Record';
    }
    if (status === 'rumor') {
      return language === 'de' ? 'Unbestätigtes Gerücht' : 'Unverified Rumor';
    }
    return language === 'de'
      ? 'Persönliche Aufzeichnung'
      : 'Personal Record';
  };

  const getRouteStatusLabel = (
    route: RouteProgress
  ): { text: string; tone: string } => {
    if (route.outcome === 'escaped' || route.outcome === 'wall_falls') {
      return {
        text:
          route.outcome === 'wall_falls'
            ? language === 'de'
              ? 'Mauerfall 1989'
              : 'The Wall Falls · 1989'
            : language === 'de'
              ? 'Flucht gelungen'
              : 'Escaped',
        tone: 'text-[#758477]',
      };
    }
    if (route.outcome === 'caught') {
      return {
        text: language === 'de' ? 'Festgenommen' : 'Captured',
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
          language === 'de' ? 'Nicht mehr offen' : 'Closed / Unavailable',
        tone: 'text-[#873F3B]',
      };
    }
    if (route.available) {
      return {
        text: language === 'de' ? 'Offene Möglichkeit' : 'Viable Opportunity',
        tone: 'text-[#758477]',
      };
    }
    return {
      text: language === 'de' ? 'Spur in Klärung' : 'Unresolved Lead',
      tone: 'text-[#777164]',
    };
  };

  return (
    <div className="space-y-6">
      {/* Masthead & Section Navigation */}
      <div className="border-b border-[#3D484C]/35 pb-4 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <p className="font-archival text-[11px] uppercase tracking-wider text-[#777164]">
              {language === 'de' ? 'Persönliche Akte' : 'Personal Archive'}
            </p>
            <h1 className="font-display text-2xl sm:text-[28px] font-semibold text-[#34332E] mt-1">
              {sectionTitle}
            </h1>
          </div>

          <button
            type="button"
            onClick={onReturnToStory}
            className="inline-flex items-center gap-1.5 font-archival text-xs text-[#873F3B] hover:text-[#34332E] underline underline-offset-4 cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{localize(UI_STRINGS.sections.returnToStory, language)}</span>
          </button>
        </div>

        <nav
          aria-label={localize(UI_STRINGS.dossier, language)}
          className="flex flex-wrap items-center gap-1.5"
        >
          {(
            ['inventory', 'documents', 'contacts', 'journal', 'history'] as const
          ).map((sec) => {
            const active = section === sec;
            return (
              <button
                key={sec}
                type="button"
                onClick={() => onSelectSection(sec)}
                className={`px-3 py-1.5 font-archival text-xs border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'border-[#873F3B] bg-[#20272B] text-[#D5D0C2]'
                    : 'border-[#3D484C]/40 text-[#34332E] hover:bg-[#A69A7C]/30'
                }`}
              >
                {localize(UI_STRINGS.sections[sec], language)}
              </button>
            );
          })}
        </nav>
      </div>

      {/* INVENTORY */}
      {section === 'inventory' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {(prototypeMode ? PROTOTYPE_INVENTORY : gameState?.inventory ?? []).map(
            (item) => (
              <article
                key={item.id}
                className="p-4 border border-[#3D484C]/40 bg-[#A69A7C]/15 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2 font-archival text-[11px] uppercase tracking-wider text-[#777164]">
                  <span>{formatShortDate(item.acquiredDate, language)}</span>
                  <span>{item.category}</span>
                </div>
                <h2 className="font-typewriter font-bold text-base text-[#34332E]">
                  {localize(item.name, language, gameState ?? undefined)}
                </h2>
                <p className="font-typewriter text-sm leading-relaxed text-[#34332E]/90">
                  {localize(item.description, language, gameState ?? undefined)}
                </p>
              </article>
            )
          )}
        </div>
      )}

      {/* DOCUMENTS (Papers, Letters, Anna Profile, Leads) */}
      {section === 'documents' && (
        <div className="space-y-5">
          {!prototypeMode && gameState && (
            <div className="flex flex-wrap items-center gap-1 border-b border-[#3D484C]/35 pb-2">
              {(
                [
                  [
                    'letters',
                    `${localize(UI_STRINGS.tabs.letters, language)} (${gameState.letters.length})`,
                  ],
                  [
                    'papers',
                    `${language === 'de' ? 'Papiere & Kasse' : 'Papers & Ledger'}`,
                  ],
                  [
                    'anna',
                    `${localize(UI_STRINGS.tabs.memories, language)} (${gameState.unlockedMemories?.length ?? 0})`,
                  ],
                  [
                    'leads',
                    `${localize(UI_STRINGS.tabs.opportunities, language)} (${discoveredRoutes.length})`,
                  ],
                ] as Array<[DocumentSubView, string]>
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setDocSubView(key)}
                  className={`px-3 py-1.5 font-archival text-xs border transition-colors cursor-pointer whitespace-nowrap ${
                    docSubView === key
                      ? 'border-[#873F3B] bg-[#20272B] text-[#D5D0C2]'
                      : 'border-[#3D484C]/40 text-[#34332E] hover:bg-[#A69A7C]/30'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}

          {/* Prototype Documents OR Papers & Ledger */}
          {(prototypeMode || docSubView === 'papers') && (
            <div className="space-y-4">
              {PROTOTYPE_DOCUMENTS.map((doc) => (
                <article
                  key={doc.id}
                  className="p-4 border border-[#3D484C]/45 bg-[#A69A7C]/15 space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-archival text-[11px] text-[#777164]">
                    <span>{doc.code}</span>
                    <span>{formatShortDate(doc.date, language)}</span>
                  </div>
                  <h2 className="font-typewriter font-bold text-base text-[#34332E]">
                    {localize(doc.title, language)}
                  </h2>
                  <p className="font-typewriter text-sm leading-relaxed text-[#34332E]/90">
                    {localize(doc.body, language)}
                  </p>
                </article>
              ))}

              {!prototypeMode && gameState && (
                <section className="pt-4 border-t border-[#3D484C]/35 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-archival text-xs uppercase tracking-wider text-[#777164]">
                      {localize(UI_STRINGS.tabs.ledger, language)}
                    </h3>
                    <span className="font-archival text-sm font-medium text-[#34332E]">
                      {language === 'de'
                        ? `${gameState.money.toFixed(2).replace('.', ',')} DM-Ost`
                        : `${gameState.money.toFixed(2)} DM-Ost`}
                    </span>
                  </div>
                  {gameState.transactions && gameState.transactions.length > 0 && (
                    <div className="divide-y divide-[#3D484C]/25 border border-[#3D484C]/35">
                      {gameState.transactions.map((tx) => {
                        const sign = tx.amount > 0 ? '+' : '';
                        const amt =
                          language === 'de'
                            ? `${sign}${tx.amount.toFixed(2).replace('.', ',')} DM`
                            : `${sign}${tx.amount.toFixed(2)} DM`;
                        return (
                          <div
                            key={tx.id}
                            className="px-3.5 py-2 flex items-baseline justify-between gap-4 text-xs"
                          >
                            <div>
                              <span className="font-archival text-[#777164] mr-2.5">
                                {formatShortDate(tx.date, language)}
                              </span>
                              <span className="font-typewriter text-[#34332E]">
                                {localize(tx.description, language, gameState)}
                              </span>
                            </div>
                            <span
                              className={`font-archival shrink-0 ${
                                tx.amount > 0 ? 'text-[#758477]' : 'text-[#873F3B]'
                              }`}
                            >
                              {amt}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>
              )}
            </div>
          )}

          {/* Correspondence (Story Mode) */}
          {!prototypeMode && gameState && docSubView === 'letters' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex border border-[#3D484C]/45">
                  {(
                    [
                      ['all', localize(UI_STRINGS.letterFilters.all, language)],
                      [
                        'incoming',
                        localize(UI_STRINGS.letterFilters.incoming, language),
                      ],
                      [
                        'outgoing',
                        localize(UI_STRINGS.letterFilters.outgoing, language),
                      ],
                    ] as Array<[LetterFilter, string]>
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setLetterFilter(key)}
                      className={`px-3 py-1 font-archival text-xs cursor-pointer transition-colors ${
                        letterFilter === key
                          ? 'bg-[#20272B] text-[#D5D0C2]'
                          : 'text-[#34332E] hover:bg-[#A69A7C]/30'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {gameState.pendingLetters.length > 0 && (
                  <p className="font-archival text-xs text-[#777164]">
                    {language === 'de'
                      ? 'Post unterwegs (Antwort über Potsdam)'
                      : 'Post in transit via sorting office'}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                <div className="md:col-span-5 space-y-5">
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
                          <h3 className="font-archival text-[11px] uppercase tracking-wider text-[#777164] border-b border-[#3D484C]/30 pb-1">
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
                                      ? 'border-[#873F3B] bg-[#A69A7C]/35'
                                      : 'border-[#3D484C]/35 bg-[#A69A7C]/10 hover:bg-[#A69A7C]/25'
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2 font-archival text-[11px] text-[#777164]">
                                    <span>
                                      {language === 'de' ? 'Erh.' : 'Rcvd'}{' '}
                                      {formatShortDate(received, language)}
                                    </span>
                                    <span
                                      className={
                                        !letter.read
                                          ? 'text-[#873F3B] font-medium uppercase'
                                          : ''
                                      }
                                    >
                                      {!letter.read
                                        ? language === 'de'
                                          ? 'Ungelesen'
                                          : 'Unread'
                                        : language === 'de'
                                          ? 'Gelesen'
                                          : 'Read'}
                                    </span>
                                  </div>
                                  <p className="font-typewriter font-bold text-sm text-[#34332E] mt-1">
                                    {localize(letter.subject, language, gameState)}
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
                            <h3 className="font-archival text-[11px] uppercase tracking-wider text-[#777164] border-b border-[#3D484C]/30 pb-1">
                              {language === 'de'
                                ? 'Von dir gesendete Briefe'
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
                                        ? 'border-[#873F3B] bg-[#A69A7C]/35'
                                        : 'border-[#3D484C]/35 bg-[#A69A7C]/10 hover:bg-[#A69A7C]/25'
                                    }`}
                                  >
                                    <div className="flex items-center justify-between gap-2 font-archival text-[11px] text-[#777164]">
                                      <span>{formatShortDate(written, language)}</span>
                                      <span>
                                        {language === 'de' ? 'Gesendet' : 'Sent'}
                                      </span>
                                    </div>
                                    <p className="font-typewriter font-bold text-sm text-[#34332E] mt-1">
                                      {localize(letter.subject, language, gameState)}
                                    </p>
                                  </button>
                                );
                              })}
                          </section>
                        )}
                    </>
                  )}
                </div>

                <div className="md:col-span-7">
                  {selectedLetter && (
                    <article className="border border-[#3D484C]/45 bg-[#A69A7C]/15 p-5">
                      <div className="border-b border-[#3D484C]/30 pb-3.5 mb-4 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2 font-archival text-[11px] text-[#777164]">
                          <span>
                            {localize(selectedLetter.postmark, language, gameState)}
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
                        <h3 className="font-display text-lg font-semibold text-[#34332E]">
                          {localize(selectedLetter.subject, language, gameState)}
                        </h3>
                        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 font-archival text-[11px] text-[#5C564E] pt-1">
                          <div>
                            <dt className="inline uppercase tracking-wider text-[#777164] mr-1.5">
                              {language === 'de' ? 'Absender:' : 'From:'}
                            </dt>
                            <dd className="inline">
                              {localize(selectedLetter.sender, language, gameState)}
                            </dd>
                          </div>
                          <div>
                            <dt className="inline uppercase tracking-wider text-[#777164] mr-1.5">
                              {language === 'de' ? 'Empfänger:' : 'To:'}
                            </dt>
                            <dd className="inline">
                              {localize(selectedLetter.recipient, language, gameState)}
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
                      <div className="font-typewriter text-sm leading-relaxed text-[#34332E] whitespace-pre-line">
                        {localize(selectedLetter.body, language, gameState)}
                      </div>
                    </article>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Anna Profile & Memories (Story Mode) */}
          {!prototypeMode && gameState && docSubView === 'anna' && (
            <div className="space-y-5">
              <section className="p-4 border border-[#3D484C]/45 bg-[#A69A7C]/15 space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#3D484C]/30 pb-2.5">
                  <div>
                    <h2 className="font-display text-xl font-semibold text-[#34332E]">
                      {gameState.annaProfile.name}
                    </h2>
                    <p className="font-archival text-xs text-[#777164]">
                      {gameState.annaProfile.age} ·{' '}
                      {localize(gameState.annaProfile.location, language, gameState)}
                    </p>
                  </div>
                  <span className="font-archival text-xs text-[#873F3B]">
                    {getRelationshipDescriptor(gameState.relationshipWithAnna, language)}
                  </span>
                </div>
                <p className="font-typewriter text-sm leading-relaxed text-[#34332E]">
                  {localize(gameState.annaProfile.personality, language, gameState)}
                </p>
                <ul className="space-y-1.5 font-typewriter text-sm text-[#34332E]/90">
                  {gameState.annaProfile.discoveredFacts.map((fact, idx) => (
                    <li key={idx}>— {localize(fact, language, gameState)}</li>
                  ))}
                </ul>
              </section>

              {gameState.unlockedMemories.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-archival text-xs uppercase tracking-wider text-[#777164]">
                    {language === 'de' ? 'Erinnerungen' : 'Shared Memories'}
                  </h3>
                  {gameState.unlockedMemories.map((mem) => (
                    <article
                      key={mem.id}
                      className="p-4 border border-[#3D484C]/40 bg-[#A69A7C]/10 space-y-1.5"
                    >
                      <p className="font-archival text-[11px] uppercase tracking-wider text-[#777164]">
                        {localize(mem.timeframe, language, gameState)}
                      </p>
                      <h4 className="font-display text-base font-semibold text-[#34332E]">
                        {localize(mem.title, language, gameState)}
                      </h4>
                      <p className="font-typewriter text-sm leading-relaxed text-[#34332E]/90">
                        {localize(mem.body, language, gameState)}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Escape Leads (Story Mode) */}
          {!prototypeMode && gameState && docSubView === 'leads' && (
            <div className="space-y-4">
              {discoveredRoutes.length === 0 ? (
                <p className="font-typewriter text-sm text-[#777164]">
                  {language === 'de'
                    ? 'Noch keine konkreten Fluchtwege entdeckt.'
                    : 'No concrete escape leads uncovered yet.'}
                </p>
              ) : (
                discoveredRoutes.map((route) => {
                  const meta = ROUTE_METADATA[route.routeId as EscapeRouteId];
                  const badge = getRouteStatusLabel(route);
                  const names = route.charactersIntroduced
                    .map((id) => {
                      const known = gameState.knownCharacters.find((c) => c.id === id);
                      return known?.name ?? CHARACTER_TEMPLATES[id]?.name ?? id;
                    })
                    .filter(Boolean);
                  return (
                    <article
                      key={route.routeId}
                      className="p-4 border border-[#3D484C]/45 bg-[#A69A7C]/15 space-y-2"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#3D484C]/30 pb-2">
                        <h2 className="font-display text-lg font-semibold text-[#34332E]">
                          {localize(meta.title, language, gameState)}
                        </h2>
                        <span className={`font-archival text-xs ${badge.tone}`}>
                          {badge.text}
                        </span>
                      </div>
                      <p className="font-typewriter text-sm leading-relaxed text-[#34332E]">
                        {localize(meta.summary, language, gameState)}
                      </p>
                      {names.length > 0 && (
                        <p className="font-archival text-xs text-[#777164]">
                          {language === 'de' ? 'Kontakte: ' : 'Contacts: '}
                          {names.join(', ')}
                        </p>
                      )}
                    </article>
                  );
                })
              )}
            </div>
          )}
        </div>
      )}

      {/* CONTACTS */}
      {section === 'contacts' && (
        <div className="space-y-4">
          {prototypeMode
            ? PROTOTYPE_CONTACTS.map((c) => (
                <article
                  key={c.id}
                  className="p-4 border border-[#3D484C]/40 bg-[#A69A7C]/15 space-y-1.5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="font-display text-lg font-semibold text-[#34332E]">
                      {c.name}
                    </h2>
                    <span className="font-archival text-xs text-[#777164]">
                      {localize(c.location, language)}
                    </span>
                  </div>
                  <p className="font-archival text-xs text-[#873F3B]">
                    {localize(c.role, language)}
                  </p>
                  <p className="font-typewriter text-sm leading-relaxed text-[#34332E]/90 pt-1">
                    — {localize(c.note, language)}
                  </p>
                </article>
              ))
            : (gameState?.knownCharacters ?? []).map((char) => (
                <article
                  key={char.id}
                  className="p-4 border border-[#3D484C]/40 bg-[#A69A7C]/15 space-y-1.5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="font-display text-lg font-semibold text-[#34332E]">
                      {char.name}
                    </h2>
                    <span className="font-archival text-xs text-[#777164]">
                      {localize(char.location, language, gameState ?? undefined)}
                    </span>
                  </div>
                  <p className="font-archival text-xs text-[#873F3B]">
                    {localize(char.role, language, gameState ?? undefined)}
                  </p>
                  {char.scheduleHint && (
                    <p className="font-archival text-xs text-[#777164]">
                      {localize(char.scheduleHint, language, gameState ?? undefined)}
                    </p>
                  )}
                  <ul className="space-y-1 font-typewriter text-sm text-[#34332E] pt-1">
                    {char.notes.map((note, idx) => (
                      <li key={idx}>
                        — {localize(note, language, gameState ?? undefined)}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
        </div>
      )}

      {/* JOURNAL */}
      {section === 'journal' && (
        <div className="space-y-5">
          {prototypeMode ? (
            <div className="space-y-4">
              {PROTOTYPE_JOURNAL.map((entry) => (
                <article
                  key={entry.id}
                  className="pb-4 border-b border-[#3D484C]/30 last:border-b-0 space-y-1.5"
                >
                  <p className="font-archival text-xs text-[#777164]">
                    {formatShortDate(entry.date, language)} ·{' '}
                    {getEpistemicLabel(entry.status)}
                  </p>
                  <h2 className="font-display text-lg font-semibold text-[#34332E]">
                    {localize(entry.title, language)}
                  </h2>
                  <p className="font-typewriter text-sm leading-relaxed text-[#34332E]">
                    {localize(entry.body, language)}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            gameState && (
              <>
                <div className="inline-flex flex-wrap border border-[#3D484C]/45">
                  {(
                    [
                      ['all', localize(UI_STRINGS.journalFilters.all, language)],
                      [
                        'confirmed',
                        localize(UI_STRINGS.journalFilters.confirmed, language),
                      ],
                      [
                        'rumor',
                        localize(UI_STRINGS.journalFilters.rumor, language),
                      ],
                      [
                        'personal',
                        localize(UI_STRINGS.journalFilters.personal, language),
                      ],
                    ] as Array<[JournalFilter, string]>
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setJournalFilter(key)}
                      className={`px-3 py-1 font-archival text-xs cursor-pointer transition-colors ${
                        journalFilter === key
                          ? 'bg-[#20272B] text-[#D5D0C2]'
                          : 'text-[#34332E] hover:bg-[#A69A7C]/30'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                {(journalFilter === 'all' || journalFilter === 'rumor') &&
                  dynamicRumors.length > 0 && (
                    <section className="space-y-3 pb-4 border-b border-[#3D484C]/35">
                      <h2 className="font-archival text-xs uppercase tracking-wider text-[#777164]">
                        {language === 'de'
                          ? 'Gerüchte & Hinweise'
                          : 'Tracked Rumors & Leads'}
                      </h2>
                      {dynamicRumors.map((rumor) => (
                        <article
                          key={rumor.id}
                          className="p-3.5 border border-[#3D484C]/40 bg-[#A69A7C]/15 space-y-1"
                        >
                          <p className="font-archival text-[11px] text-[#777164]">
                            {rumor.discoveredDate
                              ? `${formatShortDate(rumor.discoveredDate, language)} · `
                              : ''}
                            {localize(RUMOR_SOURCE_LABELS[rumor.source], language)} ·{' '}
                            <span
                              className={
                                rumor.reliability === 'confirmed'
                                  ? 'text-[#758477]'
                                  : 'text-[#873F3B]'
                              }
                            >
                              {localize(
                                RUMOR_RELIABILITY_LABELS[rumor.reliability],
                                language
                              )}
                            </span>
                          </p>
                          <h3 className="font-display text-base font-semibold text-[#34332E]">
                            {localize(rumor.title, language, gameState)}
                          </h3>
                          <p className="font-typewriter text-sm leading-relaxed text-[#34332E]">
                            {localize(rumor.body, language, gameState)}
                          </p>
                        </article>
                      ))}
                    </section>
                  )}

                <div className="space-y-4">
                  {filteredJournal.map((entry) => (
                    <article
                      key={entry.id}
                      className="pb-4 border-b border-[#3D484C]/30 last:border-b-0 space-y-1"
                    >
                      <p className="font-archival text-xs text-[#777164]">
                        {formatShortDate(entry.date, language)} ·{' '}
                        <span
                          className={
                            entry.epistemicStatus === 'rumor'
                              ? 'text-[#873F3B]'
                              : 'text-[#777164]'
                          }
                        >
                          {getEpistemicLabel(entry.epistemicStatus)}
                        </span>
                      </p>
                      <h3 className="font-display text-lg font-semibold text-[#34332E]">
                        {localize(entry.title, language, gameState)}
                      </h3>
                      <p className="font-typewriter text-sm leading-relaxed text-[#34332E]">
                        {localize(entry.body, language, gameState)}
                      </p>
                    </article>
                  ))}
                </div>
              </>
            )
          )}
        </div>
      )}

      {/* STORY HISTORY */}
      {section === 'history' && (
        <div className="space-y-5">
          {activeHistory.length === 0 ? (
            <p className="font-typewriter text-sm text-[#777164]">
              {language === 'de'
                ? 'Noch keine abgeschlossenen Einträge im Verlauf.'
                : 'No completed entries recorded yet. Your story decisions will appear here.'}
            </p>
          ) : (
            activeHistory.map((entry) => (
              <article
                key={entry.id}
                className="pb-5 border-b border-[#3D484C]/30 last:border-b-0 space-y-2.5"
              >
                <p className="font-archival text-[11px] uppercase tracking-wider text-[#777164]">
                  {formatShortDate(entry.date, language)} ·{' '}
                  {formatDisplayTime(entry.time, language)} ·{' '}
                  {localize(entry.locationName, language)}
                </p>
                <div className="space-y-2 font-typewriter text-sm leading-relaxed text-[#34332E]/90">
                  {entry.paragraphs.map((p, idx) => (
                    <p key={idx}>
                      {localize(p, language, gameState ?? undefined)}
                    </p>
                  ))}
                </div>
                {entry.chosenText && (
                  <p className="font-archival text-xs text-[#873F3B]">
                    → {localize(entry.chosenText, language, gameState ?? undefined)}
                  </p>
                )}
              </article>
            ))
          )}
        </div>
      )}
    </div>
  );
};

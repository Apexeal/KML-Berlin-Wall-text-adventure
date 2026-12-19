import {
  CORRESPONDENCE_JOURNAL_TEMPLATES,
  CORRESPONDENCE_LETTER_TEMPLATES,
} from './correspondenceLetters';
import {
  InventoryItem,
  JournalEntry,
  KnownCharacter,
  Letter,
  LocalizedText,
  TimePeriod,
} from '../types/game';

export const LOCATIONS: Record<string, LocalizedText> = {
  apartment: {
    en: 'Apartment, Prenzlauer Berg',
    de: 'Wohnung, Prenzlauer Berg',
  },
  courtyard: {
    en: 'Stairwell & Courtyard, Dunckerstraße',
    de: 'Treppenhaus & Hinterhof, Dunckerstraße',
  },
  workshop: {
    en: 'Electrical Maintenance Depot, Treptow',
    de: 'Elektro-Instandhaltungswerk, Treptow',
  },
  street_schoenhauser: {
    en: 'Schönhauser Allee',
    de: 'Schönhauser Allee',
  },
  post_office: {
    en: 'District Post Office, Prenzlauer Berg',
    de: 'Postamt, Prenzlauer Berg',
  },
  pub: {
    en: 'Zur Eckkneipe, Lychener Straße',
    de: 'Zur Eckkneipe, Lychener Straße',
  },
  border_bernauer: {
    en: 'Near Bernauer Straße Sector Line',
    de: 'Nahe der Sektorengrenze Bernauer Straße',
  },
  dieter_flat: {
    en: "Dieter's Room, Friedrichshain",
    de: 'Dieters Zimmer, Friedrichshain',
  },
  sabine_flat: {
    en: "Sabine's Flat, Prenzlauer Allee",
    de: 'Sabines Wohnung, Prenzlauer Allee',
  },
  treptow_park: {
    en: 'Treptow Canal Embankment',
    de: 'Uferweg am Treptower Kanal',
  },
  freight_yard: {
    en: 'Old Pankow Freight Siding',
    de: 'Altes Gütergleis bei Pankow',
  },
  backroom_friedrichshain: {
    en: 'Back Room Off Warschauer Straße',
    de: 'Hinterzimmer an der Warschauer Straße',
  },
  parish_hall: {
    en: 'Parish Courtyard, Köpenick',
    de: 'Gemeindehof in Köpenick',
  },
  east_checkpoint: {
    en: 'Sector Checkpoint, Northern Berlin',
    de: 'Sektorenkontrollpunkt, Nördliches Berlin',
  },
  tunnel_cellar: {
    en: 'Sub-Basement Cellar, Northern Mitte',
    de: 'Kellergewölbe, Nördliches Mitte',
  },
  canal_warehouse: {
    en: 'Old Canal Warehouse Rooftop',
    de: 'Dach des alten Kanalspeichers',
  },
  west_berlin_charlottenburg: {
    en: 'Charlottenburg, West Berlin',
    de: 'Charlottenburg, West-Berlin',
  },
  detention_interrogation: {
    en: 'Border Police Detention Room',
    de: 'Verhörraum der Grenzpolizei',
  },
  bornholmer_crossing: {
    en: 'Bornholmer Straße Crossing, Berlin',
    de: 'Grenzübergang Bornholmer Straße, Berlin',
  },
  local_cafe: {
    en: 'Café am Senefelderplatz, Prenzlauer Berg',
    de: 'Café am Senefelderplatz, Prenzlauer Berg',
  },
  friedrich_flat: {
    en: "Friedrich's Flat, Gleimviertel (Prenzlauer Berg)",
    de: 'Friedrichs Wohnung, Gleimviertel (Prenzlauer Berg)',
  },
  tunnel_walk: {
    en: 'Quiet Side Streets, Prenzlauer Berg',
    de: 'Stille Nebenstraßen, Prenzlauer Berg',
  },
  klaus_garage: {
    en: 'Klaus Richter’s Garage Workshop, Pankow',
    de: 'Kfz-Werkstatt von Klaus Richter, Pankow',
  },
  back_lane_east: {
    en: 'Quiet Side Lane, Prenzlauer Berg',
    de: 'Stille Seitenstraße, Prenzlauer Berg',
  },
};

export const ESCAPE_ROUTES: Record<string, LocalizedText> = {
  sewer_conduit: {
    en: 'Drainage & Utility Conduits',
    de: 'Entwässerungs- und Versorgungsschächte',
  },
  forged_papers: {
    en: 'Transit Documents & Courier Contact',
    de: 'Transitpapiere & Kurierkontakt',
  },
  border_gap: {
    en: 'Border Periphery Observation',
    de: 'Beobachtung der Sektorengrenze',
  },
  over_the_wall: {
    en: 'Über die Mauer — Over the Wall',
    de: 'Über die Mauer',
  },
  smuggled_out: {
    en: 'Im Kofferraum — Smuggled Out',
    de: 'Im Kofferraum',
  },
  the_tunnel: {
    en: 'Der Tunnel — The Tunnel',
    de: 'Der Tunnel',
  },
  high_wire: {
    en: 'Der Drahtseilakt — The High Wire',
    de: 'Der Drahtseilakt',
  },
  patience: {
    en: 'Die Geduld — Patience',
    de: 'Die Geduld',
  },
};

export const ITEM_TEMPLATES: Record<string, Omit<InventoryItem, 'acquiredDate'>> = {
  personalausweis: {
    id: 'personalausweis',
    name: { en: 'GDR Identity Card (Personalausweis)', de: 'Personalausweis der DDR' },
    description: {
      en: 'Blue linen-bound identity booklet stamped in Prenzlauer Berg. Required at every street checkpoint.',
      de: 'Blauer Leinenausweis, ausgestellt in Prenzlauer Berg. Bei jeder Straßenkontrolle vorzuzeigen.',
    },
    category: 'document',
  },
  apartment_key: {
    id: 'apartment_key',
    name: { en: 'Brass Apartment Key', de: 'Messing-Wohnungsschlüssel' },
    description: {
      en: 'Heavy iron-warded key to your third-floor room overlooking the rear courtyard.',
      de: 'Schwerer Schlüssel zu deinem Zimmer im dritten Stock zum Hinterhof.',
    },
    category: 'personal',
  },
  anna_photo: {
    id: 'anna_photo',
    name: { en: 'Photograph of Anna', de: 'Foto von Anna' },
    description: {
      en: 'A small black-and-white print taken by Müggelsee in June 1960. The corners are worn soft.',
      de: 'Ein kleines Schwarz-Weiß-Foto vom Müggelsee im Juni 1960. Die Ecken sind abgenutzt.',
    },
    category: 'personal',
  },
  stationery: {
    id: 'stationery',
    name: { en: 'Air-Mail Paper & Stamps', de: 'Briefpapier & Marken' },
    description: {
      en: 'Thin ruled sheets and East German postage stamps bought at the post office.',
      de: 'Dünnes liniertes Papier und DDR-Briefmarken vom Postamt.',
    },
    category: 'supply',
  },
  tram_map: {
    id: 'tram_map',
    name: { en: '1960 Berlin Transit Map', de: 'Berliner Nahverkehrsplan 1960' },
    description: {
      en: 'An older BVG pocket map showing S-Bahn lines and municipal street layouts across both sectors.',
      de: 'Ein älterer BVG-Taschenplan mit S-Bahn-Linien und Straßennetzen beider Sektoren.',
    },
    category: 'document',
  },
  conduit_sketch: {
    id: 'conduit_sketch',
    name: { en: 'Penciled Conduit Sketch', de: 'Bleistiftskizze eines Versorgungsschachts' },
    description: {
      en: 'Rough notes on old municipal drainage lines running beneath Mitte toward the canal, folded inside a tobacco tin.',
      de: 'Grobe Notizen über alte städtische Abwasserkanäle unter Mitte Richtung Kanal, gefaltet in einer Tabakdose.',
    },
    category: 'note',
  },
  courier_address: {
    id: 'courier_address',
    name: { en: 'Torn Matchbook Address', de: 'Abgerissene Streichholzschachtel-Notiz' },
    description: {
      en: 'A bookbinder’s address near Alexanderplatz written in pencil. Klara insisted you memorize it and burn the paper.',
      de: 'Die Adresse eines Buchbinders nahe dem Alexanderplatz. Klara bestand darauf, sie auswendig zu lernen.',
    },
    category: 'note',
  },
  kaffee_pack: {
    id: 'kaffee_pack',
    name: { en: 'Quarter-Pound Roast Coffee', de: 'Viertelpfund Röstkaffee' },
    description: {
      en: 'Scarce real coffee rather than malt substitute. Useful to keep at home or trade for goodwill.',
      de: 'Seltener Bohnenkaffee statt Malzkaffee. Gut für zu Hause oder als kleines Geschenk.',
    },
    category: 'supply',
  },
  pocket_lamp: {
    id: 'pocket_lamp',
    name: { en: 'Repaired Dynamo Pocket Lamp', de: 'Reparierte Taschenlampe' },
    description: {
      en: 'A small tin flashlight you rewound and soldered at home from spare workshop contacts.',
      de: 'Eine kleine Blech-Taschenlampe, die du zu Hause mit Ersatzkontakten instand gesetzt hast.',
    },
    category: 'supply',
  },
  groceries_parcel: {
    id: 'groceries_parcel',
    name: { en: 'Rye Loaf & Liverwurst', de: 'Roggenbrot & Leberwurst' },
    description: {
      en: 'Wrapped in brown butcher paper from the corner Konsum. Keeps you fed through the week.',
      de: 'In braunes Packpapier gewickelt vom Konsum an der Ecke. Reicht für die nächsten Tage.',
    },
    category: 'supply',
  },
};

export const ANNA_PROFILE_TEMPLATE = {
  name: 'Anna Müller',
  age: 19,
  location: {
    en: 'Charlottenburg, West Berlin',
    de: 'Charlottenburg, West-Berlin',
  },
  relationshipDuration: {
    en: 'Two years (since September 1959)',
    de: 'Zwei Jahre (seit September 1959)',
  },
  personality: {
    en: 'Warm, observant, quietly determined, dryly humorous, and fiercely protective of the people she loves.',
    de: 'Warmherzig, aufmerksam, still entschlossen, trocken humorvoll und besorgt um das Wohl der Menschen, die ihr nahestehen.',
  },
  discoveredFacts: [
    {
      en: 'Traveled to West Berlin on August 10, 1961 to help her friend Ursula paint a flat and became stranded when the border closed.',
      de: 'Fuhr am 10. August 1961 nach West-Berlin, um ihrer Freundin Ursula beim Streichen zu helfen, und wurde am 13. August abgeschnitten.',
    },
  ],
};

export const CHARACTER_TEMPLATES: Record<
  string,
  Omit<KnownCharacter, 'metDate'>
> = {
  anna: {
    id: 'anna',
    name: 'Anna Müller',
    role: {
      en: 'Girlfriend (age 19) — Stranded in West Berlin',
      de: 'Freundin (19 Jahre) — In West-Berlin abgeschnitten',
    },
    location: {
      en: 'Charlottenburg, West Berlin (staying with friends)',
      de: 'Charlottenburg, West-Berlin (bei Freunden)',
    },
    motivation: {
      en: 'Reunite safely without losing you to reckless border guards.',
      de: 'Sicher wieder zusammenfinden, ohne dich an der Grenze zu verlieren.',
    },
    personality: {
      en: 'Warm, observant, dryly humorous, steady under hardship.',
      de: 'Warmherzig, aufmerksam, trocken humorvoll und tapfer.',
    },
    scheduleHint: {
      en: 'Reached through slow cross-sector post and Potsdam relays.',
      de: 'Erreichbar über langsame Postwege und Potsdamer Boten.',
    },
    connections: ['sabine', 'hannelore'],
    knownOpportunities: ['high_wire'],
    notes: [
      {
        en: 'Together for two years. Left for West Berlin on August 10 to help her friend Ursula move; trapped when the border closed on August 13.',
        de: 'Seit zwei Jahren zusammen. Fuhr am 10. August nach West-Berlin, um ihrer Freundin Ursula beim Umzug zu helfen; seit dem 13. August abgeschnitten.',
      },
    ],
    trust: 90,
    sharedInfo: [],
    flags: {},
  },
  lindner: {
    id: 'lindner',
    name: 'Frau Gerda Lindner',
    role: {
      en: 'Downstairs Neighbor (2nd Floor)',
      de: 'Nachbarin (2. Stock)',
    },
    location: {
      en: 'Dunckerstraße Tenement, Prenzlauer Berg',
      de: 'Mietshaus Dunckerstraße, Prenzlauer Berg',
    },
    motivation: {
      en: 'Protect quiet, decent neighbors from Herr Böttcher’s reporting.',
      de: 'Anständige Nachbarn still vor Herr Böttchers Berichten schützen.',
    },
    personality: {
      en: 'Sharp-eyed, cautious, deeply loyal once shown ordinary kindness.',
      de: 'Hellhörig, vorsichtig, aber tief dankbar für echte Hilfsbereitschaft.',
    },
    scheduleHint: {
      en: 'Usually home afternoons and evenings on the second floor.',
      de: 'Nachmittags und abends meist im zweiten Stock anzutreffen.',
    },
    connections: ['martin', 'boettcher'],
    knownOpportunities: ['smuggled_out'],
    notes: [
      {
        en: 'Lives directly below you. Sharp ears for stairwell footsteps, yet quietly sympathetic since her own nephew stayed in Spandau.',
        de: 'Wohnt direkt unter dir. Hört jeden Schritt im Treppenhaus, ist aber im Stillen mitfühlend, da ihr eigener Neffe in Spandau blieb.',
      },
    ],
    trust: 35,
    sharedInfo: [],
    flags: {},
  },
  boettcher: {
    id: 'boettcher',
    name: 'Herr Werner Böttcher',
    role: {
      en: 'Building Warden (Hausbuchführer)',
      de: 'Hausbuchführer',
    },
    location: {
      en: 'Ground Floor Front Flat, Dunckerstraße',
      de: 'Erdgeschoss Vorderhaus, Dunckerstraße',
    },
    motivation: {
      en: 'Maintain strict order and prove his vigilance to local party officials.',
      de: 'Ordnung im Haus erzwingen und sich vor dem Wohnbezirk beweisen.',
    },
    personality: {
      en: 'Officious, suspicious of irregular shifts and late arrivals.',
      de: 'Diensteifrig, misstrauisch bei Fehlschichten und späten Heimkehrern.',
    },
    scheduleHint: {
      en: 'Watches the stairwell mornings and late evenings.',
      de: 'Beobachtet morgens und spät abends den Hausflur.',
    },
    connections: ['lindner'],
    knownOpportunities: [],
    notes: [
      {
        en: 'Keeps the residency register and attends local block meetings. Notices irregular hours and missing shifts.',
        de: 'Führt das Hausbuch und besucht Versammlungen der Wohnbezirksgruppe. Bemerkt unregelmäßige Zeiten und Fehlschichten.',
      },
    ],
    trust: -25,
    sharedInfo: [],
    flags: {},
  },
  dieter: {
    id: 'dieter',
    name: 'Dieter König',
    role: {
      en: 'Coworker & Electrical Technician (age 23)',
      de: 'Kollege & Elektromonteur (23 Jahre)',
    },
    location: {
      en: 'Treptow Depot / Friedrichshain',
      de: 'Werk Treptow / Friedrichshain',
    },
    motivation: {
      en: 'Help close friends quietly without exposing himself to arrest.',
      de: 'Vertrauten still helfen, ohne sich selbst leichtsinnig zu verraten.',
    },
    personality: {
      en: 'Cynical toward slogans, guarded when attention rises, practical.',
      de: 'Spöttisch gegenüber Parolen, vorsichtig bei Ärger, pragmatisch.',
    },
    scheduleHint: {
      en: 'At Treptow Depot on shifts; home in Friedrichshain afternoons/evenings.',
      de: 'In der Schicht im Werk Treptow; sonst in Friedrichshain.',
    },
    connections: ['klara', 'hannes', 'krause'],
    knownOpportunities: ['over_the_wall', 'the_tunnel'],
    notes: [
      {
        en: 'Worked the same bench for over a year. Cynical about party slogans and quietly listens to everyone at the pub.',
        de: 'Arbeitet seit über einem Jahr an derselben Werkbank. Spottet leise über Parolen und hört in der Kneipe genau hin.',
      },
    ],
    trust: 55,
    sharedInfo: [],
    flags: {},
  },
  sabine: {
    id: 'sabine',
    name: 'Sabine Richter',
    role: {
      en: "Anna's Childhood Friend · Seamstress (age 19)",
      de: 'Annas Jugendfreundin · Näherin (19 Jahre)',
    },
    location: {
      en: 'Prenzlauer Allee, East Berlin',
      de: 'Prenzlauer Allee, Ost-Berlin',
    },
    motivation: {
      en: 'Look after Anna’s mother in Köpenick and keep Anna’s spirits intact.',
      de: 'Sich um Annas Mutter in Köpenick kümmern und Anna Mut machen.',
    },
    personality: {
      en: 'Loyal, gentle, perceptive about neighborhood danger.',
      de: 'Treu, einfühlsam und aufmerksam für Gefahren im Viertel.',
    },
    scheduleHint: {
      en: 'Sews at home afternoons and early evenings; visits Köpenick Sundays.',
      de: 'Näht nachmittags und früh abends zu Hause; sonntags in Köpenick.',
    },
    connections: ['anna', 'hannelore'],
    knownOpportunities: ['high_wire'],
    notes: [
      {
        en: 'Grew up alongside Anna in Köpenick before moving to Prenzlauer Berg. Knows how Anna handles pressure and still sees Anna’s aunt occasionally.',
        de: 'Wuchs mit Anna in Köpenick auf und zog später nach Prenzlauer Berg. Kennt Anna besser als fast jeder andere.',
      },
    ],
    trust: 60,
    sharedInfo: [],
    flags: {},
  },
  krause: {
    id: 'krause',
    name: 'Meister Heinz Krause',
    role: {
      en: 'Workshop Foreman',
      de: 'Werkmeister',
    },
    location: {
      en: 'Electrical Maintenance Depot, Treptow',
      de: 'Elektro-Instandhaltungswerk, Treptow',
    },
    motivation: {
      en: 'Hit shop quotas and keep political inspectors out of Hall 3.',
      de: 'Den Plan erfüllen und Betriebskontrollen aus Halle 3 heraushalten.',
    },
    personality: {
      en: 'Blunt, fair to reliable mechanics, unsympathetic to repeated truancy.',
      de: 'Direkt, fair zu verlässlichen Monteuren, streng bei Fehlschichten.',
    },
    scheduleHint: {
      en: 'In Hall 3 every workday morning through five-thirty.',
      de: 'Werktags von früh bis halb sechs in Halle 3.',
    },
    connections: ['dieter'],
    knownOpportunities: [],
    notes: [
      {
        en: 'Strict about attendance rosters since the August 13 mobilization, though he dislikes filing political reports unless forced.',
        de: 'Seit dem 13. August streng bei den Anwesenheitslisten, schreibt aber ungern Meldungen, solange man seine Arbeit tut.',
      },
    ],
    trust: 10,
    sharedInfo: [],
    flags: {},
  },
  klara: {
    id: 'klara',
    name: 'Klara Hoffmann',
    role: {
      en: 'Architecture Student (Humboldt University)',
      de: 'Architekturstudentin (Humboldt-Universität)',
    },
    location: {
      en: 'Prenzlauer Berg / Mitte',
      de: 'Prenzlauer Berg / Mitte',
    },
    motivation: {
      en: 'Help trusted friends find viable ways across the divided city.',
      de: 'Vertrauten Freunden Wege durch die geteilte Stadt eröffnen.',
    },
    personality: {
      en: 'Measured, unsentimental, quick to cut off anyone attracting scrutiny.',
      de: 'Bedacht, nüchtern und sofort zurückhaltend bei Gefahr.',
    },
    scheduleHint: {
      en: 'Evenings at quiet Friedrichshain rooms or Zur Eckkneipe when invited.',
      de: 'Abends in stillen Friedrichshainer Zimmern oder nach Verabredung.',
    },
    connections: ['dieter', 'heinrich'],
    knownOpportunities: ['the_tunnel'],
    notes: [
      {
        en: 'Friend of Dieter. Keeps her voice low in public and knows people studying how the city’s old lines still connect underneath.',
        de: 'Eine Bekannte von Dieter. Spricht in der Öffentlichkeit leise und kennt Leute, die sich mit alten Stadtplänen und Unterführungen auskennen.',
      },
    ],
    trust: 30,
    sharedInfo: [],
    flags: {},
  },
  otto: {
    id: 'otto',
    name: 'Otto Wendt',
    role: {
      en: 'Retired Tram Conductor · Pub Regular (age 64)',
      de: 'Pensionierter Straßenbahnfahrer · Stammgast (64 Jahre)',
    },
    location: {
      en: 'Zur Eckkneipe, Lychener Straße',
      de: 'Zur Eckkneipe, Lychener Straße',
    },
    motivation: {
      en: 'Keep old Berlin camaraderie alive over beer and Skat.',
      de: 'Alte Berliner Kameradschaft bei Bier und Skat bewahren.',
    },
    personality: {
      en: 'Cheerful, nostalgic, shrewd observer of streets and people.',
      de: 'Gesellig, nostalgisch, scharfer Beobachter von Straßen und Leuten.',
    },
    scheduleHint: {
      en: 'Most evenings at the window table in Zur Eckkneipe.',
      de: 'An den meisten Abenden am Fenstertisch in der Eckkneipe.',
    },
    connections: ['hannes'],
    knownOpportunities: [],
    notes: [
      {
        en: 'Drove Berlin trams for thirty-eight years before retiring in 1959. Loves Skat, complains about watery pilsner, and remembers every old street crossing in Mitte and Prenzlauer Berg.',
        de: 'Fuhr achtunddreißig Jahre lang Berliner Straßenbahn bis zur Rente 1959. Spielt leidenschaftlich Skat und kennt jede alte Kreuzung in Mitte und Prenzlauer Berg.',
      },
    ],
    trust: 35,
    sharedInfo: [],
    flags: {},
  },
  hannes: {
    id: 'hannes',
    name: 'Hannes Kroll',
    role: {
      en: 'Freight Yard Shunter (age 29)',
      de: 'Güterbahnhof-Rangierer (29 Jahre)',
    },
    location: {
      en: 'Pankow Rail Sidings / Treptow Yard',
      de: 'Gütergleise Pankow / Treptow',
    },
    motivation: {
      en: 'Refuses to accept barbed wire cutting across his old rail lines.',
      de: 'Will nicht hinnehmen, dass Stacheldraht seine alten Gleise zerschneidet.',
    },
    personality: {
      en: 'Blunt, fearless to the point of recklessness, deeply distrustful of talkers.',
      de: 'Direkt, fast tollkühn, misstraut Schwätzern zutiefst.',
    },
    scheduleHint: {
      en: 'Works rail sidings; occasionally meets Dieter or Otto after shift.',
      de: 'Arbeitet an den Gütergleisen; nach Schichtende manchmal bei Dieter.',
    },
    connections: ['dieter', 'otto'],
    knownOpportunities: ['over_the_wall'],
    notes: [
      {
        en: 'Introduced through Dieter. Works freight spurs near the northern boundary and watches where masonry crews have not yet finished.',
        de: 'Über Dieter kennengelernt. Arbeitet an nördlichen Gütergleisen und kennt unfertige Mauerabschnitte.',
      },
    ],
    trust: 25,
    sharedInfo: [],
    flags: {},
  },
  martin: {
    id: 'martin',
    name: 'Martin Brandt',
    role: {
      en: 'Licensed Medical Supply Driver (age 38)',
      de: 'Kurierfahrer für Arzneibedarf (38 Jahre)',
    },
    location: {
      en: 'Prenzlauer Berg / Sector Checkpoints',
      de: 'Prenzlauer Berg / Sektorenübergänge',
    },
    motivation: {
      en: 'Help selectively—only people vouchsafed by lifelong acquaintances, never risking his family lightly.',
      de: 'Hilft nur äußerst wenigen Menschen mit sicherem Leumund, da seine Familie auf dem Spiel steht.',
    },
    personality: {
      en: 'Reserved, methodical, intolerant of panic or indiscretion.',
      de: 'Zurückhaltend, methodisch, duldet keine Unvorsichtigkeit.',
    },
    scheduleHint: {
      en: 'Rarely stops by Frau Lindner’s flat or quiet side streets late afternoon.',
      de: 'Kommt selten spätnachmittags über Frau Lindners Bekanntenkreis vorbei.',
    },
    connections: ['lindner'],
    knownOpportunities: ['smuggled_out'],
    notes: [
      {
        en: 'Friend of Frau Lindner’s nephew. Carries special cross-sector hospital permits; every trip risks confiscation and prison.',
        de: 'Ein Bekannter von Frau Lindners Neffen. Fährt mit Sondergenehmigung für Krankenhäuser über die Grenze.',
      },
    ],
    trust: 20,
    sharedInfo: [],
    flags: {},
  },
  heinrich: {
    id: 'heinrich',
    name: 'Heinrich Voss',
    role: {
      en: 'Structural Engineering Graduate (age 26)',
      de: 'Bauingenieur-Absolvent (26 Jahre)',
    },
    location: {
      en: 'Northern Mitte / Friedrichshain',
      de: 'Nördliches Mitte / Friedrichshain',
    },
    motivation: {
      en: 'Help trusted families and quiet acquaintances cross together without leaving anyone behind.',
      de: 'Vertrauten Familien und Bekannten gemeinsam über die Grenze helfen, ohne jemanden zurückzulassen.',
    },
    personality: {
      en: 'Exhausted, serious, strictly cautious around strangers.',
      de: 'Erschöpft, ernst, gegenüber Fremden äußerst vorsichtig.',
    },
    scheduleHint: {
      en: 'Appears within vetted circles once introductions are trusted.',
      de: 'Erscheint nur im kleinen vertrauten Kreis.',
    },
    connections: ['klara', 'friedrich'],
    knownOpportunities: [],
    notes: [
      {
        en: 'Engineering graduate connected with quiet northern East Berlin circles.',
        de: 'Bauingenieur-Absolvent aus einem stillen Bekanntenkreis im nördlichen Ost-Berlin.',
      },
    ],
    trust: 25,
    sharedInfo: [],
    flags: {},
  },
  hannelore: {
    id: 'hannelore',
    name: 'Tante Hannelore Weber',
    role: {
      en: 'Anna’s Aunt · Parish Volunteer (age 54)',
      de: 'Annas Tante · Gemeindehelferin (54 Jahre)',
    },
    location: {
      en: 'Köpenick / Potsdam Relay',
      de: 'Köpenick / Umweg über Potsdam',
    },
    motivation: {
      en: 'Keep Anna and {{playerName}} connected safely through trusted parish hands.',
      de: 'Anna und {{playerName}} durch verlässliche Gemeindehände in Kontakt halten.',
    },
    personality: {
      en: 'Calm, quietly resourceful, fiercely protective of her niece.',
      de: 'Ruhig, erfinderisch und voll stiller Fürsorge für ihre Nichte.',
    },
    scheduleHint: {
      en: 'Visits Köpenick parish hall and Sabine’s circle on select evenings.',
      de: 'Kommt an einzelnen Abenden in den Gemeindehof in Köpenick.',
    },
    connections: ['anna', 'sabine'],
    knownOpportunities: ['high_wire'],
    notes: [
      {
        en: 'Anna’s aunt. Quietly carried letters via Potsdam before the outer ring closed and still knows parish families across Brandenburg.',
        de: 'Annas Tante. Leitete Briefe über Potsdam weiter und kennt zuverlässige Familien im Umland.',
      },
    ],
    trust: 45,
    sharedInfo: [],
    flags: {},
  },
  friedrich: {
    id: 'friedrich',
    name: 'Friedrich Weber',
    role: {
      en: 'East Berlin Heating & Pipe Fitter (age 33)',
      de: 'Ost-Berliner Heizungs- und Rohrleger (33 Jahre)',
    },
    location: {
      en: 'Gleimviertel, Prenzlauer Berg / Zur Eckkneipe',
      de: 'Gleimviertel, Prenzlauer Berg / Zur Eckkneipe',
    },
    motivation: {
      en: 'Protect his wife Johanna and their two young children—and find a safe way to reunite with his brother in West Berlin.',
      de: 'Seine Frau Johanna und ihre beiden kleinen Kinder schützen – und einen sicheren Weg zu seinem Bruder nach West-Berlin finden.',
    },
    personality: {
      en: 'Initially reserved and cautious about personal matters, yet warm, attentive, and deeply loyal once true trust is earned.',
      de: 'Anfangs zurückhaltend und vorsichtig bei persönlichen Fragen, doch herzlich, aufmerksam und verlässlich, sobald echtes Vertrauen wächst.',
    },
    scheduleHint: {
      en: 'Works daytime shifts; usually home with his family in the evenings, occasionally stops by Zur Eckkneipe or takes quiet walks.',
      de: 'Arbeitet tagsüber auf Montage; abends meist bei Frau und Kindern, besucht aber gelegentlich die Eckkneipe oder geht still spazieren.',
    },
    connections: ['michael'],
    knownOpportunities: ['the_tunnel'],
    notes: [
      {
        en: 'Fictional character: An ordinary East Berlin tradesman with a wife, Johanna, and two young children. Keeps close guard on private talk until trust grows over shared time.',
        de: 'Fiktive Figur: Ein gewöhnlicher Ost-Berliner Handwerker mit seiner Frau Johanna und zwei kleinen Kindern. Spricht erst nach längerem Vertrauen offen über Privates.',
      },
    ],
    trust: 22,
    sharedInfo: [],
    flags: {},
  },
  michael: {
    id: 'michael',
    name: 'Michael Weber',
    role: {
      en: 'Friedrich’s Brother · West Berlin Coordinator (age 30)',
      de: 'Friedrichs Bruder · West-Berliner Koordinator (30 Jahre)',
    },
    location: {
      en: 'Wedding, West Berlin',
      de: 'Wedding, West-Berlin',
    },
    motivation: {
      en: 'Bring his brother Friedrich, Johanna, and the children safely out of East Berlin together with a small trusted group.',
      de: 'Seinen Bruder Friedrich, dessen Familie und eine kleine vertraute Gruppe sicher aus Ost-Berlin herüberholen.',
    },
    personality: {
      en: 'Practical, determined, sparing with words across indirect messages.',
      de: 'Praktisch veranlagt, entschlossen und sparsam mit Worten in verdeckten Nachrichten.',
    },
    scheduleHint: {
      en: 'Lives in West Berlin; heard from only through irregular updates passed quietly to Friedrich.',
      de: 'Lebt in West-Berlin; Nachrichten erreichen Friedrich nur unregelmäßig auf Umwegen.',
    },
    connections: ['friedrich'],
    knownOpportunities: ['the_tunnel'],
    notes: [
      {
        en: 'Fictional character: Friedrich Weber’s younger brother in West Berlin, helping organize an underground passage for family and trusted companions.',
        de: 'Fiktive Figur: Friedrich Webers jüngerer Bruder in West-Berlin, der einen unterirdischen Weg für Familie und Vertraute mitorganisiert.',
      },
    ],
    trust: 40,
    sharedInfo: [],
    flags: {},
  },
  klaus: {
    id: 'klaus',
    name: 'Klaus Richter',
    role: {
      en: 'Coworker & Electrical Fitter (age 24)',
      de: 'Kollege & Elektromonteur (24 Jahre)',
    },
    location: {
      en: 'Treptow Depot / Café am Senefelderplatz',
      de: 'Werk Treptow / Café am Senefelderplatz',
    },
    motivation: {
      en: 'Longs for an unguarded life without walls, yet carries deep fear of leaving family behind.',
      de: 'Sehnt sich nach einem Leben ohne Mauer, fürchtet aber die Trennung von seiner Familie.',
    },
    personality: {
      en: 'Born and raised in East Berlin. Friendly, curious, outspoken about football and local news, honest rather than calculating.',
      de: 'In Ost-Berlin geboren und aufgewachsen. Freundlich, neugierig, begeisterter Fußballfreund und offen im Gespräch, ohne Falsch.',
    },
    scheduleHint: {
      en: 'Works in Hall 3 at Treptow Depot; stops by Café am Senefelderplatz after afternoon shifts.',
      de: 'Arbeitet in Halle 3 im Werk Treptow; kehrt nach der Schicht manchmal im Café am Senefelderplatz ein.',
    },
    connections: ['dieter', 'krause'],
    knownOpportunities: ['over_the_wall'],
    notes: [
      {
        en: 'Twenty-four years old, born and raised in East Berlin (no relation to Anna’s friend Sabine). Follows Oberliga football closely and talks easily over lunch.',
        de: 'Vierundzwanzig Jahre alt, in Ost-Berlin aufgewachsen (nicht verwandt mit Annas Freundin Sabine). Verfolgt die Fußball-Oberliga genau und plaudert gern in der Pause.',
      },
    ],
    trust: 42,
    sharedInfo: [],
    flags: {},
  },
  klaus_mechanic: {
    id: 'klaus_mechanic',
    name: 'Klaus Richter',
    role: {
      en: 'Automobile Mechanic (Pankow Garage)',
      de: 'Kfz-Mechaniker (Werkstatt Pankow)',
    },
    location: {
      en: 'Pankow Repair Workshop / Zur Eckkneipe',
      de: 'Kfz-Werkstatt Pankow / Zur Eckkneipe',
    },
    motivation: {
      en: 'Takes quiet pride in honest mechanical work and values real friendship, though he draws a careful line around risky border matters.',
      de: 'Stolzer, ehrlicher Handwerker, der echte Freundschaft schätzt, bei heiklen Grenzfragen aber klare Distanz wahrt.',
    },
    personality: {
      en: 'Friendly, approachable, dryly humorous, and lively when talking engines or neighborhood news—yet noticeably solemn whenever the Berlin Wall or escape comes up.',
      de: 'Freundlich, umgänglich, trocken-humorvoll und begeistert bei Motorengesprächen – wird jedoch spürbar ernst, sobald Mauer oder Flucht zur Sprache kommen.',
    },
    scheduleHint: {
      en: 'Works weekday shifts at his Pankow garage; often stops by Zur Eckkneipe on even evenings or keeps quiet workshop hours.',
      de: 'Arbeitet werktags in seiner Pankower Werkstatt; oft an geraden Abenden in der Eckkneipe oder am Wochenende erreichbar.',
    },
    connections: ['thomas'],
    knownOpportunities: ['smuggled_out'],
    notes: [
      {
        en: 'Fictional character: An East Berlin garage mechanic you first met at Zur Eckkneipe. Enjoys engines and dry jokes; knows Thomas Berger strictly through professional garage work.',
        de: 'Fiktive Figur: Ein Ost-Berliner Kfz-Mechaniker aus der Eckkneipe. Spricht gern über Motoren; kennt Thomas Berger nur beruflich über die Werkstatt.',
      },
    ],
    trust: 45,
    sharedInfo: [],
    flags: {},
  },
  thomas: {
    id: 'thomas',
    name: 'Thomas Berger',
    role: {
      en: 'Private Crossing Intermediary',
      de: 'Vermittler für Grenzübergänge',
    },
    location: {
      en: 'Unfixed — Contacted Privately Through Intermediaries',
      de: 'Wechselnd – nur vertraulich erreichbar',
    },
    motivation: {
      en: 'Treats border crossings strictly as a paid transaction funded by an unnamed contact in West Berlin.',
      de: 'Betrachtet Grenzübergänge rein geschäftlich und gegen Bezahlung durch einen ungenannten Kontakt im Westen.',
    },
    personality: {
      en: 'Cold, reserved, direct, and emotionally distant. Keeps every exchange brief, transactional, and free of false reassurance.',
      de: 'Kalt, verschlossen, direkt und gefühllos sachlich. Hält jedes Gespräch knapp, geschäftsmäßig und ohne falsche Wärme.',
    },
    scheduleHint: {
      en: 'Never sought out directly; makes irregular contact in person, through Klaus, or via unnamed couriers.',
      de: 'Nicht direkt aufzusuchen; meldet sich unregelmäßig persönlich, über Klaus oder über namenlose Boten.',
    },
    connections: ['klaus_mechanic'],
    knownOpportunities: ['smuggled_out'],
    notes: [
      {
        en: 'Fictional character: Professional intermediary introduced privately by mechanic Klaus Richter. Cold, exact, and unwilling to promise certainty.',
        de: 'Fiktive Figur: Durch den Mechaniker Klaus Richter vorgestellter Vermittler. Kühl, wortkarg und ohne jedes falsche Versprechen.',
      },
    ],
    trust: 25,
    sharedInfo: [],
    flags: {},
  },
};

export const LETTER_TEMPLATES: Record<string, Letter> = {
  anna_aug16: {
    id: 'anna_aug16',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-08-16',
    postmark: {
      en: 'Potsdam Relay (via Aunt Hannelore)',
      de: 'Umweg über Potsdam (Tante Hannelore)',
    },
    subject: {
      en: 'Please do not do anything reckless yet',
      de: 'Bitte tu noch nichts Unüberlegtes',
    },
    body: {
      en: `My dearest {{playerName}},\n\nUrsula’s neighbor drove out to Potsdam on Sunday before they sealed the outer ring, and she slipped this into the post for me. I still cannot believe Sunday morning happened. When I walked down to Zoo Station and heard the trains had stopped at Friedrichstraße, my knees gave way.\n\nEveryone here says it cannot last—that the Western powers will force the crossings back open within weeks. I pray they are right. Until then, Ursula’s family says I may stay in the back room.\n\nPromise me you will keep going to the depot and keep your head down. Do not go near the wire at Bernauer Straße. Every evening at eight I look east from the balcony and wait for the day we walk along the Spree again.\n\nYours always,\nAnna`,
      de: `Mein liebster {{playerName}},\n\nUrsulas Nachbarin ist am Sonntag noch schnell nach Potsdam gefahren, bevor der äußere Ring dichtgemacht wurde, und hat diesen Brief für mich eingeworfen. Ich kann noch immer nicht begreifen, was an diesem Sonntagmorgen geschehen ist. Als ich am Bahnhof Zoo stand und hörte, dass die Züge in der Friedrichstraße enden, wurden mir die Knie weich.\n\nAlle hier sagen, das könne nicht von Dauer sein – dass die Westmächte die Übergänge bald wieder öffnen. Ich bete, dass sie recht behalten. Bis dahin darf ich in Ursulas Hinterzimmer bleiben.\n\nVersprich mir, dass du weiter ins Werk gehst und unauffällig bleibst. Geh nicht in die Nähe des Stacheldrahts an der Bernauer Straße. Jeden Abend um acht schaue ich vom Balkon nach Osten.\n\nImmer deine\nAnna`,
    },
    direction: 'incoming',
    read: false,
  },
  anna_aug08: {
    id: 'anna_aug08',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-08-08',
    postmark: {
      en: 'Berlin-Charlottenburg (Postcard)',
      de: 'Berlin-Charlottenburg (Postkarte)',
    },
    subject: {
      en: 'Back on Tuesday evening',
      de: 'Dienstagabend wieder zurück',
    },
    body: {
      en: `Only a quick note—we finished painting Ursula’s kitchen today. I’ll take the S-Bahn back on Tuesday evening, or Wednesday at the latest if her brother needs help carrying the wardrobe. Save me half of that plum cake!\n\nAnna`,
      de: `Nur ein kurzer Gruß – wir haben heute Ursulas Küche gestrichen. Ich nehme am Dienstagabend die S-Bahn zurück, spätestens am Mittwoch, falls ihr Bruder noch Hilfe beim Schrank braucht. Heb mir ein Stück Pflaumenkuchen auf!\n\nAnna`,
    },
    direction: 'incoming',
    read: true,
  },
  player_draft_careful: {
    id: 'player_draft_careful',
    sender: { en: '{{playerName}}', de: '{{playerName}}' },
    recipient: { en: 'Anna Müller (via Charlottenburg)', de: 'Anna Müller (nach Charlottenburg)' },
    date: '1961-08-27',
    postmark: {
      en: 'Mailed from Prenzlauer Berg',
      de: 'Aufgegeben in Prenzlauer Berg',
    },
    subject: {
      en: 'Late summer in Prenzlauer Berg',
      de: 'Spätsommer in Prenzlauer Berg',
    },
    body: {
      en: `Dear Anna,\n\nThe weather has turned cooler in the mornings, and the chestnut trees in the courtyard are already dropping early leaves. Work keeps me busy on the repair bench, though the evenings are quiet without your books stacked by the window. Frau Lindner sends her regards and asks whether your friend’s kitchen turned out well.\n\nKeep warm and keep well. I think of our walks by the lake every day.\n\n{{playerName}}`,
      de: `Liebe Anna,\n\nmorgens ist es nun schon kühler geworden, und die Kastanien im Hinterhof verlieren erste Blätter. Im Werk gibt es genug Arbeit an der Werkbank, nur abends ist es still ohne deine Bücher am Fensterbrett. Frau Lindner lässt grüßen und fragt, ob die Küche deiner Freundin gut geworden ist.\n\nPass gut auf dich auf. Ich denke jeden Tag an unsere Spaziergänge am See.\n\n{{playerName}}`,
    },
    direction: 'outgoing',
    read: true,
  },
  player_draft_direct: {
    id: 'player_draft_direct',
    sender: { en: '{{playerName}}', de: '{{playerName}}' },
    recipient: { en: 'Anna Müller (via Charlottenburg)', de: 'Anna Müller (nach Charlottenburg)' },
    date: '1961-08-27',
    postmark: {
      en: 'Mailed from Prenzlauer Berg (inspection risk)',
      de: 'Aufgegeben in Prenzlauer Berg (Prüfrisiko)',
    },
    subject: {
      en: 'Do not give up',
      de: 'Gib nicht auf',
    },
    body: {
      en: `Anna,\n\nNothing here is normal anymore. They are bricking up windows along Bernauer Straße and checking papers at every S-Bahn staircase. I cannot bear the thought of months passing like this. Wait for word from me—I am looking for a way through.\n\nYours,\n{{playerName}}`,
      de: `Anna,\n\nhier ist nichts mehr wie früher. An der Bernauer Straße mauern sie Fenster zu und kontrollieren an jeder S-Bahn-Treppe die Ausweise. Ich ertrage den Gedanken nicht, dass Monate so vergehen. Warte auf Nachricht von mir – ich suche nach einem Weg.\n\nDein\n{{playerName}}`,
    },
    direction: 'outgoing',
    read: true,
  },
  player_letter_memories: {
    id: 'player_letter_memories',
    sender: { en: '{{playerName}}', de: '{{playerName}}' },
    recipient: { en: 'Anna Müller (via Charlottenburg)', de: 'Anna Müller (nach Charlottenburg)' },
    date: '1961-08-29',
    postmark: {
      en: 'Mailed from Prenzlauer Berg',
      de: 'Aufgegeben in Prenzlauer Berg',
    },
    subject: {
      en: 'Remembering Köpenick & Müggelsee',
      de: 'Erinnerung an Köpenick & Müggelsee',
    },
    body: {
      en: `Dear Anna,\n\nI saw Sabine yesterday near Prenzlauer Allee and we talked about last summer by the Müggelsee—how you insisted on buying cherries from that stall near the tram loop even though rain was coming in. Keep your coat dry and tell Ursula I owe her a real pot of coffee when all this settles.\n\nThinking of you every hour,\n{{playerName}}`,
      de: `Liebe Anna,\n\nich habe gestern Sabine nahe der Prenzlauer Allee getroffen, und wir sprachen vom letzten Sommer am Müggelsee – wie du an der Schleife unbedingt Kirschen kaufen wolltest, obwohl schon Regen aufzog. Halt deinen Mantel trocken und grüß Ursula herzlich.\n\nIn Gedanken bei dir,\n{{playerName}}`,
    },
    direction: 'outgoing',
    read: true,
  },
  anna_aug29_relay: {
    id: 'anna_aug29_relay',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-08-29',
    postmark: {
      en: 'Unstamped slip inside parcel from Potsdam',
      de: 'Unfrankierter Zettel in einem Päckchen aus Potsdam',
    },
    subject: {
      en: 'Word through Aunt Hannelore',
      de: 'Nachricht über Tante Hannelore',
    },
    body: {
      en: `{{playerName}},\n\nYour letter reached me, though the envelope looked steamed at the flap. Please write only about ordinary things. I found part-time work shelving books at a small shop near Savignyplatz so I am not completely a burden to Ursula’s parents. Someone at the church aid office told me not to trust rumors at street corners. If you must plan anything, trust only people you have known for years. I am waiting for you.\n\nAnna`,
      de: `{{playerName}},\n\ndein Brief hat mich erreicht, auch wenn der Umschlag an der Lasche feucht gewellt war. Bitte schreib nur noch über Alltägliches. Ich habe eine halbe Stelle in einer kleinen Buchhandlung am Savignyplatz gefunden, damit ich Ursulas Eltern nicht völlig zur Last falle. Bei der kirchlichen Hilfsstelle sagte man mir, man solle keinem Gerücht an Straßenecken trauen. Wenn du etwas planst, dann nur mit Menschen, die du lange kennst. Ich warte auf dich.\n\nAnna`,
    },
    direction: 'incoming',
    read: false,
  },
  anna_sep_charlottenburg: {
    id: 'anna_sep_charlottenburg',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-09-01',
    postmark: {
      en: 'Relayed via Potsdam cousin',
      de: 'Übergeben über Potsdamer Verwandte',
    },
    subject: {
      en: 'Evenings in Charlottenburg',
      de: 'Abende in Charlottenburg',
    },
    body: {
      en: `Dearest {{playerName}},\n\nYour last note made me laugh out loud for the first time in days—I had forgotten how soaked we got waiting for the Köpenick tram with those cherries. Here in Charlottenburg the shops are bright until late, and everyone talks about Bonn and Washington, yet I feel half asleep walking past all the lit windows without you.\n\nUrsula’s father gave me a spare wool sweater because the nights are turning sharp. Write when you have paper, and tell Sabine not to throw away my drawing pad if she visits my mother’s place in Köpenick.\n\nAlways yours,\nAnna`,
      de: `Liebster {{playerName}},\n\ndein letzter Brief hat mich zum ersten Mal seit Tagen laut lachen lassen – ich hatte fast vergessen, wie durchnässt wir damals mit den Kirschen an der Köpenicker Schleife standen. Hier in Charlottenburg brennen abends die Schaufenster, und alle reden über Bonn und Washington, doch ich gehe wie im Halbschlaf ohne dich daran vorbei.\n\nUrsulas Vater hat mir einen alten Wollpullover geliehen, weil die Abende kühl werden. Schreib, sobald du Papier hast, und sag Sabine, sie soll meine Zeichenmappe bei meiner Mutter in Köpenick aufheben.\n\nImmer deine\nAnna`,
    },
    direction: 'incoming',
    read: false,
  },
  player_letter_ask_west: {
    id: 'player_letter_ask_west',
    sender: { en: '{{playerName}}', de: '{{playerName}}' },
    recipient: { en: 'Anna Müller (via Charlottenburg)', de: 'Anna Müller (nach Charlottenburg)' },
    date: '1961-08-30',
    postmark: {
      en: 'Mailed from Prenzlauer Berg',
      de: 'Aufgegeben in Prenzlauer Berg',
    },
    subject: {
      en: 'Asking how you are managing in Charlottenburg',
      de: 'Wie du in Charlottenburg zurechtkommst',
    },
    body: {
      en: `Dearest Anna,\n\nI keep picturing you in Ursula’s back room and wondering whether you have enough warm things for September. Do Ursula’s parents treat you kindly, and did you find any work with books or drawing yet? Everything at the workshop is steady—Dieter sends regards, and I fixed Frau Lindner’s old radio so she has music in the evenings again.\n\nTake care of yourself first and foremost.\n\nYours,\n{{playerName}}`,
      de: `Liebste Anna,\n\nich stelle mir oft vor, wie du in Ursulas Hinterzimmer sitzt, und frage mich, ob du genug warme Sachen für den September hast. Sind Ursulas Eltern freundlich zu dir, und hast du etwas mit Büchern oder Zeichnen gefunden? Im Werk läuft alles gewohnt weiter – Dieter lässt grüßen, und ich habe Frau Lindners altes Radio repariert.\n\nPass vor allem gut auf dich auf.\n\nDein\n{{playerName}}`,
    },
    direction: 'outgoing',
    read: true,
    topic: 'asking_about_west',
  },
  player_letter_honest: {
    id: 'player_letter_honest',
    sender: { en: '{{playerName}}', de: '{{playerName}}' },
    recipient: { en: 'Anna Müller (via Charlottenburg)', de: 'Anna Müller (nach Charlottenburg)' },
    date: '1961-08-31',
    postmark: {
      en: 'Relayed privately via parish envelope',
      de: 'Privat weitergereicht über Gemeindeumschlag',
    },
    subject: {
      en: 'Being honest about how things feel here',
      de: 'Ehrlich gesagt, wie es hier aussieht',
    },
    body: {
      en: `My Anna,\n\nI promised myself I would not pretend everything is easy when it isn’t. The evenings in Dunckerstraße are terribly quiet without you, and our building warden watches every time someone misses a shift or comes home late. Still, I am keeping my head clear and staying steady at the bench.\n\nI walked past Bernauer Straße once—I won’t lie to you—and saw how quickly the stone is going up. I promise I will be careful, Anna. Just tell me honestly how you are holding up too.\n\nYours always,\n{{playerName}}`,
      de: `Meine Anna,\n\nich will dir nichts vormachen, wo es schwer ist. Die Abende in der Dunckerstraße sind furchtbar still ohne dich, und unser Hausbuchführer achtet auf jede Fehlschicht und jede späte Heimkehr. Trotzdem halte ich den Kopf klar und bleibe ordentlich bei der Arbeit.\n\nEinmal bin ich an der Bernauer Straße vorbeigekommen – ich will es dir nicht verheimlichen – und habe gesehen, wie schnell dort gemauert wird. Ich verspreche dir, vorsichtig zu sein. Schreib mir bitte genauso ehrlich, wie es dir geht.\n\nImmer dein\n{{playerName}}`,
    },
    direction: 'outgoing',
    read: true,
    topic: 'honest_news',
  },
  player_letter_hopes: {
    id: 'player_letter_hopes',
    sender: { en: '{{playerName}}', de: '{{playerName}}' },
    recipient: { en: 'Anna Müller (via Charlottenburg)', de: 'Anna Müller (nach Charlottenburg)' },
    date: '1961-09-02',
    postmark: {
      en: 'Mailed from Prenzlauer Berg',
      de: 'Aufgegeben in Prenzlauer Berg',
    },
    subject: {
      en: 'For when we sit by the Spree again',
      de: 'Für den Tag, an dem wir wieder an der Spree sitzen',
    },
    body: {
      en: `Dear Anna,\n\nRemember how we talked in July about taking a real holiday next summer—maybe out to Rügen if I saved enough overtime? I still keep that notebook page tucked inside my drawer. Whatever happens this autumn, I haven’t forgotten a single plan we made.\n\nHold on to your sketchbook, and don’t doubt for a moment that we will see each other again.\n\n{{playerName}}`,
      de: `Liebe Anna,\n\nweißt du noch, wie wir im Juli davon sprachen, nächsten Sommer richtig wegzufahren – vielleicht nach Rügen, wenn die Überstunden reichen? Ich hebe den Zettel noch immer in der Schublade auf. Was auch immer diesen Herbst geschieht, ich habe keinen einzigen unserer Pläne vergessen.\n\nHalt dein Skizzenbuch fest und zweifle keine Sekunde daran, dass wir uns wiedersehen.\n\n{{playerName}}`,
    },
    direction: 'outgoing',
    read: true,
    topic: 'future_hopes',
  },
  anna_misunderstanding_delay: {
    id: 'anna_misunderstanding_delay',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-09-01',
    postmark: {
      en: 'Delayed envelope (crossed in post)',
      de: 'Verzögerter Brief (im Postlauf gekreuzt)',
    },
    subject: {
      en: 'Did my last letter reach you at all?',
      de: 'Hat dich mein letzter Brief überhaupt erreicht?',
    },
    body: {
      en: `{{playerName}},\n\nNearly a week passed with nothing from Dunckerstraße, and for two nights I barely slept imagining either you were ill or the mail office stopped forwarding altogether. Yesterday Ursula’s aunt even wondered whether East Berlin had stopped all personal post.\n\nThen I realized your letter could just as easily be sitting in a sorting sack in Potsdam. Please don’t let silence frighten either of us—if a week goes by without word, assume the post is simply slow, not that I stopped writing.\n\nThinking of you,\nAnna`,
      de: `{{playerName}},\n\nfast eine ganze Woche kam nichts aus der Dunckerstraße, und zwei Nächte lang konnte ich kaum schlafen vor Sorge, du seist krank oder die Post wäre ganz gesperrt worden. Erst gestern fiel mir ein, dass dein Brief wahrscheinlich einfach in einem Postsack in Potsdam liegt.\n\nLass uns beide von langem Schweigen nicht erschrecken – wenn eine Woche nichts kommt, liegt es an der Post, nicht an mir.\n\nIn Gedanken bei dir,\nAnna`,
    },
    direction: 'incoming',
    read: false,
  },
  anna_worried_bernauer: {
    id: 'anna_worried_bernauer',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-09-02',
    postmark: {
      en: 'Relayed via Potsdam',
      de: 'Über Potsdam weitergereicht',
    },
    subject: {
      en: 'Thank you for telling me honestly—but please stay clear',
      de: 'Danke für deine Ehrlichkeit – aber bleib dort weg',
    },
    body: {
      en: `{{playerName}},\n\nThank you for telling me the truth instead of pretending everything is peaceful. Still, reading that you walked down to Bernauer Straße made my hands shake all morning at the bookshop. Every day here the newspapers print photographs of people arrested near the wire.\n\nI understand how unbearable the silence in your apartment must feel—I feel the exact same emptiness walking home down Kantstraße at dusk. Just promise me you won’t test the street patrols by yourself. Wait until we think clearly.\n\nWith all my heart,\nAnna`,
      de: `{{playerName}},\n\ndanke, dass du mir die Wahrheit schreibst, statt heile Welt vorzuspielen. Trotzdem zitterten mir heute früh im Buchladen die Hände, als ich las, dass du an der Bernauer Straße warst. Hier zeigen die Zeitungen jeden Tag Bilder von Festnahmen am Stacheldraht.\n\nIch weiß, wie unerträglich die Stille in deiner Wohnung sein muss – abends auf der Kantstraße fühle ich dieselbe Leere. Aber versprich mir, die Streifen nicht allein herauszufordern.\n\nVon ganzem Herzen,\nAnna`,
    },
    direction: 'incoming',
    read: false,
  },
  anna_hopes_future: {
    id: 'anna_hopes_future',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-09-04',
    postmark: {
      en: 'Relayed inside parcel from Potsdam',
      de: 'Im Päckchen über Potsdam',
    },
    subject: {
      en: 'Bookshop evenings & Rügen',
      de: 'Abende im Buchladen & Rügen',
    },
    body: {
      en: `My dearest {{playerName}},\n\nFrau Kröger at the Savignyplatz bookshop let me arrange the window display of art monographs today—she says I have a good eye for spacing and typography. For an hour I almost forgot which side of the city I was standing in. Afterward I walked past a travel poster for the Baltic coast and thought straight of your Rügen notebook.\n\nTwo years since Köpenick, and I still haven’t met anyone who carries waxed bread paper in his pocket just in case. Keep steady, write when you can, and save your strength.\n\nYours forever,\nAnna`,
      de: `Mein liebster {{playerName}},\n\nFrau Kröger in der Buchhandlung am Savignyplatz hat mich heute das Schaufenster mit den Kunstbänden gestalten lassen – sie meint, ich hätte ein gutes Auge für Aufteilung und Schrift. Eine Stunde lang vergaß ich fast, in welchem Teil der Stadt ich stehe. Danach sah ich ein Reiseplakat von der Ostsee und musste sofort an dein Rügen-Heft denken.\n\nZwei Jahre seit Köpenick, und ich kenne noch immer niemanden sonst, der vorsorglich Butterbrotpapier in der Tasche trägt. Bleib ruhig und stark.\n\nAuf immer deine\nAnna`,
    },
    direction: 'incoming',
    read: false,
  },
  player_postcard_reassure: {
    id: 'player_postcard_reassure',
    sender: { en: '{{playerName}}', de: '{{playerName}}' },
    recipient: { en: 'Anna Müller (via Charlottenburg)', de: 'Anna Müller (nach Charlottenburg)' },
    date: '1961-09-03',
    postmark: {
      en: 'Postcard mailed from Prenzlauer Berg',
      de: 'Postkarte aufgegeben in Prenzlauer Berg',
    },
    subject: {
      en: 'Everyday greetings & thinking of you',
      de: 'Alltagsgrüße & Gedanken an dich',
    },
    body: {
      en: `Dear Anna,\n\nSending a quick card today so you know all is steady at work and in Dunckerstraße. Even if the post takes three or four days to cross town, never doubt that I am writing and looking toward the day we meet again.\n\nYours,\n{{playerName}}`,
      de: `Liebe Anna,\n\nheute nur eine schnelle Karte, damit du weißt, dass bei der Arbeit und in der Dunckerstraße alles ruhig ist. Auch wenn die Post drei oder vier Tage braucht – zweifle nie daran, dass ich schreibe.\n\nDein\n{{playerName}}`,
    },
    direction: 'outgoing',
    read: true,
    topic: 'reassurance',
  },
  player_letter_high_wire: {
    id: 'player_letter_high_wire',
    sender: { en: '{{playerName}}', de: '{{playerName}}' },
    recipient: { en: 'Anna Müller (via Aunt Hannelore)', de: 'Anna Müller (über Tante Hannelore)' },
    date: '1961-10-08',
    postmark: {
      en: 'Hand-carried via Aunt Hannelore’s parish relay',
      de: 'Privat weitergegeben über Tante Hannelores Gemeindekontakt',
    },
    subject: {
      en: 'Thinking of your plan and standing beside you',
      de: 'Über deinen Plan und unser Zusammenhalten',
    },
    body: {
      en: `My dearest Anna,\n\nI read every word carefully. Please never carry this weight alone—if you truly move ahead with the rooftop zipline idea before winter, write plainly so we make every decision with open eyes.\n\nYours always,\n{{playerName}}`,
      de: `Meine liebste Anna,\n\nich habe jedes Wort genau gelesen. Bitte trag diese Last nie allein – wenn du deinen Seilbahn-Gedanken vor dem Winter wirklich weiterdenkst, schreib mir offen, damit wir alles gemeinsam entscheiden.\n\nImmer dein\n{{playerName}}`,
    },
    direction: 'outgoing',
    read: true,
    topic: 'high_wire',
  },
  anna_high_wire_reply: {
    id: 'anna_high_wire_reply',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-10-12',
    postmark: {
      en: 'Unstamped slip via Aunt Hannelore',
      de: 'Unfrankierter Zettel über Tante Hannelore',
    },
    subject: {
      en: 'I am standing with you on this',
      de: 'Ich stehe an deiner Seite',
    },
    body: {
      en: `{{playerName}},\n\nI thought long and hard before sending this answer. It still scares me, and I still wish the streets would simply reopen. Yet if every crossing locks shut this winter, I will not sit behind a window while we stay separated—I will wait on the western roof myself.\n\nWith all my love,\nAnna`,
      de: `{{playerName}},\n\nich habe lange nachgedacht, bevor ich dir diese Antwort gab. Es macht mir noch immer Angst – doch wenn sich bis zum Winter alles weiter schließt, bleibe ich nicht untätig sitzen. Ich warte auf der westlichen Seite.\n\nIn tiefer Liebe,\nAnna`,
    },
    direction: 'incoming',
    read: false,
  },
  player_letter_parish_relay: {
    id: 'player_letter_parish_relay',
    sender: { en: '{{playerName}}', de: '{{playerName}}' },
    recipient: { en: 'Anna Müller (via Aunt Hannelore)', de: 'Anna Müller (über Tante Hannelore)' },
    date: '1961-09-18',
    postmark: {
      en: 'Hand-carried via Aunt Hannelore’s parish relay',
      de: 'Privat weitergegeben über Tante Hannelores Gemeindekontakt',
    },
    subject: {
      en: 'A letter without postal censors',
      de: 'Ein Brief ohne Postprüfung',
    },
    body: {
      en: `My dearest Anna,\n\nSabine introduced me to Aunt Hannelore in Köpenick, and for the first time since August I am writing without wondering whose eyes will steam open the flap. Things here are tight and grey, yet knowing I can reach you through family hands steadies every day. Tell me whatever is truly on your mind—I am listening.\n\nYours always,\n{{playerName}}`,
      de: `Meine liebste Anna,\n\nSabine hat mich in Köpenick mit Tante Hannelore bekannt gemacht, und zum ersten Mal seit August schreibe ich, ohne zu überlegen, wer den Umschlag öffnet. Zu wissen, dass wir einander so offen erreichen können, gibt mir jeden Tag Halt. Schreib mir ehrlich, was dich bewegt.\n\nImmer dein\n{{playerName}}`,
    },
    direction: 'outgoing',
    read: true,
    topic: 'reassurance',
  },
  anna_oct_autumn_news: {
    id: 'anna_oct_autumn_news',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-10-18',
    postmark: {
      en: 'Relayed via Potsdam',
      de: 'Über Potsdam weitergereicht',
    },
    subject: {
      en: 'October fog & the long silence',
      de: 'Oktobernebel & die langen Wochen',
    },
    body: {
      en: `My dearest {{playerName}},\n\nOctober mist sits over Charlottenburg until noon now. At the bookshop, customers argue endlessly about Washington, Moscow, and armored trucks rolling toward Friedrichstraße. Ursula’s mother taught me how to darn wool socks properly yesterday—something I never thought I’d sit still long enough to learn.\n\nTwo months is starting to feel heavy. Whatever you decide before winter closes in, know I trust your judgment and carry your letters in my coat pocket every day.\n\nYours forever,\nAnna`,
      de: `Mein liebster {{playerName}},\n\nüber Charlottenburg hängt jetzt bis mittags Oktobernebel. Im Buchladen reden die Kunden ohne Unterlass über Washington, Moskau und Militärwagen nahe der Friedrichstraße.\n\nZwei Monate beginnen schwer zu wiegen. Wie auch immer du dich vor dem Winter entscheidest – ich vertraue dir und trage deine Briefe jeden Tag bei mir.\n\nAuf immer deine\nAnna`,
    },
    direction: 'incoming',
    read: false,
  },

  // =========================================================================
  // ZIPLINE ESCAPE CAMPAIGN (7-LETTER CORRESPONDENCE ARC — ANNA'S STORY)
  // =========================================================================
  anna_zipline_1: {
    id: 'anna_zipline_1',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-09-03',
    postmark: {
      en: 'Relayed via Potsdam cousin',
      de: 'Über Potsdamer Verwandte weitergereicht',
    },
    subject: {
      en: 'Bookshop evenings & strange news in the papers',
      de: 'Abende im Buchladen & seltsame Zeitungsberichte',
    },
    body: {
      en: `My dearest {{playerName}},\n\nFrau Kröger let me bring home bruised apples from a crate behind the bookshop yesterday, so Ursula and I spent half the evening baking them with cinnamon until the whole stairwell smelled like October already. Ursula still laughs at how neatly I line up her kitchen jars whenever I’m restless.\n\nStill, it is impossible not to read the evening papers here. People keep talking about strange, desperate escape attempts all over Berlin—swimming canals at dawn, squeezing through forgotten courtyards—because every ordinary street crossing is turning to brick and guard wire.\n\nI keep thinking on my walk home down Kantstraße: if they shut every gate on the ground, won’t people eventually have to look for paths no one has thought to watch yet? Write when you have a quiet hour, and eat properly.\n\nAlways yours,\nAnna`,
      de: `Mein liebster {{playerName}},\n\nFrau Kröger hat mir gestern hinter der Buchhandlung eine Tüte Fallobst-Äpfel geschenkt, und Ursula und ich haben sie abends mit Zimt gebacken, bis das ganze Treppenhaus schon nach Herbst roch. Ursula lacht noch immer darüber, wie ordentlich ich ihre Vorratsgläser aufreihe, wenn ich unruhig bin.\n\nTrotzdem kommt man abends an den Zeitungen nicht vorbei. Überall wird von verzweifelten, ungewöhnlichen Fluchtversuchen berichtet – weil jede normale Straßenkreuzung mit Ziegeln und Stacheldraht verschlossen wird.\n\nAuf dem Heimweg durch die Kantstraße dachte ich heute still: Wenn unten jedes Tor zugeht, müssen Menschen irgendwann Wege finden, an die noch niemand denkt. Schreib mir, sobald du eine ruhige Stunde hast, und iss ordentlich.\n\nImmer deine\nAnna`,
    },
    direction: 'incoming',
    read: false,
  },
  anna_zipline_2: {
    id: 'anna_zipline_2',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-09-10',
    postmark: {
      en: 'Folded slip via Potsdam & parish post',
      de: 'Gefalteter Brief über Potsdam',
    },
    subject: {
      en: 'An idea I cannot stop turning over',
      de: 'Ein Gedanke, der mir nicht mehr aus dem Kopf geht',
    },
    body: {
      en: `Dearest {{playerName}},\n\nUrsula dragged me to a late cinema matinee on Saturday so I would stop staring at the clock, though I barely remember half the film—only that the heroine dropped her umbrella twice, which reminded me of you knocking mine out of my hand outside Köpenick station two winters ago.\n\nI need to tell you something honestly, before I let my own head run ahead of me. Walking past narrow border stretches where old multi-story buildings or storage roofs nearly face one another across empty water or wire, an odd idea came into my head on my own: what if someone stretched a taut cable—a simple zipline—between two high windows or rooftops high above the patrol line at night?\n\nWait before you scold me—I haven’t committed to anything, and I haven’t asked anyone to risk a finger. It feels half-foolish even putting it on paper, yet I couldn’t bear thinking about it in silence without asking what you truly think.\n\nWith all my love,\nAnna`,
      de: `Liebster {{playerName}},\n\nUrsula hat mich am Samstag in eine späte Kinovorstellung gezerrt, damit ich nicht ständig auf die Uhr starre. Viel vom Film weiß ich nicht mehr – nur, dass mir plötzlich einfiel, wie dir vor zwei Wintern am Bahnhof Köpenick mein Schirm aus der Hand flog.\n\nIch muss dir etwas ehrlich anvertrauen, bevor meine Gedanken allein davonlaufen. Als ich gestern an schmalen Grenzabschnitten vorbeiging, wo alte Speicher und hohe Häuser über dem Wasser fast einander gegenüberstehen, kam mir selbst ein verwegener Gedanke: Was wäre, wenn man nachts hoch über den Streifen ein straffes Seil spannen würde – eine Art Seilbahn zwischen zwei hohen Punkten?\n\nSchimpf nicht sofort mit mir – ich habe noch nichts festgemacht und niemanden hineingezogen. Es klingt fast verrückt, es überhaupt aufzuschreiben, aber ich wollte nichts vor dir verbergen, sondern zuerst wissen, was du darüber denkst.\n\nIn tiefer Liebe,\nAnna`,
    },
    direction: 'incoming',
    read: false,
  },
  player_zipline_l2_encourage: {
    id: 'player_zipline_l2_encourage',
    sender: { en: '{{playerName}}', de: '{{playerName}}' },
    recipient: { en: 'Anna Müller (via Charlottenburg)', de: 'Anna Müller (nach Charlottenburg)' },
    date: '1961-09-10',
    postmark: {
      en: 'Sent carefully via private relay',
      de: 'Behutsam über Privatweg geschickt',
    },
    subject: {
      en: 'You are not foolish—tell me more',
      de: 'Das ist nicht verrückt – erzähl mir mehr',
    },
    body: {
      en: `My dearest Anna,\n\nReading your letter made my pulse race, yet I didn’t laugh for a second. You always noticed things other people walked straight past. Please be careful and don’t take reckless chances in the street—but if you want to look quietly into whether such a high crossing is even possible, I trust your clear head. Let me walk beside you in this thought, step by step.\n\nYours always,\n{{playerName}}`,
      de: `Meine liebste Anna,\n\nbeim Lesen schlug mir das Herz bis zum Hals, aber gelacht habe ich keine Sekunde. Du hast schon immer Dinge bemerkt, an denen andere vorübergehen. Bitte sei vorsichtig und geh kein unnötiges Risiko ein – aber wenn du still prüfen möchtest, ob so ein Gedanke überhaupt trägt, vertraue ich deinem klaren Kopf. Lass uns Schritt für Schritt darüber nachdenken.\n\nImmer dein\n{{playerName}}`,
    },
    direction: 'outgoing',
    read: true,
    topic: 'high_wire',
  },
  player_zipline_l2_concern: {
    id: 'player_zipline_l2_concern',
    sender: { en: '{{playerName}}', de: '{{playerName}}' },
    recipient: { en: 'Anna Müller (via Charlottenburg)', de: 'Anna Müller (nach Charlottenburg)' },
    date: '1961-09-10',
    postmark: {
      en: 'Sent carefully via private relay',
      de: 'Behutsam über Privatweg geschickt',
    },
    subject: {
      en: 'Please think slowly—the heights frighten me',
      de: 'Bitte überstürze nichts – die Gefahr macht mir Sorge',
    },
    body: {
      en: `My dearest Anna,\n\nI understand why you are turning over every stone to bring us back together, and I love you all the more for not simply accepting this wall. Yet heights, dark roofs, and border searchlights terrify me—not only for myself, but for what could happen to you on the western side if anything snapped or caught attention. Please don’t rush ahead. Take time to think carefully, and let’s talk again before you decide anything.\n\nYours always,\n{{playerName}}`,
      de: `Meine liebste Anna,\n\nich verstehe, warum du jeden Stein umdrehst, damit wir wieder zusammenkommen. Doch die Vorstellung von dunklen Dächern, Höhe und Scheinwerfern macht mir große Sorge – nicht nur um mich, sondern vor allem um dich auf der westlichen Seite. Bitte überstürze nichts. Lass uns noch einmal in Ruhe darüber schreiben.\n\nImmer dein\n{{playerName}}`,
    },
    direction: 'outgoing',
    read: true,
    topic: 'high_wire',
  },
  player_zipline_l2_reject: {
    id: 'player_zipline_l2_reject',
    sender: { en: '{{playerName}}', de: '{{playerName}}' },
    recipient: { en: 'Anna Müller (via Charlottenburg)', de: 'Anna Müller (nach Charlottenburg)' },
    date: '1961-09-10',
    postmark: {
      en: 'Sent firmly via private relay',
      de: 'Entschieden über Privatweg geschickt',
    },
    subject: {
      en: 'Please drop this—do not put yourself in danger',
      de: 'Bitte lass das fallen – bring dich nicht in Gefahr',
    },
    body: {
      en: `My Anna,\n\nI am begging you plainly: do not get involved in any escape scheme or cable plan, not now and not later. I would never forgive myself if police or heights hurt you because you tried to rescue me from across town. Put the thought away completely, stay safe at Ursula’s and the bookshop, and let me handle things on this side. Promise me.\n\nYours forever,\n{{playerName}}`,
      de: `Meine Anna,\n\nich bitte dich inständig: Lass dich auf keinen Fluchtplan und kein Seil-Vorhaben ein, weder jetzt noch später. Ich würde es mir nie verzeihen, wenn dir auf einem Dach oder durch Streifen etwas zustößt. Leg diesen Gedanken ganz beiseite, bleib sicher bei Ursula und im Buchladen, und überlass mir den Weg auf dieser Seite.\n\nAuf immer dein\n{{playerName}}`,
    },
    direction: 'outgoing',
    read: true,
    topic: 'high_wire',
  },
  anna_zipline_closure_respect: {
    id: 'anna_zipline_closure_respect',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-09-14',
    postmark: {
      en: 'Relayed via Potsdam cousin',
      de: 'Über Potsdamer Verwandte weitergereicht',
    },
    subject: {
      en: 'I hear you—putting the thought away',
      de: 'Ich verstehe dich – und lege den Gedanken weg',
    },
    body: {
      en: `My dearest {{playerName}},\n\nI won’t pretend it didn’t sting for an hour when I read your letter—part of me had already begun sketching roof heights in the back of my notebook, hoping I could finally do something concrete instead of sitting helplessly in Charlottenburg.\n\nStill, I asked for your honest answer, and I respect your wish completely. I have torn those sketches out and put the whole zipline idea away for good. I won’t sneak behind your back—we have never lived like that.\n\nAt the bookshop, Frau Kröger asked me to catalogue a shelf of old travel essays today, and Ursula’s mother taught me how to mend a coat lining properly. Keep writing whenever you can. Nothing changes between us, and I am right here waiting for you.\n\nYours always,\nAnna`,
      de: `Mein liebster {{playerName}},\n\nich will dir nichts vormachen: Als ich deinen Brief las, tat es einen Moment lang weh, weil ich schon angefangen hatte, im Stillen zu hoffen, ich könnte endlich selbst etwas Konkretes tun.\n\nAber ich habe dich um deine ehrliche Meinung gebeten, und ich respektiere deinen Wunsch vollständig. Ich habe die Seiten aus meinem Heft genommen und die Idee endgültig beiseitegelegt. Hinter deinem Rücken würde ich niemals weitermachen.\n\nIm Buchladen sortiere ich heute alte Reiseberichte für Frau Kröger, und Ursulas Mutter zeigt mir, wie man ein Mantelfutter sauber einnäht. Schreib mir weiter, so oft du kannst – zwischen uns ändert sich nichts, und ich warte auf dich.\n\nImmer deine\nAnna`,
    },
    direction: 'incoming',
    read: false,
  },
  anna_zipline_concern_followup: {
    id: 'anna_zipline_concern_followup',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-09-16',
    postmark: {
      en: 'Relayed via Potsdam',
      de: 'Über Potsdam weitergereicht',
    },
    subject: {
      en: 'Still turning over what you wrote',
      de: 'Ich denke noch immer über deine Sorge nach',
    },
    body: {
      en: `Dearest {{playerName}},\n\nI have read your letter four times since Tuesday. You are right to be afraid of heights and searchlights—half the night I lie awake in Ursula’s back room thinking you are completely sensible and I must be out of my mind to even picture such a thing.\n\nThen morning comes, I see fresh headlines about bricklayers sealing another street, and I think: if we do nothing, how many years will slip past while we stand on opposite sides of the river? I haven’t touched anything yet, and my hands feel steadier or shakier depending on the hour. Tell me plainly now: should I keep checking whether this could ever be built safely, or should I put it away forever?\n\nWith all my love,\nAnna`,
      de: `Liebster {{playerName}},\n\nich habe deinen Brief seit Dienstag viermal gelesen. Du hast völlig recht mit deiner Angst vor der Höhe und den Scheinwerfern – nachts liege ich manchmal wach und denke, du bist vernünftig und mein Einfall ist Wahnsinn.\n\nUnd dann kommt der Morgen, ich sehe wieder Berichte über neue Mauern, und frage mich, wie viele Jahre vergehen, wenn wir nichts wagen. Noch habe ich nichts unternommen, doch meine Zweifel gehen hin und her. Sag mir jetzt ganz klar: Soll ich vorsichtig weiterprüfen, ob daraus etwas Sicheres werden könnte, oder soll ich den Gedanken für immer begraben?\n\nIn tiefer Liebe,\nAnna`,
    },
    direction: 'incoming',
    read: false,
  },
  player_zipline_revisit_encourage: {
    id: 'player_zipline_revisit_encourage',
    sender: { en: '{{playerName}}', de: '{{playerName}}' },
    recipient: { en: 'Anna Müller (via Charlottenburg)', de: 'Anna Müller (nach Charlottenburg)' },
    date: '1961-09-16',
    postmark: {
      en: 'Sent carefully via private relay',
      de: 'Behutsam über Privatweg geschickt',
    },
    subject: {
      en: 'If you keep looking, do it carefully—I am with you',
      de: 'Wenn du weiterprüfst, dann behutsam – ich stehe zu dir',
    },
    body: {
      en: `My dearest Anna,\n\nIt still scares me, and I won’t pretend otherwise—yet I would rather walk forward with open eyes than watch winter lock us apart without ever checking if there was a chance. Look quietly into whether it can be done with real care, and promise me you will stop the moment anything looks reckless.\n\nYours always,\n{{playerName}}`,
      de: `Meine liebste Anna,\n\nes macht mir noch immer Angst, das verschweige ich nicht – aber lieber prüfen wir mit offenen Augen jede echte Möglichkeit, als kampflos auf den Winter zu warten. Sieh dich vorsichtig um, ob es verantwortbar ist, und versprich mir, sofort abzubrechen, falls etwas zu gewagt wird.\n\nImmer dein\n{{playerName}}`,
    },
    direction: 'outgoing',
    read: true,
    topic: 'high_wire',
  },
  player_zipline_revisit_stop: {
    id: 'player_zipline_revisit_stop',
    sender: { en: '{{playerName}}', de: '{{playerName}}' },
    recipient: { en: 'Anna Müller (via Charlottenburg)', de: 'Anna Müller (nach Charlottenburg)' },
    date: '1961-09-16',
    postmark: {
      en: 'Sent firmly via private relay',
      de: 'Entschieden über Privatweg geschickt',
    },
    subject: {
      en: 'Let us put the zipline away for good',
      de: 'Lass uns diesen Plan endgültig begraben',
    },
    body: {
      en: `My dearest Anna,\n\nThinking it over again, the danger is simply too great—one bad wind or one patrol beam and we would lose everything. Please put the zipline completely aside and stay safe. I will not stop searching for another way back to you.\n\nForever yours,\n{{playerName}}`,
      de: `Meine liebste Anna,\n\nnach langem Nachdenken ist mir klar: Die Gefahr ist einfach zu groß. Bitte leg den Gedanken an eine Seilbahn endgültig beiseite und bleib sicher. Ich werde auf dieser Seite nicht aufhören, nach einem sicheren Weg zu dir zu suchen.\n\nAuf immer dein\n{{playerName}}`,
    },
    direction: 'outgoing',
    read: true,
    topic: 'high_wire',
  },
  anna_zipline_3: {
    id: 'anna_zipline_3',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-09-22',
    postmark: {
      en: 'Unsealed slip via Potsdam & parish hands',
      de: 'Unfrankierter Zettel über Potsdam',
    },
    subject: {
      en: 'More than a daydream now',
      de: 'Mehr als ein bloßer Einfall',
    },
    body: {
      en: `My dearest {{playerName}},\n\nI didn’t want to waste days just staring across maps, so after closing the bookshop I took my sketchbook and walked three quiet stretches along the boundary canal—telling curious passersby I was drawing winter silhouettes of old brick gables.\n\nI started noting down elevations, distances between upper stories, and where streetlamps leave dark pockets—trying to turn a wild thought into something grounded in real measure. I have also been thinking carefully about who in our trusted circle might carry quiet word or help hold a steady rope later, without ever breathing a syllable to strangers.\n\nOn the lighter side, Ursula bought a bright green teapot with a chipped spout from a Charlottenburg flea stall and insists it makes our cheap tea taste respectable. You wouldn’t recognize me—I have three different pencils tucked behind my ear half the afternoon now.\n\nYours,\nAnna`,
      de: `Mein liebster {{playerName}},\n\nich wollte nicht länger nur über Stadtplänen grübeln. Nach Ladenschluss bin ich mit meinem Skizzenbuch drei ruhige Strecken am Grenzkanal entlanggegangen – wer neugierig schaute, sah nur eine junge Frau, die alte Ziegelgiebel abzeichnet.\n\nIm Stillen habe ich Höhen, Abstände zwischen oberen Stockwerken und die Schatten der Straßenlaternen notiert, um aus meinem Einfall etwas Konkretes zu machen. Ich überlege auch genau, wem man auf beiden Seiten später ein verlässliches Wort anvertrauen könnte, ohne je einen Fremden einzuweihen.\n\nÜbrigens hat Ursula auf dem Trödelmarkt eine grellgrüne Teekanne mit angeschlagener Tülle erstanden und schwört, der Tee schmecke darin vornehmer. Du würdest lachen – ich trage nachmittags vor lauter Notizen ständig drei Bleistifte in der Kitteltasche.\n\nDeine\nAnna`,
    },
    direction: 'incoming',
    read: false,
  },
  anna_zipline_4: {
    id: 'anna_zipline_4',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-09-30',
    postmark: {
      en: 'Relayed via parish parcel',
      de: 'Im Gemeindepäckchen überbracht',
    },
    subject: {
      en: 'Slow steps, locked gates, and stubborn hope',
      de: 'Mühsame Schritte, verschlossene Höfe und Hoffnung',
    },
    body: {
      en: `Dearest {{playerName}},\n\nProgress is slower than I wished. Twice this week a storage courtyard I wanted to look at from the western side had a fresh padlock, and an evening rainstorm chased me under an awning where I ruined two pages of sketches before catching the bus back.\n\nStill, I managed to measure another upper landing near an empty brick annex, and I spent an hour in the library back corner reading old mechanical handbooks on tension and load weight until my eyes ached. Sometimes Ursula catches me staring out over the balcony with bruised knees from climbing dusty stairs and asks why I am working harder than a dockyard foreman. The truth is simple: I cannot stomach the thought of letting concrete turn this separation into our whole youth.\n\nAt the shop today, a gentleman spent twenty minutes asking for a cookbook before realizing he had picked up a botanical atlas instead—I bit my lip so hard not to laugh until he left. I miss telling you stupid little stories like that over boiled potatoes.\n\nAlways yours,\nAnna`,
      de: `Liebster {{playerName}},\n\nes geht langsamer voran, als ich hoffte. Zweimal stand ich auf der westlichen Seite vor einem verschlossenen Hof, und ein abendlicher Platzregen hat mir unter einem Vordach zwei Skizzenblätter durchgeweicht.\n\nTrotzdem konnte ich einen weiteren alten Speicherflügel in Augenschein nehmen und habe in der Leseecke alte Handbücher über Tragkraft und Seilspannung gewälzt, bis mir die Augen brannten. Ursula fragt manchmal kopfschüttelnd, warum ich abends staubige Treppen steige. Der Grund ist einfach: Ich will nicht still zusehen, wie Beton unsere ganze Jugend zerschneidet.\n\nHeute suchte im Laden ein Herr zwanzig Minuten lang ein Kochbuch und hielt dabei hartnäckig einen Pflanzenatlas in der Hand – ich musste mir auf die Lippe beißen, um nicht loszulachen. Wie sehr mir diese kleinen Geschichten am Abendtisch mit dir fehlen.\n\nImmer deine\nAnna`,
    },
    direction: 'incoming',
    read: false,
  },
  anna_zipline_5: {
    id: 'anna_zipline_5',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-10-08',
    postmark: {
      en: 'Hand-carried via trusted relay',
      de: 'Vertraulich über Boten weitergereicht',
    },
    subject: {
      en: 'Late-night doubts I need to share',
      de: 'Zweifel in tiefer Nacht',
    },
    body: {
      en: `My dearest {{playerName}},\n\nIt is past midnight and Ursula is asleep, and for the first time since I began putting pieces together, my courage went cold tonight. After weeks of walking back streets, figuring out equipment, and coaxing promises out of my own stubbornness, it hit me all at once: if anything goes wrong high off the ground, it will be my idea that put you there.\n\nI want to be beside you more than anything in this world—never doubt that, not for one breath. Yet loving you makes me terrified of becoming reckless on your behalf. How do you honestly feel now that this has grown past idle talk? Do you still believe we can steady our nerves and see this through, or do these risks weigh on you too heavily?\n\nHolding you close in thought,\nAnna`,
      de: `Mein liebster {{playerName}},\n\nes ist nach Mitternacht, Ursula schläft schon, und zum ersten Mal seit Wochen ist mir heute der Mut kalt geworden. Nach all dem Nachmessen, Nachdenken und Sammeln traf es mich mit voller Wucht: Wenn oben in der Dunkelheit irgendetwas schiefgeht, war es mein Gedanke, der dich dorthin gebracht hat.\n\nIch will mehr als alles andere auf der Welt bei dir sein – daran darfst du keinen Atemzug lang zweifeln. Aber gerade weil ich dich liebe, habe ich Angst, aus Sehnsucht leichtsinnig zu werden. Wie fühlst du dich jetzt, wo aus Worten Ernst wird? Glaubst du noch, dass wir es mit ruhiger Hand tragen können, oder drückt dich die Gefahr ebenso schwer?\n\nIn Gedanken ganz nah bei dir,\nAnna`,
    },
    direction: 'incoming',
    read: false,
  },
  player_zipline_l5_supportive: {
    id: 'player_zipline_l5_supportive',
    sender: { en: '{{playerName}}', de: '{{playerName}}' },
    recipient: { en: 'Anna Müller (via Charlottenburg)', de: 'Anna Müller (nach Charlottenburg)' },
    date: '1961-10-08',
    postmark: {
      en: 'Sent via trusted relay',
      de: 'Über vertraulichen Boten geschickt',
    },
    subject: {
      en: 'We carry this together—not on your shoulders alone',
      de: 'Wir tragen das gemeinsam – nicht du allein',
    },
    body: {
      en: `My dearest Anna,\n\nStop blaming yourself for having courage where most people only despair. Every choice I make is my own, with both eyes wide open. Seeing how carefully and patiently you have thought through every step gives me steadiness, not fear. Take a breath, keep your head clear, and trust us both.\n\nYours forever,\n{{playerName}}`,
      de: `Meine liebste Anna,\n\nmach dir keine Vorwürfe dafür, dass du Mut hast, wo andere nur aufgeben. Jede Entscheidung treffe ich selbst und mit offenen Augen. Zu sehen, wie besonnen du jeden Schritt bedacht hast, gibt mir Ruhe statt Furcht. Atme durch und vertrau uns beiden.\n\nAuf immer dein\n{{playerName}}`,
    },
    direction: 'outgoing',
    read: true,
    topic: 'high_wire',
  },
  player_zipline_l5_concerned: {
    id: 'player_zipline_l5_concerned',
    sender: { en: '{{playerName}}', de: '{{playerName}}' },
    recipient: { en: 'Anna Müller (via Charlottenburg)', de: 'Anna Müller (nach Charlottenburg)' },
    date: '1961-10-08',
    postmark: {
      en: 'Sent via trusted relay',
      de: 'Über vertraulichen Boten geschickt',
    },
    subject: {
      en: 'I feel the fear too—stay cautious',
      de: 'Auch ich spüre die Angst – bleib vorsichtig',
    },
    body: {
      en: `My dearest Anna,\n\nI won’t lie to comfort you: the risk scares me too, and your doubts prove you still see the danger clearly instead of fooling yourself. Whatever comes next, promise we won’t let impatience push us if a single detail feels wrong. We look at what is real when the moment comes.\n\nYours always,\n{{playerName}}`,
      de: `Meine liebste Anna,\n\nich will dir nichts vormachen: Die Gefahr macht auch mir Angst, und deine Zweifel zeigen, dass du klar siehst. Was auch kommt – wir lassen uns nicht von Ungeduld treiben, wenn etwas nicht stimmt. Wir prüfen genau, ob der Augenblick wirklich trägt.\n\nImmer dein\n{{playerName}}`,
    },
    direction: 'outgoing',
    read: true,
    topic: 'high_wire',
  },
  anna_zipline_6: {
    id: 'anna_zipline_6',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-10-18',
    postmark: {
      en: 'Unsealed slip via trusted parish relay',
      de: 'Vertraulicher Zettel über Gemeindehände',
    },
    subject: {
      en: 'The chance is becoming real',
      de: 'Die Gelegenheit wird greifbar',
    },
    body: {
      en: `My dearest {{playerName}},\n\nI am writing with cold fingers and a racing heart. Over the last week, the last missing pieces actually fell into place: an empty upper loft on the western bank whose courtyard nobody locks cleanly, heavy line and harness gear tucked safely in a canvas roll, and a quiet gap between patrol rounds just before midnight.\n\nIf I set the final preparations in motion now—arranging the western room and passing exact timing through Aunt Hannelore’s hands—there is a real window before November frost makes slate roofs impassable. Yet before I ask anyone on either side to commit to that night, the choice belongs to both of us. Tell me cleanly: do you want me to make this zipline crossing ready for you, or do you want us to say no and close this door?\n\nWith all my love,\nAnna`,
      de: `Mein liebster {{playerName}},\n\nich schreibe dir mit kalten Fingern und klopfendem Herzen. In den letzten Tagen haben sich die letzten Stücke tatsächlich gefügt: ein verlassener oberer Speicherraum auf der westlichen Seite, stabiles Seil- und Gurtzeug sicher verpackt, und eine stille Pause zwischen den späten Streifen kurz vor Mitternacht.\n\nWenn ich jetzt die letzten Schritte einleite und über Tante Hannelore die genaue Verabredung weitergebe, öffnet sich noch vor dem ersten Frost eine echte Gelegenheit. Bevor ich aber alles unumkehrbar vorbereite, gehört die Entscheidung uns beiden. Sag es mir ganz offen: Soll ich diese Überquerung per Seilbahn für dich vorbereiten – oder sollen wir Nein sagen und diesen Weg abschließen?\n\nIn tiefer Liebe,\nAnna`,
    },
    direction: 'incoming',
    read: false,
  },
  player_zipline_l6_accept: {
    id: 'player_zipline_l6_accept',
    sender: { en: '{{playerName}}', de: '{{playerName}}' },
    recipient: { en: 'Anna Müller (via Aunt Hannelore)', de: 'Anna Müller (über Tante Hannelore)' },
    date: '1961-10-18',
    postmark: {
      en: 'Hand-carried via trusted relay',
      de: 'Privat über Boten weitergegeben',
    },
    subject: {
      en: 'Prepare it—I will meet you on the wire',
      de: 'Bereite es vor – ich komme über das Seil zu dir',
    },
    body: {
      en: `My dearest Anna,\n\nSet it in motion. Every street here is hardening by the week, and I will not watch winter bury our only window. Prepare your side carefully, keep to every safety signal we agree on, and send word as soon as the night is fixed. I am coming across to you.\n\nYours always,\n{{playerName}}`,
      de: `Meine liebste Anna,\n\nbereite es vor. Jede Straße hier wird Woche für Woche dichter, und ich lasse nicht zu, dass der Winter unsere Chance begräbt. Richte deine Seite behutsam ein, achte auf jedes abgesprochene Zeichen und schreib mir, sobald alles bereit ist. Ich komme zu dir hinüber.\n\nImmer dein\n{{playerName}}`,
    },
    direction: 'outgoing',
    read: true,
    topic: 'high_wire',
  },
  player_zipline_l6_decline: {
    id: 'player_zipline_l6_decline',
    sender: { en: '{{playerName}}', de: '{{playerName}}' },
    recipient: { en: 'Anna Müller (via Aunt Hannelore)', de: 'Anna Müller (über Tante Hannelore)' },
    date: '1961-10-18',
    postmark: {
      en: 'Hand-carried via trusted relay',
      de: 'Privat über Boten weitergegeben',
    },
    subject: {
      en: 'No—close this plan for good',
      de: 'Nein – lass uns diesen Plan endgültig beenden',
    },
    body: {
      en: `My dearest Anna,\n\nThank you for pouring so much courage and thought into trying to reach me—I will never forget what you did. Yet now that it stands before us for real, I cannot take this leap or ask you to wait beside a dark rooftop in the cold. Put the gear away, stay safe in Charlottenburg, and close this door completely. We will find another way—or endure until we can.\n\nForever yours,\n{{playerName}}`,
      de: `Meine liebste Anna,\n\ndanke für all deinen Mut und all die Mühe, die du hineingelegt hast – das vergesse ich dir nie. Doch jetzt, wo es unmittelbar bevorsteht, kann ich diesen Sprung nicht wagen und will dich nicht nachts auf ein kaltes Dach ziehen. Räum alles weg und schließ diesen Plan endgültig ab. Wir finden einen anderen Weg oder halten stand.\n\nAuf immer dein\n{{playerName}}`,
    },
    direction: 'outgoing',
    read: true,
    topic: 'high_wire',
  },
  anna_zipline_7: {
    id: 'anna_zipline_7',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-10-23',
    postmark: {
      en: 'Final unsealed slip via Aunt Hannelore',
      de: 'Letzter Zettel über Tante Hannelore',
    },
    subject: {
      en: 'Everything is ready—until I see your face',
      de: 'Alles ist bereit – bis ich dich wiedersehe',
    },
    body: {
      en: `My dearest {{playerName}},\n\nEverything on the western side is quietly in place. My hands haven’t stopped shaking since I tied the canvas strap shut—half terrified, half so relieved I could laugh out loud in the middle of Savignyplatz.\n\nRemember two years ago when we promised we’d still argue over which bakery makes better Streuselkuchen when we’re old? Tomorrow or the night after, when the city pauses and you step toward that gable, wait for my pocket lamp’s two slow flashes before anything else. No shortcuts, no blind haste. I will be standing right there across the water waiting to pull you onto solid ground.\n\nUntil we walk down Kantstraße side by side,\nAnna`,
      de: `Mein liebster {{playerName}},\n\nauf der westlichen Seite ist alles still vorbereitet. Meine Hände zittern seit gestern vor Aufregung – halb vor Angst, halb vor solcher Erleichterung, dass ich mitten auf dem Savignyplatz beinahe laut gelacht hätte.\n\nWeißt du noch, wie wir vor zwei Jahren versprachen, noch als alte Leute über den besten Streuselkuchen zu streiten? Wenn du bei Einbruch der Nacht hinaufsteigst, warte auf meine zwei ruhigen Lichtzeichen, bevor du einen Schritt tust. Keine Hast, kein blindes Risiko. Ich stehe genau gegenüber bereit, um dich auf sicheren Boden zu ziehen.\n\nBis wir Seite an Seite die Kantstraße entlanggehen,\nAnna`,
    },
    direction: 'incoming',
    read: false,
  },

  // =========================================================================
  // TUNNEL ESCAPE CAMPAIGN — ANNA CORRESPONDENCE
  // =========================================================================
  player_tunnel_friedrich: {
    id: 'player_tunnel_friedrich',
    sender: { en: '{{playerName}}', de: '{{playerName}}' },
    recipient: { en: 'Anna Müller (via Charlottenburg)', de: 'Anna Müller (nach Charlottenburg)' },
    date: '1961-09-06',
    postmark: {
      en: 'Mailed from Prenzlauer Berg',
      de: 'Aufgegeben in Prenzlauer Berg',
    },
    subject: {
      en: 'An ordinary acquaintance at the corner pub',
      de: 'Ein stiller Bekannter aus der Eckkneipe',
    },
    body: {
      en: `Dearest Anna,\n\nBetween depot shifts I struck up a quiet conversation at Zur Eckkneipe with a heating fitter named Friedrich—about thirty-three, married, with two small children at home. He does not speak loosely like half the regulars at the bar, yet talking about ordinary things—fixing stoves, winter coats, how quiet the streets get after nine—made the evening feel almost human again.\n\nHold on to your warm sweater at Ursula’s, and write when you can.\n\nYours,\n{{playerName}}`,
      de: `Liebste Anna,\n\nzwischen den Schichten bin ich in der Eckkneipe mit einem Heizungsmonteur namens Friedrich ins Gespräch gekommen – Anfang dreißig, verheiratet, zwei kleine Kinder zu Hause. Er redet nicht leichtfertig wie manche am Tresen, aber über ganz alltägliche Dinge zu sprechen tat einfach gut.\n\nHalt dich warm bei Ursula und schreib, sobald du kannst.\n\nDein\n{{playerName}}`,
    },
    direction: 'outgoing',
    read: true,
    topic: 'tunnel_arc',
  },
  anna_tunnel_friedrich_reply: {
    id: 'anna_tunnel_friedrich_reply',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-09-09',
    postmark: {
      en: 'Relayed via Potsdam',
      de: 'Über Potsdam weitergereicht',
    },
    subject: {
      en: 'I am glad you have decent company',
      de: 'Ich bin froh über einen ruhigen Gesprächspartner',
    },
    body: {
      en: `My dearest {{playerName}},\n\nI was genuinely relieved reading that you met someone steady and ordinary to talk with after work. These weeks would wear anyone down in an empty room. A man with small children of his own usually knows better than to play games with careless talk—just stay gentle and patient, and remember how often you and I laughed over nothing in particular before August.\n\nUrsula sends regards, and I keep your pocket comb beside my mirror just to remind myself you’re only across town.\n\nAlways yours,\nAnna`,
      de: `Mein liebster {{playerName}},\n\nich war richtig erleichtert zu lesen, dass du nach der Arbeit einen ruhigen, verlässlichen Menschen gefunden hast. Ein Mann mit eigener Familie weiß meist, was Verantwortung heißt. Bleib behutsam, hab Geduld und denk daran, wie wir noch im Sommer über Kleinigkeiten gelacht haben.\n\nUrsula lässt grüßen, und ich denke jeden Abend an dich.\n\nImmer deine\nAnna`,
    },
    direction: 'incoming',
    read: false,
  },
  player_tunnel_opportunity: {
    id: 'player_tunnel_opportunity',
    sender: { en: '{{playerName}}', de: '{{playerName}}' },
    recipient: { en: 'Anna Müller (via Charlottenburg)', de: 'Anna Müller (nach Charlottenburg)' },
    date: '1961-09-18',
    postmark: {
      en: 'Carefully worded envelope from Prenzlauer Berg',
      de: 'Behutsamer Brief aus Prenzlauer Berg',
    },
    subject: {
      en: 'A faint hope whispered between friends',
      de: 'Eine leise Hoffnung unter Vertrauten',
    },
    body: {
      en: `My dearest Anna,\n\nI have to write sparingly so no postal clerk finds anything out of place, yet my quiet friend spoke carefully with me tonight. He hinted that certain people on the western side have not forgotten how to reach across quietly—from below the pavement, where no searchlight reaches. Nothing is fixed, and I promised complete discretion. Still, for the first time in weeks I feel my pulse steadier.\n\nPlease don’t ask details in ordinary mail. Just know I am thinking of you every hour.\n\nYours always,\n{{playerName}}`,
      de: `Meine liebste Anna,\n\nich muss vorsichtig schreiben, doch mein stiller Freund hat heute Abend behutsam ein Wort fallen lassen: Auf westlicher Seite gebe es Menschen, die an einem stillen Weg unter dem Pflaster entlang arbeiten. Noch steht nichts fest, und ich habe strengstes Schweigen versprochen. Aber zum ersten Mal seit Wochen schlägt mein Herz ruhiger.\n\nFrag bitte in normalen Briefen nach nichts Konkretem. Denk nur daran, dass du mir alles bedeutest.\n\nImmer dein\n{{playerName}}`,
    },
    direction: 'outgoing',
    read: true,
    topic: 'tunnel_arc',
  },
  anna_tunnel_opportunity_reply: {
    id: 'anna_tunnel_opportunity_reply',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-09-21',
    postmark: {
      en: 'Relayed via Potsdam cousin',
      de: 'Über Potsdamer Verwandte weitergereicht',
    },
    subject: {
      en: 'Careful, please—my chest tightened reading that',
      de: 'Bitte sei vorsichtig – mir blieb fast die Luft weg',
    },
    body: {
      en: `Dearest {{playerName}},\n\nI read between your lines three times before laying the sheet down on Ursula’s kitchen table. Part of me wanted to cheer out loud right there in the room—and the other half went stone cold thinking of damp earth and patrols above the street.\n\nRemember what you promised me on August 27: do not rush into anything half-built with people you barely know. Wait until you know for certain who stands behind it and whether your friend truly trusts them with his own family.\n\nWith all my love,\nAnna`,
      de: `Liebster {{playerName}},\n\nich habe deine Zeilen dreimal zwischen den Worten gelesen. Ein Teil von mir wollte vor Hoffnung aufspringen – und dem anderen wurde kalt bei dem Gedanken an dunkle Erde und Streifen über der Straße.\n\nVergiss nicht, was wir uns am 27. August versprochen haben: Geh nichts Halbes mit Fremden ein. Warte, bis du genau weißt, wer dahintersteht und ob dein Freund ihm seine eigene Familie anvertraut.\n\nIn tiefer Liebe,\nAnna`,
    },
    direction: 'incoming',
    read: false,
  },
  player_tunnel_michael: {
    id: 'player_tunnel_michael',
    sender: { en: '{{playerName}}', de: '{{playerName}}' },
    recipient: { en: 'Anna Müller (via Charlottenburg)', de: 'Anna Müller (nach Charlottenburg)' },
    date: '1961-09-25',
    postmark: {
      en: 'Private note via parish/relay channel',
      de: 'Vertraulicher Brief über Privatweg',
    },
    subject: {
      en: 'It is his own brother waiting in Wedding',
      de: 'Es ist sein eigener Bruder im Westen',
    },
    body: {
      en: `My dearest Anna,\n\nI learned the truth tonight: Friedrich’s younger brother Michael lives in Wedding and is helping organize the passage specifically to bring Friedrich, his wife, and their two children across. Because of the trust between us, Friedrich offered me a place alongside them when the day comes—and I accepted.\n\nNow comes the hardest part: waiting silently while weeks go by and messages arrive only in drips and starts. Hold on to our old promise—soon, maybe sooner than winter, I hope to walk up to Savignyplatz myself.\n\nYours forever,\n{{playerName}}`,
      de: `Meine liebste Anna,\n\nheute habe ich die ganze Wahrheit erfahren: Friedrichs Bruder Michael lebt im Wedding und koordiniert den Weg von westlicher Seite aus, um Friedrich, seine Frau und die Kinder herüberzuholen. Weil er mir vertraut, hat Friedrich mir einen Platz an ihrer Seite angeboten – und ich habe zugesagt.\n\nJetzt beginnt das Schwerste: Wochen still abwarten, während Nachrichten nur unregelmäßig kommen. Halt an unserem Versprechen fest – bald hoffe ich, selbst vor deiner Tür zu stehen.\n\nAuf immer dein\n{{playerName}}`,
    },
    direction: 'outgoing',
    read: true,
    topic: 'tunnel_arc',
  },
  anna_tunnel_michael_reply: {
    id: 'anna_tunnel_michael_reply',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-09-28',
    postmark: {
      en: 'Hand-carried slip via Potsdam',
      de: 'Vertraulicher Zettel über Potsdam',
    },
    subject: {
      en: 'Excited and terrified all at once',
      de: 'Glücklich und voller Angst zugleich',
    },
    body: {
      en: `My dearest {{playerName}},\n\nKnowing a brother is waiting for his own family on this side changes how real this feels—and yet my hands have barely stopped shaking since your letter came. Every evening I picture you underground, and I whisper the same prayer twice: once that the earth holds steady, and once that no careless word reaches a street patrol.\n\nKeep living normally in Dunckerstraße, don’t draw attention, and remember our afternoon at Müggelsee when you promised you’d never run blindly without thinking of me waiting here. I am waiting—every single day.\n\nWith all my heart,\nAnna`,
      de: `Mein liebster {{playerName}},\n\nzu wissen, dass ein Bruder auf unserer Seite auf seine eigene Familie wartet, macht alles so greifbar – und doch zittern mir die Hände. Jeden Abend stelle ich mir vor, wie ihr dort unten wartet, und hoffe, dass kein unbedachtes Wort nach oben dringt.\n\nLeb deinen Alltag ganz normal weiter, fall nicht auf und denk an unseren Nachmittag am Müggelsee, als du mir ruhige Besonnenheit versprochen hast. Ich warte jeden einzelnen Tag auf dich.\n\nVon ganzem Herzen,\nAnna`,
    },
    direction: 'incoming',
    read: false,
  },
  player_tunnel_waiting: {
    id: 'player_tunnel_waiting',
    sender: { en: '{{playerName}}', de: '{{playerName}}' },
    recipient: { en: 'Anna Müller (via Charlottenburg)', de: 'Anna Müller (nach Charlottenburg)' },
    date: '1961-10-08',
    postmark: {
      en: 'Relayed via Potsdam',
      de: 'Über Potsdam weitergereicht',
    },
    subject: {
      en: 'Days of silence and waiting together',
      de: 'Stille Tage und geduldiges Warten',
    },
    body: {
      en: `Dearest Anna,\n\nDays pass without a single word from Wedding, and then a brief note warns of groundwater or patrol delays. Seeing Friedrich come home tired from his regular shift, tuck his children into bed, and wait quietly without losing his temper teaches me what patience really costs. I miss sitting across from you over real coffee more than I can put onto paper.\n\nWait steadily with me just a little longer.\n\n{{playerName}}`,
      de: `Liebste Anna,\n\nmanchmal vergehen Tage ohne ein Wort aus dem Wedding, dann kommt nur ein kurzer Hinweis auf Verzögerungen. Zu sehen, wie Friedrich abends müde von der Arbeit kommt, seine Kinder ins Bett bringt und trotzdem ruhig bleibt, gibt mir Kraft. Ich vermisse dich mehr, als ich schreiben kann.\n\nHalt noch ein wenig mit mir durch.\n\n{{playerName}}`,
    },
    direction: 'outgoing',
    read: true,
    topic: 'tunnel_arc',
  },
  anna_tunnel_waiting_reply: {
    id: 'anna_tunnel_waiting_reply',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-10-11',
    postmark: {
      en: 'Relayed via Potsdam',
      de: 'Über Potsdam weitergereicht',
    },
    subject: {
      en: 'Do not lose heart during the quiet days',
      de: 'Verlier in den stillen Tagen nicht den Mut',
    },
    body: {
      en: `My dearest {{playerName}},\n\nSilence always feels loudest when you are waiting for someone else’s knock. Remember two winters ago when the Köpenick train froze in the sleet and we stood stamping our feet under one scarf for forty minutes laughing at each other’s red noses? We have waited together before, and we know how to stay calm when the clock drags.\n\nKeep your head down, look out for Friedrich’s little ones as well as yourself, and trust that I haven’t moved an inch from your side.\n\nYours forever,\nAnna`,
      de: `Mein liebster {{playerName}},\n\nStille wirkt immer dann am schwersten, wenn man auf ein Zeichen wartet. Weißt du noch vor zwei Wintern, als die Bahn in Köpenick einfror und wir vierzig Minuten unter einem Schal standen? Wir haben schon früher gewartet und können ruhig bleiben.\n\nAchte gut auf dich und auf Friedrichs Familie. Ich stehe keinen Schritt von deiner Seite.\n\nAuf immer deine\nAnna`,
    },
    direction: 'incoming',
    read: false,
  },
  player_tunnel_final: {
    id: 'player_tunnel_final',
    sender: { en: '{{playerName}}', de: '{{playerName}}' },
    recipient: { en: 'Anna Müller (via Charlottenburg)', de: 'Anna Müller (nach Charlottenburg)' },
    date: '1961-10-20',
    postmark: {
      en: 'Tucked quietly into private parcel post',
      de: 'Still in ein Privatpäckchen gelegt',
    },
    subject: {
      en: 'Keep the kettle on—one quiet word before night',
      de: 'Stell die Teekanne bereit – ein leises Wort vor der Nacht',
    },
    body: {
      en: `My Anna,\n\nIf all goes well, this will be the last folded sheet I send across the sector. Michael’s word came through—only one night, and then we try together. Whatever happens before morning, remember I walked into that dark room thinking of your smile at Müggelsee and every letter you sent me since August.\n\nWait for a knock in Charlottenburg.\n\nAlways yours,\n{{playerName}}`,
      de: `Meine Anna,\n\nwenn alles gut geht, ist dies der letzte Zettel, den ich über die Grenze schicke. Michaels Wort ist da – eine einzige Nacht, und wir versuchen es gemeinsam. Was auch geschieht: Ich gehe mit dem Gedanken an dich und an unseren Sommer am Müggelsee.\n\nWarte auf ein Klopfen in Charlottenburg.\n\nImmer dein\n{{playerName}}`,
    },
    direction: 'outgoing',
    read: true,
    topic: 'tunnel_arc',
  },
  ...CORRESPONDENCE_LETTER_TEMPLATES,
};

export const JOURNAL_TEMPLATES: Record<
  string,
  Omit<JournalEntry, 'date' | 'timePeriod'>
> = {
  border_closed: {
    id: 'border_closed',
    category: 'historical',
    epistemicStatus: 'confirmed',
    title: {
      en: 'August 13 Border Closure',
      de: 'Abriegelung seit dem 13. August',
    },
    body: {
      en: 'Since August 13, 1961, S-Bahn trains terminate before the sector line. Armed patrols and bricklayers are replacing temporary barbed wire with permanent masonry.',
      de: 'Seit dem 13. August 1961 enden die S-Bahnen vor der Sektorengrenze. Bewaffnete Streifen und Maurer ersetzen den Stacheldraht zunehmend durch Ziegelwände.',
    },
  },
  postal_scrutiny: {
    id: 'postal_scrutiny',
    category: 'historical',
    epistemicStatus: 'confirmed',
    title: {
      en: 'Postal Delays & Inspections',
      de: 'Postkontrollen nach West-Berlin',
    },
    body: {
      en: 'Direct mail between East and West Berlin is delayed and often inspected. Plain, everyday phrasing is less likely to attract notice from postal censors.',
      de: 'Post zwischen Ost- und West-Berlin wird verzögert und häufig geprüft. Unauffällige, alltägliche Formulierungen wecken weniger Misstrauen.',
    },
  },
  bernauer_walling: {
    id: 'bernauer_walling',
    category: 'historical',
    epistemicStatus: 'confirmed',
    title: {
      en: 'Bernauer Straße Brick-Ups',
      de: 'Zugemauerte Häuser an der Bernauer Straße',
    },
    body: {
      en: 'At Bernauer Straße, apartment facades stand in the Soviet sector while the sidewalk lies in the French sector. Ground-floor windows and doors are being bricked shut under guard.',
      de: 'An der Bernauer Straße gehören die Hausfassaden zum sowjetischen Sektor, der Gehweg jedoch zum französischen. Erdgeschossfenster und Eingänge werden unter Bewachung zugemauert.',
    },
  },
  september_border_order: {
    id: 'september_border_order',
    category: 'historical',
    epistemicStatus: 'confirmed',
    title: {
      en: 'Tightened Border Zone Directives',
      de: 'Verschärfte Anordnungen im Grenzgebiet',
    },
    body: {
      en: 'Late August and early September radio announcements reinforce that lingering near sector streets without residency or work authorization carries strict penalties.',
      de: 'Bekanntmachungen Ende August und Anfang September betonen, dass der Aufenthalt nahe den Grenzstraßen ohne Wohn- oder Arbeitsnachweis streng geahndet wird.',
    },
  },
  warden_pattern: {
    id: 'warden_pattern',
    category: 'observation',
    epistemicStatus: 'personal',
    title: {
      en: 'Warden Böttcher Keeps Score',
      de: 'Hausbuchführer Böttcher führt Buch',
    },
    body: {
      en: 'Herr Böttcher watches shift attendance and late-night arrivals. One excuse passes, but repeated irregularities accumulate in his block ledger.',
      de: 'Herr Böttcher achtet auf Fehlschichten und späte Heimkehr. Eine Ausrede geht durch, doch Wiederholungen sammeln sich im Hausbuch.',
    },
  },
  decision_work_cover: {
    id: 'decision_work_cover',
    category: 'decision',
    epistemicStatus: 'personal',
    title: {
      en: 'Keeping Steady Work at Treptow',
      de: 'Regelmäßige Arbeit im Werk Treptow',
    },
    body: {
      en: 'Decided to maintain normal attendance at the electrical depot so foreman Krause and the building warden have no reason to single you out.',
      de: 'Beschlossen, die Schichten im Elektro-Werk ordentlich einzuhalten, damit Meister Krause und der Hausbuchführer keinen Anlass für Meldungen haben.',
    },
  },
  rumor_teltow_barges: {
    id: 'rumor_teltow_barges',
    category: 'rumor',
    epistemicStatus: 'rumor',
    title: {
      en: 'Rumor: Coal Barges & River Patrols',
      de: 'Gerücht: Kohlenkähne und Flussstreifen',
    },
    body: {
      en: 'A regular at Zur Eckkneipe claimed coal barges along the Spree still pass through locks near Osthafen, though nobody at the table could say how tightly the hulls are searched.',
      de: 'Ein Stammgast in der Eckkneipe behauptete, Kohlenkähne auf der Spree passierten noch Schleusen am Osthafen – niemand am Tisch wusste jedoch, wie streng kontrolliert wird.',
    },
  },
  rumor_church_parcels: {
    id: 'rumor_church_parcels',
    category: 'rumor',
    epistemicStatus: 'rumor',
    title: {
      en: 'Rumor: Parish Mail Relays via Brandenburg',
      de: 'Gerücht: Kirchliche Postwege über Brandenburg',
    },
    body: {
      en: 'Sabine heard from an older seamstress that parish volunteers in outer Brandenburg sometimes carry unsealed family notes, though strangers are turned away.',
      de: 'Sabine hörte von einer älteren Näherin, dass Gemeindehelfer im Umland gelegentlich offene Familiengrüße mitnehmen – Fremde würden allerdings abgewiesen.',
    },
  },
  dieter_utility_lead: {
    id: 'dieter_utility_lead',
    category: 'rumor',
    epistemicStatus: 'rumor',
    title: {
      en: 'Mention of Old Municipal Conduits',
      de: 'Hinweis auf alte Versorgungsschächte',
    },
    body: {
      en: 'Dieter and Klara heard that pre-war drainage and cable conduits beneath Mitte still cross old sector boundaries, though grates are being welded shut week by week.',
      de: 'Dieter und Klara wissen von Vorkriegs-Versorgungsschächten unter Mitte, die alte Sektorengrenzen queren – Gitter würden jedoch Woche für Woche verschweißt.',
    },
  },
  klara_forged_lead: {
    id: 'klara_forged_lead',
    category: 'rumor',
    epistemicStatus: 'rumor',
    title: {
      en: 'Bookbinder Contact Near Alexanderplatz',
      de: 'Kontakt beim Buchbinder am Alexanderplatz',
    },
    body: {
      en: 'Klara mentioned a quiet bookbinder near Alexanderplatz who once handled pre-closure student travel papers—unverified and dangerous if authorities are watching.',
      de: 'Klara erwähnte einen stillen Buchbinder am Alexanderplatz, der früher Studenten-Reisepapiere kannte – unbestätigt und gefährlich bei erhöhter Kontrolle.',
    },
  },
  canal_patrol_timing: {
    id: 'canal_patrol_timing',
    category: 'observation',
    epistemicStatus: 'personal',
    title: {
      en: 'Canal Patrol Intervals',
      de: 'Streifenintervalle am Kanal',
    },
    body: {
      en: 'Observed along the Treptow embankment: two-man patrols pass roughly every twenty-five minutes after 22:00, pausing beneath the bridge lamps.',
      de: 'Selbst beobachtet am Treptower Uferweg: Nach 22:00 Uhr zieht etwa alle fünfundzwanzig Minuten eine Zweierstreife unter den Brückenlampen vorbei.',
    },
  },
  event_rent_paid: {
    id: 'event_rent_paid',
    category: 'event',
    epistemicStatus: 'personal',
    title: {
      en: 'September Rent Settled',
      de: 'Septembermiete bezahlt',
    },
    body: {
      en: 'Paid 32.00 DM-Ost for September rent in Dunckerstraße and got the receipt stamped in your tenancy book.',
      de: '32,00 DM-Ost Miete für September in der Dunckerstraße bezahlt und die Quittung ins Mietbuch eintragen lassen.',
    },
  },
  event_authority_visit: {
    id: 'event_authority_visit',
    category: 'event',
    epistemicStatus: 'personal',
    title: {
      en: 'Daytime Police & Warden Inquiry',
      de: 'Befragung durch Hausbuchführer und Volkspolizei',
    },
    body: {
      en: 'Repeated work absences and irregular hours prompted Herr Böttcher and a patrolman to inspect your Personalausweis and question your schedule at the door.',
      de: 'Wiederholte Fehlschichten und unregelmäßige Zeiten führten dazu, dass Herr Böttcher mit einem Volkspolizisten an der Tür deinen Ausweis prüfte.',
    },
  },
  correspondence_delay: {
    id: 'correspondence_delay',
    category: 'correspondence',
    epistemicStatus: 'personal',
    title: {
      en: 'Postal Delays & Silent Days',
      de: 'Postverzögerungen & stille Tage',
    },
    body: {
      en: 'Letters across Berlin now take days—sometimes nearly a week—to arrive via sorting sacks and Potsdam relays. Silence can breed worry on both sides unless reassurance arrives.',
      de: 'Briefe durch Berlin brauchen nun Tage – manchmal fast eine Woche – über Postsäcke und Potsdamer Umwege. Langes Schweigen nährt auf beiden Seiten die Sorge.',
    },
  },
  hist_sept5_evictions: {
    id: 'hist_sept5_evictions',
    category: 'historical',
    epistemicStatus: 'confirmed',
    title: {
      en: 'Border-Street Evictions (Bernauer & Harzer Straße)',
      de: 'Zwangsräumungen an den Grenzstraßen',
    },
    body: {
      en: 'Historical event (Sept 1961): East German authorities begin forcibly evacuating residents from frontier apartment buildings along Bernauer Straße and Harzer Straße and bricking up upper-story windows.',
      de: 'Zeitgeschichte (Sept. 1961): Die Behörden beginnen mit Zwangsräumungen in Grenzhäusern an der Bernauer und Harzer Straße und mauern auch obere Fenster zu.',
    },
  },
  hist_sept20_defense_law: {
    id: 'hist_sept20_defense_law',
    category: 'historical',
    epistemicStatus: 'confirmed',
    title: {
      en: 'GDR Defense Law (Verteidigungsgesetz)',
      de: 'Verabschiedung des Verteidigungsgesetzes',
    },
    body: {
      en: 'Historical event (Sept 20, 1961): The Volkskammer passes the Defense Law granting sweeping mobilization and internal security powers; armed patrols tighten around rail yards, canals, and workplaces.',
      de: 'Zeitgeschichte (20. Sept. 1961): Die Volkskammer beschließt das Verteidigungsgesetz; Kontrollen an Bahnanlagen, Kanälen und in Betrieben werden weiter verschärft.',
    },
  },
  hist_oct03_hardening: {
    id: 'hist_oct03_hardening',
    category: 'historical',
    epistemicStatus: 'confirmed',
    title: {
      en: 'Concrete Barriers & Tightened River Locks',
      de: 'Betonplatten & verschärfte Schleusenkontrollen',
    },
    body: {
      en: 'Historical event (Oct 1961): Hollow concrete slabs and anti-vehicle obstacles replace early wire fences across Berlin; border guards reinforce checkpoints and river patrols.',
      de: 'Zeitgeschichte (Okt. 1961): Betonplatten und Panzersperren ersetzen vielerorts den frühen Stacheldraht; Kontrollpunkte und Flussstreifen werden verstärkt.',
    },
  },
  hist_oct27_standoff: {
    id: 'hist_oct27_standoff',
    category: 'historical',
    epistemicStatus: 'confirmed',
    title: {
      en: 'Two Months & The Checkpoint Charlie Standoff',
      de: 'Zwei Monate & Konfrontation am Checkpoint Charlie',
    },
    body: {
      en: 'Historical event (Oct 27, 1961): American and Soviet tanks face each other barrel-to-barrel at Checkpoint Charlie on Friedrichstraße. Across East Berlin, it becomes painfully clear the division of the city is no temporary crisis.',
      de: 'Zeitgeschichte (27. Okt. 1961): Amerikanische und sowjetische Panzer stehen sich am Checkpoint Charlie gegenüber. In ganz Ost-Berlin wird unübersehbar, dass die Teilung kein kurzer Ausnahmezustand bleibt.',
    },
  },
  route_e_patience_chosen: {
    id: 'route_e_patience_chosen',
    category: 'decision',
    epistemicStatus: 'personal',
    title: {
      en: 'Decision: Die Geduld — Waiting Out History',
      de: 'Entschluss: Die Geduld – Ausharren und Warten',
    },
    body: {
      en: 'At the two-month turning point on October 27, 1961, you deliberately decided against risking a border crossing, choosing instead to endure, keep your head down, and hold faith until history opens the street again.',
      de: 'Am Wendepunkt des 27. Oktober 1961 hast du dich bewusst gegen das tödliche Risiko einer Flucht entschieden und gewählt auszuharren, bis sich eines Tages ein Wandel vollzieht.',
    },
  },
  camp_a_committed: {
    id: 'camp_a_committed',
    category: 'decision',
    epistemicStatus: 'personal',
    title: {
      en: 'Campaign Decision: Über die Mauer',
      de: 'Entschluss: Über die Mauer',
    },
    body: {
      en: 'Committed to attempting the northern boundary crossing (“Über die Mauer”) along the Pankow freight line.',
      de: 'Entschlossen, nachts den Übergang „Über die Mauer“ am nördlichen Gütergleis bei Pankow zu wagen.',
    },
  },
  hist_conrad_schumann: {
    id: 'hist_conrad_schumann',
    category: 'historical',
    epistemicStatus: 'confirmed',
    title: {
      en: 'Historical Event: Conrad Schumann (August 15, 1961)',
      de: 'Zeitgeschichte: Conrad Schumann (15. August 1961)',
    },
    body: {
      en: 'Confirmed historical event: On August 15, 1961, nineteen-year-old East German border guard Conrad Schumann crossed into West Berlin at Ruppiner / Bernauer Straße. Brief West Berlin radio reports keep the image alive across both sectors.',
      de: 'Gesicherte Zeitgeschichte: Am 15. August 1961 flüchtete der neunzehnjährige Bereitschaftspolizist Conrad Schumann an der Ruppiner / Bernauer Straße nach West-Berlin. Kurze Meldungen im West-Berliner Rundfunk halten das Ereignis wach.',
    },
  },
  thought_schumann_possibility: {
    id: 'thought_schumann_possibility',
    category: 'observation',
    epistemicStatus: 'personal',
    title: {
      en: 'Private Reflection After the Radio Report',
      de: 'Stiller Gedanke nach der Rundfunkmeldung',
    },
    body: {
      en: 'Personal note: Hearing that a border guard stepped over the wire on August 15 leaves you quietly wondering whether crossing to reach Anna is still conceivable before permanent walls finish.',
      de: 'Persönliche Notiz: Die Meldung über den Grenzposten vom 15. August weckt den stillen Gedanken, ob eine Flucht zu Anna noch möglich sein könnte, bevor alles vermauert ist.',
    },
  },
  klaus_friendship_journal: {
    id: 'klaus_friendship_journal',
    category: 'contact',
    epistemicStatus: 'personal',
    title: {
      en: 'A Closer Friendship With Klaus Richter',
      de: 'Vertrauen mit Klaus Richter',
    },
    body: {
      en: 'Fictional personal record: After shifts at Treptow, talking football and neighborhood news with Klaus at Café am Senefelderplatz has grown into genuine friendship.',
      de: 'Fiktiver Eintrag: Nach der Schicht im Werk Treptow ist aus Gesprächen über Fußball und den Kiez im Café am Senefelderplatz mit Klaus echte Freundschaft geworden.',
    },
  },
  klaus_shared_motivation_journal: {
    id: 'klaus_shared_motivation_journal',
    category: 'contact',
    epistemicStatus: 'personal',
    title: {
      en: 'Klaus’s Honest Confession at the Café',
      de: 'Klaus’ ehrliches Geständnis im Café',
    },
    body: {
      en: 'Fictional personal record: In quiet trust, Klaus Richter admitted he has seriously considered leaving East Berlin himself—not out of intrigue, simply longing for an open future.',
      de: 'Fiktiver Eintrag: Im Vertrauen gestand Klaus Richter, dass er selbst ernsthaft daran gedacht hat, Ost-Berlin zu verlassen – ehrlich und ohne Hintergedanken.',
    },
  },
  klaus_pact_journal: {
    id: 'klaus_pact_journal',
    category: 'decision',
    epistemicStatus: 'personal',
    title: {
      en: 'Considering an Attempt With Klaus',
      de: 'Gemeinsame Überlegung mit Klaus',
    },
    body: {
      en: 'Fictional decision: You and Klaus agreed to consider crossing north of Prenzlauer Berg together if the border stays shut through autumn, though Klaus’s nerves are visibly frayed.',
      de: 'Fiktiver Entschluss: Du und Klaus habt erwogen, gemeinsam im Norden über die Grenze zu gehen, falls alles verschlossen bleibt – auch wenn Klaus sichtlich nervös ist.',
    },
  },
  klaus_meeting_backed_out: {
    id: 'klaus_meeting_backed_out',
    category: 'event',
    epistemicStatus: 'personal',
    title: {
      en: 'At the Meeting Place: Klaus Turned Back',
      de: 'Am Treffpunkt: Klaus konnte nicht gehen',
    },
    body: {
      en: 'Fictional event: At the dark meeting place near the Pankow tracks, Klaus Richter was overcome by doubt and fear of leaving everything behind. He apologized and walked back toward Prenzlauer Berg.',
      de: 'Fiktives Ereignis: Am dunklen Treffpunkt nahe den Pankower Gleisen verließen Klaus Richter Mut und Gewissheit. Er entschuldigte sich und kehrte um.',
    },
  },
  klaus_attempt_abandoned: {
    id: 'klaus_attempt_abandoned',
    category: 'decision',
    epistemicStatus: 'personal',
    title: {
      en: 'Stepping Back From the Wire',
      de: 'Abbruch am Treffpunkt',
    },
    body: {
      en: 'Fictional decision: After Klaus turned back at the meeting place, you chose to abandon the crossing attempt and return to ordinary life in East Berlin.',
      de: 'Fiktiver Entschluss: Nachdem Klaus am Treffpunkt umkehrte, hast du den Fluchtversuch abgebrochen und bist in den Alltag nach Ost-Berlin zurückgekehrt.',
    },
  },
  camp_b_committed: {
    id: 'camp_b_committed',
    category: 'decision',
    epistemicStatus: 'personal',
    title: {
      en: 'Campaign Decision: Im Kofferraum',
      de: 'Entschluss: Im Kofferraum',
    },
    body: {
      en: 'Committed to the concealed vehicle crossing arranged after weeks of uncertainty through Thomas Berger.',
      de: 'Entschlossen, den nach ungewissem Warten über Thomas Berger vermittelten Fahrzeugübergang über die Grenze zu wagen.',
    },
  },
  camp_c_committed: {
    id: 'camp_c_committed',
    category: 'decision',
    epistemicStatus: 'personal',
    title: {
      en: 'Campaign Decision: Der Tunnel',
      de: 'Entschluss: Der Tunnel',
    },
    body: {
      en: 'Entered the northern cellar passage alongside Friedrich Weber’s family, Klara Hoffmann, Heinrich Voss, and quiet neighbors toward Michael Weber’s group in Wedding.',
      de: 'Den nördlichen Kellergang gemeinsam mit Friedrich Webers Familie, Klara Hoffmann, Heinrich Voss und stillen Nachbarn zu Michael Webers Gruppe im Wedding angetreten.',
    },
  },
  camp_d_committed: {
    id: 'camp_d_committed',
    category: 'decision',
    epistemicStatus: 'personal',
    title: {
      en: 'Campaign Decision: Der Drahtseilakt (The Zipline Escape)',
      de: 'Entschluss: Der Drahtseilakt (Flucht per Seilbahn)',
    },
    body: {
      en: 'Fictional personal record: Entered the rooftop zipline crossing conceived and prepared by Anna in West Berlin, with Aunt Hannelore and Sabine Richter guiding the relay.',
      de: 'Fiktiver Entschluss: Den von Anna in West-Berlin erdachten und vorbereiteten Seilbahn-Übergang über dem Kanal gewählt, begleitet von Tante Hannelore und Sabine Richter.',
    },
  },
  zipline_journal_hint: {
    id: 'zipline_journal_hint',
    category: 'correspondence',
    epistemicStatus: 'personal',
    title: {
      en: 'Anna’s Thoughts on Unconventional Paths',
      de: 'Annas Gedanken über ungewöhnliche Wege',
    },
    body: {
      en: 'Fictional correspondence note: In a letter describing West Berlin news and bookshop life, Anna wondered quietly whether sealing the streets will push people toward routes nobody expects.',
      de: 'Fiktiver Briefwechsel: Neben Alltagsberichten aus Charlottenburg fragte Anna nachdenklich, ob abgeriegelte Straßen bald völlig unerwartete Wege erzwingen.',
    },
  },
  zipline_journal_idea: {
    id: 'zipline_journal_idea',
    category: 'correspondence',
    epistemicStatus: 'personal',
    title: {
      en: 'Anna’s Zipline Idea',
      de: 'Annas eigener Seilbahn-Gedanke',
    },
    body: {
      en: 'Fictional correspondence note: Anna revealed an idea she conceived on her own—stretching a line high between elevated buildings across a narrow border stretch rather than crossing at street level.',
      de: 'Fiktiver Briefwechsel: Anna vertraute dir einen eigenen Gedanken an – hoch über einem schmalen Grenzabschnitt eine Seilverbindung zwischen Gebäuden zu prüfen.',
    },
  },
  zipline_journal_concern: {
    id: 'zipline_journal_concern',
    category: 'decision',
    epistemicStatus: 'personal',
    title: {
      en: 'Hesitation Over the Zipline Risk',
      de: 'Zweifel wegen des hohen Risikos',
    },
    body: {
      en: 'Fictional personal note: After you expressed serious concern about heights and patrols, Anna paused in uncertainty before deciding whether to go any further.',
      de: 'Fiktiver Entschluss: Nach deiner Sorge über Höhe und Streifen hielt Anna verunsichert inne, bevor sie weiterging.',
    },
  },
  zipline_journal_closed: {
    id: 'zipline_journal_closed',
    category: 'decision',
    epistemicStatus: 'personal',
    title: {
      en: 'Zipline Idea Put Away Permanently',
      de: 'Seilbahn-Plan endgültig aufgegeben',
    },
    body: {
      en: 'Fictional decision: You asked Anna not to involve herself in the zipline plan. Though disappointed, she respected your wish completely and closed that possibility for good.',
      de: 'Fiktiver Entschluss: Du hast Anna gebeten, den Seilbahn-Gedanken aufzugeben. Trotz Enttäuschung respektierte sie deinen Wunsch vollständig und beendete das Vorhaben endgültig.',
    },
  },
  zipline_journal_plan: {
    id: 'zipline_journal_plan',
    category: 'correspondence',
    epistemicStatus: 'personal',
    title: {
      en: 'Anna Begins Sketching a Concrete Plan',
      de: 'Anna macht aus dem Gedanken einen Plan',
    },
    body: {
      en: 'Fictional correspondence note: Anna has begun checking building elevations and dark-hour sightlines along the canal—turning her private idea into a serious, deliberate proposal.',
      de: 'Fiktiver Briefwechsel: Anna prüft nun Höhen und Sichtlinien am Kanal – aus ihrem Einfall wird ein ernsthafter Entwurf.',
    },
  },
  zipline_journal_progress: {
    id: 'zipline_journal_progress',
    category: 'correspondence',
    epistemicStatus: 'personal',
    title: {
      en: 'Anna’s Preparations in West Berlin',
      de: 'Annas Vorbereitungen in West-Berlin',
    },
    body: {
      en: 'Fictional correspondence note: Despite locked courtyards and autumn rain, Anna is methodically working through practical hurdles out of sheer determination to bring you back together.',
      de: 'Fiktiver Briefwechsel: Trotz verschlossener Höfe und Herbstregen arbeitet Anna unbeirrt weiter, um ein Wiedersehen möglich zu machen.',
    },
  },
  zipline_journal_doubts: {
    id: 'zipline_journal_doubts',
    category: 'correspondence',
    epistemicStatus: 'personal',
    title: {
      en: 'Anna’s Honest Doubts & Weight of Responsibility',
      de: 'Annas offene Zweifel und Sorge',
    },
    body: {
      en: 'Fictional correspondence note: Late at night, Anna admitted feeling frightened by the danger her own plan would ask you to face, seeking your honest voice beside hers.',
      de: 'Fiktiver Briefwechsel: Spät nachts gestand Anna ihre Angst vor der Gefahr ihres eigenen Plans und bat um deine ehrliche Antwort.',
    },
  },
  zipline_journal_opportunity_accepted: {
    id: 'zipline_journal_opportunity_accepted',
    category: 'decision',
    epistemicStatus: 'personal',
    title: {
      en: 'Accepted Anna’s Zipline Opportunity',
      de: 'Annas Seilbahn-Gelegenheit angenommen',
    },
    body: {
      en: 'Fictional decision: Word sent to Anna in West Berlin to finalize the rooftop crossing preparations ahead of winter.',
      de: 'Fiktiver Entschluss: Anna bestätigt, dass sie den Übergang über das Seil vor dem Winter fertig vorbereiten soll.',
    },
  },
  zipline_journal_ready: {
    id: 'zipline_journal_ready',
    category: 'correspondence',
    epistemicStatus: 'personal',
    title: {
      en: 'Anna’s Final Letter: The Zipline Is Ready',
      de: 'Annas letzter Brief: Die Seilbahn steht bereit',
    },
    body: {
      en: 'Fictional correspondence note: Anna confirmed everything is ready on the western side and asked you to wait strictly for her two pocket-lamp flashes before crossing.',
      de: 'Fiktiver Briefwechsel: Anna bestätigte, dass drüben alles bereit ist, und bat dich, genau auf ihre zwei ruhigen Lichtzeichen zu warten.',
    },
  },
  tunnel_met_friedrich: {
    id: 'tunnel_met_friedrich',
    category: 'contact',
    epistemicStatus: 'personal',
    title: {
      en: 'Fictional Contact: Met Friedrich Weber at Zur Eckkneipe',
      de: 'Fiktiver Kontakt: Friedrich Weber in der Eckkneipe getroffen',
    },
    body: {
      en: 'Fictional note: Met Friedrich Weber, an East Berlin pipe fitter with a wife and two children. Cautious and quiet at first, speaking only about ordinary work and neighborhood life.',
      de: 'Fiktive Notiz: Friedrich Weber kennengelernt – einen Ost-Berliner Handwerker mit Frau und zwei Kindern. Anfangs zurückhaltend und ganz auf Alltägliches bedacht.',
    },
  },
  tunnel_friendship_deepened: {
    id: 'tunnel_friendship_deepened',
    category: 'contact',
    epistemicStatus: 'personal',
    title: {
      en: 'Growing Trust with Friedrich Weber',
      de: 'Wachsendes Vertrauen zu Friedrich Weber',
    },
    body: {
      en: 'Fictional personal note: Over ordinary walks, shared coffee, and remembering details of his wife Johanna and their children, Friedrich opened up—no escape scheme mentioned, simply real friendship.',
      de: 'Fiktive Notiz: Über Spaziergänge, gemeinsamen Kaffee und echte Anteilnahme an seiner Familie entstand eine ehrliche Freundschaft mit Friedrich.',
    },
  },
  tunnel_reveal1_west: {
    id: 'tunnel_reveal1_west',
    category: 'rumor',
    epistemicStatus: 'rumor',
    title: {
      en: 'Friedrich’s Confidence: A Group in West Berlin',
      de: 'Friedrichs Andeutung: Eine Gruppe im Westen',
    },
    body: {
      en: 'Fictional personal confidence: Friedrich trusted you enough to mention that acquaintances in West Berlin are quietly working on a tunnel beneath the border—without yet naming anyone or offering a place.',
      de: 'Fiktive Vertraulichkeit: Friedrich vertraute dir erstmals an, dass Bekannte in West-Berlin an einem Tunnel arbeiten – noch ohne Namen zu nennen oder einen Platz anzubieten.',
    },
  },
  tunnel_reveal2_michael: {
    id: 'tunnel_reveal2_michael',
    category: 'decision',
    epistemicStatus: 'personal',
    title: {
      en: 'Michael Weber & The Tunnel Group Invitation',
      de: 'Michael Weber & Einladung in die Tunnelgruppe',
    },
    body: {
      en: 'Fictional note: Friedrich revealed his brother Michael Weber in West Berlin is organizing the passage so Friedrich’s family can escape, and invited you to join them after weeks of final work.',
      de: 'Fiktive Notiz: Friedrich offenbarte, dass sein Bruder Michael Weber in West-Berlin den Tunnel für Friedrichs Familie vorbereitet, und bot dir einen Platz in der Gruppe an.',
    },
  },
  tunnel_declined_entry: {
    id: 'tunnel_declined_entry',
    category: 'decision',
    epistemicStatus: 'personal',
    title: {
      en: 'Declined Friedrich’s Tunnel Invitation',
      de: 'Friedrichs Einladung zum Tunnel abgelehnt',
    },
    body: {
      en: 'Fictional decision: You declined to join Friedrich’s family and Michael’s circle. Friedrich respected your choice quietly, closing that opportunity permanently.',
      de: 'Fiktiver Entschluss: Du hast den Platz in Friedrichs Gruppe abgelehnt. Friedrich nahm deine Entscheidung ruhig hin – diese Tür bleibt dauerhaft geschlossen.',
    },
  },
  tunnel_wait_progress: {
    id: 'tunnel_wait_progress',
    category: 'observation',
    epistemicStatus: 'personal',
    title: {
      en: 'Irregular News from Wedding',
      de: 'Unregelmäßige Nachrichten aus dem Wedding',
    },
    body: {
      en: 'Fictional waiting note: Brief messages from Michael arrived early on—encouraging progress alongside cautious meetings with a few trusted East Berlin companions—before long days of silence settled in.',
      de: 'Fiktive Notiz: Frühe kurze Nachrichten von Michael berichteten von Fortschritten und einzelnen vertrauten Begleitern, bevor stille Tage ohne Nachricht begannen.',
    },
  },
  tunnel_wait_silence_delay: {
    id: 'tunnel_wait_silence_delay',
    category: 'observation',
    epistemicStatus: 'personal',
    title: {
      en: 'Silence & A Temporary Delay Underground',
      de: 'Schweigen & eine vorübergehende Verzögerung',
    },
    body: {
      en: 'Fictional waiting note: After days without word, Michael sent brief notice of groundwater and patrol pauses delaying the schedule. Waiting silently continues alongside ordinary daily life.',
      de: 'Fiktive Notiz: Nach tagelangem Schweigen traf eine knappe Nachricht über Grundwasser und Kontrollen ein, die alles verzögerten. Das Warten geht mitten im Alltag weiter.',
    },
  },
  tunnel_ready_final_night: {
    id: 'tunnel_ready_final_night',
    category: 'event',
    epistemicStatus: 'personal',
    title: {
      en: 'Michael’s Final Word: One Night Only',
      de: 'Michaels letztes Zeichen: Nur diese eine Nacht',
    },
    body: {
      en: 'Fictional event: After weeks of uncertainty, Friedrich received final confirmation from Michael—the tunnel is open for tonight only.',
      de: 'Fiktives Ereignis: Nach Wochen des Wartens erhielt Friedrich die endgültige Bestätigung von Michael – der Tunnel öffnet sich nur für diese eine Nacht.',
    },
  },
  tunnel_missed_window: {
    id: 'tunnel_missed_window',
    category: 'decision',
    epistemicStatus: 'personal',
    title: {
      en: 'The One-Night Tunnel Window Passed',
      de: 'Die einzige Nacht am Tunnel verstrichen',
    },
    body: {
      en: 'Fictional note: When the single confirmed night arrived, you did not step forward with Friedrich’s family. By morning, the cellar passage was sealed for good.',
      de: 'Fiktive Notiz: Als die einzige vereinbarte Nacht kam, bist du nicht mit Friedrichs Familie aufgebrochen. Am Morgen war der Weg endgültig versiegelt.',
    },
  },
  car_met_klaus_mechanic: {
    id: 'car_met_klaus_mechanic',
    category: 'contact',
    epistemicStatus: 'personal',
    title: {
      en: 'Fictional Contact: Met Mechanic Klaus Richter',
      de: 'Fiktiver Kontakt: Kfz-Mechaniker Klaus Richter kennengelernt',
    },
    body: {
      en: 'Fictional note: Shared a table at Zur Eckkneipe with Klaus Richter, a Pankow garage mechanic—good humor, grease-stained hands, and easy conversation about old engines and Berlin life.',
      de: 'Fiktive Notiz: In der Eckkneipe mit Klaus Richter, einem Kfz-Mechaniker aus Pankow, ins Gespräch gekommen – freundlicher Humor und ganz alltägliches Fachsimpeln über Motoren.',
    },
  },
  car_klaus_serious_offer: {
    id: 'car_klaus_serious_offer',
    category: 'observation',
    epistemicStatus: 'personal',
    title: {
      en: 'Klaus’s Serious Hint About a Crossing Contact',
      de: 'Klaus’ ernster Hinweis auf einen Vermittler',
    },
    body: {
      en: 'Fictional personal note: When conversation turned toward Anna and the border, Klaus dropped all humor and admitted he knows someone professionally who arranges crossings—asking whether you truly accept the risk.',
      de: 'Fiktive Notiz: Als das Gespräch auf Anna und die Teilung kam, wurde Klaus völlig ernst und deutete an, jemanden zu kennen, der Übergänge vermittelt.',
    },
  },
  car_klaus_declined_temporary: {
    id: 'car_klaus_declined_temporary',
    category: 'decision',
    epistemicStatus: 'personal',
    title: {
      en: 'Stepped Back From Klaus’s Offer For Now',
      de: 'Vorerst von Klaus’ Hinweis Abstand genommen',
    },
    body: {
      en: 'Fictional decision: Told Klaus you weren’t ready to step into that risk. He respected your caution quietly without closing the door between you.',
      de: 'Fiktiver Entschluss: Klaus gesagt, dass du das Wagnis derzeit nicht eingehen willst. Er nahm es gelassen hin und hielt das Vertrauen offen.',
    },
  },
  car_klaus_reopened_offer: {
    id: 'car_klaus_reopened_offer',
    category: 'decision',
    epistemicStatus: 'personal',
    title: {
      en: 'Reopened Klaus’s Crossing Introduction',
      de: 'Klaus’ Angebot wieder aufgenommen',
    },
    body: {
      en: 'Fictional decision: Returned to the serious conversation with Klaus about West Berlin. After checking that you were certain this time, he agreed to arrange an introduction at his garage.',
      de: 'Fiktiver Entschluss: Das ernste Gespräch mit Klaus noch einmal aufgegriffen. Nachdem er sich vergewisserte, dass du sicher bist, sagte er das Treffen in der Werkstatt zu.',
    },
  },
  car_met_thomas_garage: {
    id: 'car_met_thomas_garage',
    category: 'contact',
    epistemicStatus: 'personal',
    title: {
      en: 'Met Thomas Berger at Klaus’s Garage',
      de: 'Thomas Berger in Klaus’ Werkstatt getroffen',
    },
    body: {
      en: 'Fictional note: Klaus introduced you to Thomas Berger, then stepped out to keep clear of any arrangement. Cold and direct, Thomas promised nothing—only that waiting takes uncertain time until he contacts you.',
      de: 'Fiktive Notiz: Klaus stellte dir Thomas Berger vor und zog sich bewusst zurück. Kühl und sachlich versprach Thomas nichts – nur ungewisses Warten bis zu seiner Nachricht.',
    },
  },
  car_thomas_irregular_contact: {
    id: 'car_thomas_irregular_contact',
    category: 'observation',
    epistemicStatus: 'personal',
    title: {
      en: 'Brief Word During the Smuggling Wait',
      de: 'Kurze Nachricht während des Wartens',
    },
    body: {
      en: 'Fictional waiting note: A terse update passed quietly—either through Klaus, an unnamed courier, or Thomas himself—confirming only that delays persist and ordinary life must continue without noise.',
      de: 'Fiktive Notiz: Eine knappe Rückmeldung erreichte dich im Verborgenen – ohne feste Zeiten, mit der schlichten Weisung, ruhig im Alltag zu bleiben.',
    },
  },
  car_thomas_money_reveal: {
    id: 'car_thomas_money_reveal',
    category: 'observation',
    epistemicStatus: 'personal',
    title: {
      en: 'Thomas’s True Motive: Strictly Payment',
      de: 'Thomas’ wahrer Antrieb: Reine Bezahlung',
    },
    body: {
      en: 'Fictional note: In a brief private meeting, Thomas Berger dropped all pretense and made clear he arranges crossings strictly for money paid by a West Berlin contact—not out of sympathy or principle.',
      de: 'Fiktive Notiz: Bei einer kurzen Begegnung ließ Thomas Berger jede Maske fallen und stellte klar, dass er Übergänge ausschließlich gegen Bezahlung aus dem Westen übernimmt.',
    },
  },
  car_thomas_confronted: {
    id: 'car_thomas_confronted',
    category: 'decision',
    epistemicStatus: 'personal',
    title: {
      en: 'Confronted Thomas Berger Over His Motives',
      de: 'Thomas Berger zur Rede gestellt',
    },
    body: {
      en: 'Fictional note: You challenged Thomas openly about trading on desperation for cash. He turned noticeably colder—leaving an unsettling chill over whatever comes next.',
      de: 'Fiktive Notiz: Du hast Thomas wegen seines Geldgeschäfts offen widersprochen. Seine Reaktion wurde eisig – und hinterließ ein spürbares Misstrauen.',
    },
  },
  car_thomas_opportunity_ready: {
    id: 'car_thomas_opportunity_ready',
    category: 'event',
    epistemicStatus: 'personal',
    title: {
      en: 'Thomas Sent Word: A Vehicle Opening Exists',
      de: 'Thomas’ Nachricht: Ein Fahrzeugübergang steht bevor',
    },
    body: {
      en: 'Fictional event: After an uncertain wait, Thomas Berger notified you briefly that a vehicle slot across the checkpoint has been arranged.',
      de: 'Fiktives Ereignis: Nach ungewissem Warten teilte Thomas Berger knapp mit, dass eine Fahrt über den Kontrollpunkt bereitsteht.',
    },
  },
  hist_1966_berlin: {
    id: 'hist_1966_berlin',
    category: 'historical',
    epistemicStatus: 'confirmed',
    title: {
      en: 'Five Years Divided (1966)',
      de: 'Fünf Jahre Teilung (1966)',
    },
    body: {
      en: 'Historical context (1966): By the mid-1960s, the early brick-and-wire barrier has become a multi-layered concrete border strip with watchtowers and cleared fields of fire. East and West Berliners settle into separate rhythms while short family pass agreements come and go.',
      de: 'Zeitgeschichte (1966): Mitte der sechziger Jahre ist aus Ziegeln und Stacheldraht ein tief gestaffelter Grenzstreifen mit Wachtürmen geworden. Ost und West leben in getrennten Rhythmen.',
    },
  },
  hist_1973_normalization: {
    id: 'hist_1973_normalization',
    category: 'historical',
    epistemicStatus: 'confirmed',
    title: {
      en: 'Treaties & Narrow Visitors’ Windows (1973)',
      de: 'Verträge & enge Besuchsfenster (1973)',
    },
    body: {
      en: 'Historical context (1972–1973): Following the Four Power Agreement and the Basic Treaty, West Berliners receive tightly rationed visitor permits—yet ordinary young East Berliners remain barred from traveling west.',
      de: 'Zeitgeschichte (1972–1973): Nach dem Viermächteabkommen und dem Grundlagenvertrag dürfen West-Berliner unter Auflagen wieder zu Besuch kommen, während Ost-Berlinern der Weg nach Westen weiter versperrt bleibt.',
    },
  },
  hist_1989_nov9_wall_falls: {
    id: 'hist_1989_nov9_wall_falls',
    category: 'historical',
    epistemicStatus: 'confirmed',
    title: {
      en: 'November 9, 1989 — The Berlin Wall Opens',
      de: '9. November 1989 – Die Mauer fällt',
    },
    body: {
      en: 'Confirmed historical event (Nov 9, 1989): Following weeks of peaceful demonstrations across East Germany and Günter Schabowski’s improvised evening announcement, thousands gather at Bornholmer Straße. At 23:30, border officers lift the barriers without bloodshed.',
      de: 'Gesicherte Zeitgeschichte (9. Nov. 1989): Nach wochenlangen friedlichen Demonstrationen und Schabowskis abendlicher Erklärung strömen Tausende zur Bornholmer Straße. Um 23:30 Uhr öffnen die Grenzposten die Schranken.',
    },
  },
  ending_journal_A1: {
    id: 'ending_journal_A1',
    category: 'event',
    epistemicStatus: 'personal',
    title: {
      en: 'Final Record (A1): Beyond the Pankow Wire',
      de: 'Abschluss (A1): Hinter dem Pankower Draht',
    },
    body: {
      en: 'Fictional outcome: Crossed successfully past the Pankow freight siding on Hannes Kroll’s watch, leaving East Berlin behind to reunite with Anna in Charlottenburg.',
      de: 'Fiktiver Ausgang: Erfolgreicher Nachtübergang am Pankower Gütergleis mit Hannes Kroll – Ankunft im Westen und Wiedersehen mit Anna.',
    },
  },
  ending_journal_A2: {
    id: 'ending_journal_A2',
    category: 'event',
    epistemicStatus: 'personal',
    title: {
      en: 'Final Record (A2): Arrested at the Freight Siding',
      de: 'Abschluss (A2): Festnahme am Gütergleis',
    },
    body: {
      en: 'Fictional outcome: Intercepted under flare light along the Pankow tracks and detained for attempted illegal border crossing.',
      de: 'Fiktiver Ausgang: Im Licht von Leuchtraketen am Pankower Bahndamm gestellt und wegen versuchter Republikflucht festgenommen.',
    },
  },
  ending_journal_B1: {
    id: 'ending_journal_B1',
    category: 'event',
    epistemicStatus: 'personal',
    title: {
      en: 'Final Record (B1): Past the Checkpoint in the Medical Van',
      de: 'Abschluss (B1): Durch die Kontrolle im Kurierwagen',
    },
    body: {
      en: 'Fictional outcome: Cleared the northern checkpoint concealed inside Martin Brandt’s medical transport and reached West Berlin safely.',
      de: 'Fiktiver Ausgang: Verborgen in Martin Brandts Arzneitransport den Kontrollpunkt passiert und sicher nach West-Berlin gelangt.',
    },
  },
  ending_journal_B2: {
    id: 'ending_journal_B2',
    category: 'event',
    epistemicStatus: 'personal',
    title: {
      en: 'Final Record (B2): Detained at the Sector Barrier',
      de: 'Abschluss (B2): Entdeckt am Kontrollpunkt',
    },
    body: {
      en: 'Fictional outcome: Thorough checkpoint inspection uncovered the hiding space behind the medical crates. Neither you nor Martin Brandt acted with malice, yet the state’s machinery closed on both.',
      de: 'Fiktiver Ausgang: Eine gründliche Fahrzeugkontrolle entdeckte das Versteck hinter den Kisten – kein Verrat durch Martin Brandt, sondern die unerbittliche Härte der Grenze.',
    },
  },
  ending_journal_C1: {
    id: 'ending_journal_C1',
    category: 'event',
    epistemicStatus: 'personal',
    title: {
      en: 'Final Record (C1): Daylight Beneath the Northern Street',
      de: 'Abschluss (C1): Ausgang im Westen durch den Tunnel',
    },
    body: {
      en: 'Fictional outcome: Emerged into a Wedding cellar met by Michael Weber alongside Friedrich Weber’s family, Klara Hoffmann, and Heinrich Voss, then walked straight into Anna’s arms.',
      de: 'Fiktiver Ausgang: Gemeinsam mit Friedrich Webers Familie, Klara Hoffmann und Heinrich Voss im Weddinger Keller bei Michael Weber angekommen und Anna wiedergefunden.',
    },
  },
  ending_journal_C2: {
    id: 'ending_journal_C2',
    category: 'event',
    epistemicStatus: 'personal',
    title: {
      en: 'Final Record (C2): Sealed Underground',
      de: 'Abschluss (C2): Abgebrochen im Stollen',
    },
    body: {
      en: 'Fictional outcome: Groundwater and footsteps overhead betrayed the northern cellar gallery before breakthrough, ending in arrest in Mitte.',
      de: 'Fiktiver Ausgang: Eindringendes Wasser und Schritte über dem Kellergewölbe verrieten den Stollen kurz vor dem Durchbruch.',
    },
  },
  ending_journal_D1: {
    id: 'ending_journal_D1',
    category: 'event',
    epistemicStatus: 'personal',
    title: {
      en: 'Final Record (D1): Met Across the Canal Roofs',
      de: 'Abschluss (D1): Wiedersehen über dem Kanal',
    },
    body: {
      en: 'Fictional outcome: Guided by Anna’s own steady signal from the western gable and Aunt Hannelore’s preparation, crossed above the dark canal and stepped directly beside Anna.',
      de: 'Fiktiver Ausgang: Geleitet von Annas eigenem Zeichen am westlichen Speichergiebel den Übergang überstanden und Anna direkt in die Arme geschlossen.',
    },
  },
  ending_journal_D2: {
    id: 'ending_journal_D2',
    category: 'event',
    epistemicStatus: 'personal',
    title: {
      en: 'Final Record (D2): Caught Beneath the Searchlight',
      de: 'Abschluss (D2): Im Scheinwerferlicht gestellt',
    },
    body: {
      en: 'Fictional outcome: A sweeping patrol beam caught the eastern eaves before the span could be crossed; detained while Anna watched helplessly from the Charlottenburg roof.',
      de: 'Fiktiver Ausgang: Ein Suchscheinwerfer erfasste das östliche Dach vor dem Übersetzen; festgenommen, während Anna von drüben zusehen musste.',
    },
  },
  ending_journal_E1: {
    id: 'ending_journal_E1',
    category: 'event',
    epistemicStatus: 'personal',
    title: {
      en: 'Final Record (E1): Through the Gate on November 9, 1989',
      de: 'Abschluss (E1): Durch das Tor am 9. November 1989',
    },
    body: {
      en: 'Fictional epilogue inside confirmed history: Twenty-eight years after choosing Die Geduld on October 27, 1961, walked across Bornholmer Straße with half of East Berlin on the night the Wall opened.',
      de: 'Fiktiver Epilog vor gesicherter Geschichte: Achtundzwanzig Jahre nach der Entscheidung für Die Geduld am 27. Oktober 1961 in der Nacht des Mauerfalls über die Bornholmer Straße gegangen.',
    },
  },
  ...CORRESPONDENCE_JOURNAL_TEMPLATES,
};

export const TIME_PERIOD_LABELS: Record<TimePeriod, LocalizedText> = {
  morning: { en: 'Morning', de: 'Morgen' },
  afternoon: { en: 'Afternoon', de: 'Nachmittag' },
  evening: { en: 'Evening', de: 'Abend' },
  night: { en: 'Night', de: 'Nacht' },
};

export const UI_STRINGS = {
  subtitle: {
    en: 'East Berlin · August 1961',
    de: 'Ost-Berlin · August 1961',
  },
  newGame: { en: 'Begin New Story', de: 'Neues Spiel beginnen' },
  continueGame: { en: 'Continue Story', de: 'Spiel fortsetzen' },
  yourName: { en: 'Protagonist Name (Age 20)', de: 'Name des Protagonisten (20 Jahre)' },
  namePlaceholder: { en: 'Enter your name...', de: 'Namen eingeben...' },
  dossier: { en: 'Dossier', de: 'Akte' },
  saveAndSettings: { en: 'Save & Settings', de: 'Speichern & Einstellungen' },
  statusHeader: { en: 'Personal Ledger', de: 'Notizen & Kasse' },
  protagonist: { en: 'Name', de: 'Name' },
  occupation: { en: 'Occupation', de: 'Beruf' },
  occupationValue: { en: 'Electrical Technician', de: 'Elektromonteur' },
  ageValue: { en: '20 years', de: '20 Jahre' },
  funds: { en: 'Funds', de: 'Bargeld' },
  annaBond: { en: 'Anna', de: 'Anna' },
  activeRoute: { en: 'Active Lead', de: 'Aktuelle Spur' },
  noRoute: { en: 'None established', de: 'Noch keine' },
  decisions: { en: 'Decisions', de: 'Entscheidungen' },
  showHistory: { en: 'Show Earlier Entries', de: 'Frühere Einträge zeigen' },
  hideHistory: { en: 'Hide Earlier Entries', de: 'Verlauf ausblenden' },
  tabs: {
    letters: { en: 'Correspondence', de: 'Briefwechsel' },
    memories: { en: 'Anna & Memories', de: 'Anna & Erinnerungen' },
    opportunities: { en: 'Opportunities', de: 'Spuren & Wege' },
    journal: { en: 'Journal', de: 'Tagebuch' },
    inventory: { en: 'Inventory', de: 'Besitz' },
    contacts: { en: 'People', de: 'Personen' },
    ledger: { en: 'Expenses', de: 'Kassenbuch' },
  },
  journalFilters: {
    all: { en: 'All', de: 'Alle' },
    confirmed: { en: 'Confirmed History', de: 'Gesicherte Fakten' },
    rumor: { en: 'Rumors & Hearsay', de: 'Gerüchte & Gehörtes' },
    personal: { en: 'Events & Decisions', de: 'Ereignisse & Entschlüsse' },
  },
  letterFilters: {
    all: { en: 'All', de: 'Alle' },
    incoming: { en: 'Received', de: 'Erhalten' },
    outgoing: { en: 'Sent', de: 'Gesendet' },
  },
  audio: {
    play: { en: 'Play Voice', de: 'Sprache abspielen' },
    stop: { en: 'Stop', de: 'Stopp' },
    enabled: { en: 'Voice Recordings', de: 'Sprachaufnahmen' },
    architectureNote: {
      en: 'Voice slots are ready for manual English and German recordings. When a recording is unavailable, dialogue displays as text without synthesized speech.',
      de: 'Sprach-Slots sind für manuelle deutsche und englische Aufnahmen vorbereitet. Fehlt eine Aufnahme, wird nur Text ohne synthetische Stimme angezeigt.',
    },
  },
  saves: {
    title: { en: 'Archive & Preferences', de: 'Spielstände & Einstellungen' },
    language: { en: 'Language / Sprache', de: 'Sprache / Language' },
    slot: { en: 'Archive Slot', de: 'Speicherplatz' },
    emptySlot: { en: 'Empty slot', de: 'Leerer Speicherplatz' },
    saveHere: { en: 'Save', de: 'Speichern' },
    load: { en: 'Load', de: 'Laden' },
    delete: { en: 'Clear', de: 'Löschen' },
    restart: { en: 'Return to Title / Restart', de: 'Zum Titel / Neu starten' },
    close: { en: 'Close', de: 'Schließen' },
    savedNotice: { en: 'Saved to browser storage.', de: 'Im Browser gespeichert.' },
    overwriteConfirmTitle: {
      en: 'Overwrite existing saved session?',
      de: 'Vorhandenen Spielstand überschreiben?',
    },
    overwriteConfirmBody: {
      en: 'Starting a new story will replace your active autosave. Manual slots (#1–#3) remain untouched.',
      de: 'Ein neues Spiel ersetzt den automatischen Spielstand. Manuelle Speicherplätze (#1–#3) bleiben erhalten.',
    },
    confirmOverwrite: {
      en: 'Start New Story & Replace Autosave',
      de: 'Neues Spiel starten & überschreiben',
    },
    cancel: {
      en: 'Cancel',
      de: 'Abbrechen',
    },
  },
  ending: {
    badgePrefix: { en: 'Ending', de: 'Ende' },
    voiceHeading: { en: 'Closing Voice Record', de: 'Abschließende Sprachaufnahme' },
    historicalHeading: { en: 'Historical Context', de: 'Historischer Hintergrund' },
    viewFinalJournal: { en: 'View Final Journal', de: 'Abschließendes Tagebuch öffnen' },
    newStory: { en: 'New Game', de: 'Neues Spiel' },
    returnTitle: { en: 'Return to Title Screen', de: 'Zum Titelbildschirm' },
    confirmNewTitle: {
      en: 'Begin a new story from August 27, 1961? Your manual archive slots remain intact.',
      de: 'Ein neues Spiel am 27. August 1961 beginnen? Deine manuellen Speicherplätze bleiben erhalten.',
    },
    outcomes: {
      escape: { en: 'Successful Escape', de: 'Gelungene Flucht' },
      caught: { en: 'Captured at the Border', de: 'An der Grenze gefasst' },
      reunited: { en: 'Reunited', de: 'Wiedervereint' },
      wall_falls: { en: 'The Wall Falls · Nov 9, 1989', de: 'Mauerfall · 9. November 1989' },
    },
  },
  sections: {
    story: { en: 'Main Story', de: 'Hauptgeschichte' },
    inventory: { en: 'Inventory', de: 'Besitz' },
    documents: { en: 'Documents', de: 'Dokumente' },
    contacts: { en: 'Contacts', de: 'Kontakte' },
    journal: { en: 'Journal', de: 'Tagebuch' },
    history: { en: 'Story History', de: 'Verlauf' },
    returnToStory: { en: 'Return to Main Story', de: 'Zurück zur Hauptgeschichte' },
  },
  typewriter: {
    heading: { en: 'Typewriter & Reading Display', de: 'Schreibmaschine & Leseansicht' },
    sound: { en: 'Typewriter & Paper Sounds', de: 'Schreibmaschine & Papier' },
    speed: { en: 'Text Speed', de: 'Textgeschwindigkeit' },
    speedSlow: { en: 'Slow', de: 'Langsam' },
    speedNormal: { en: 'Normal', de: 'Normal' },
    speedFast: { en: 'Fast', de: 'Schnell' },
    size: { en: 'Text Size', de: 'Schriftgröße' },
    sizeSm: { en: 'Small', de: 'Klein' },
    sizeMd: { en: 'Medium', de: 'Mittel' },
    sizeLg: { en: 'Large', de: 'Groß' },
    reducedMotion: { en: 'Reduced Animation', de: 'Reduzierte Bewegung' },
    on: { en: 'On', de: 'Ein' },
    off: { en: 'Off', de: 'Aus' },
  },
  music: {
    heading: { en: 'Background Music', de: 'Hintergrundmusik' },
    volume: { en: 'Music Volume', de: 'Musiklautstärke' },
    muteToggle: { en: 'Toggle Music', de: 'Musik umschalten' },
  },
  photo: {
    show: { en: 'Show Photograph', de: 'Fotografie zeigen' },
    hide: { en: 'Hide Photograph', de: 'Fotografie ausblenden' },
    caption: {
      en: 'Fig. 1 — Prenzlauer Berg street view, East Berlin, August 1961',
      de: 'Abb. 1 — Straßenblick in Prenzlauer Berg, Ost-Berlin, August 1961',
    },
  },
  prototype: {
    launchLabel: {
      en: 'Preview UI Prototype (17 Aug 1961)',
      de: 'UI-Prototyp ansehen (17. Aug. 1961)',
    },
    exitToStory: {
      en: 'Enter Full Story (27 Aug 1961)',
      de: 'Zur Vollversion (27. Aug. 1961)',
    },
  },
};

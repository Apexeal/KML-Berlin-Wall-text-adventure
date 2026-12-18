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
      en: 'Friedrichshain / Northern Mitte',
      de: 'Friedrichshain / Nördliches Mitte',
    },
    motivation: {
      en: 'Bring close relatives and trusted friends west together beneath the street.',
      de: 'Angehörige und Vertraute gemeinsam unter der Straße in den Westen bringen.',
    },
    personality: {
      en: 'Exhausted, intense, fiercely protective of his small digging crew.',
      de: 'Erschöpft, ernst, beschützt seine kleine Grabungsgruppe mit äußerster Strenge.',
    },
    scheduleHint: {
      en: 'Appears only at vetted evening gatherings in Friedrichshain.',
      de: 'Erscheint nur bei ausgesuchten Abendtreffen in Friedrichshain.',
    },
    connections: ['klara', 'dieter'],
    knownOpportunities: ['the_tunnel'],
    notes: [
      {
        en: 'Introduced by Klara Hoffmann. Quietly coordinates a handful of students and craftsmen working beneath an old cellar.',
        de: 'Durch Klara Hoffmann vorgestellt. Leitet im Stillen eine kleine Gruppe Studenten und Handwerker unter einem alten Keller.',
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
      en: 'West Berlin Tunnel Organizer (age 31)',
      de: 'West-Berliner Tunnel-Koordinator (31 Jahre)',
    },
    location: {
      en: 'Wedding / Western Cellar Anchor, West Berlin',
      de: 'Wedding / Westlicher Kellereingang, West-Berlin',
    },
    motivation: {
      en: 'Guide families safely through the western cellar exit without losing anyone to patrol ears.',
      de: 'Angehörige sicher am westlichen Kellerausgang in Empfang nehmen, ohne jemanden preiszugeben.',
    },
    personality: {
      en: 'Methodical, steady-voiced, unsentimental about cellar safety.',
      de: 'Methodisch, ruhige Stimme, unerbittlich bei der Sicherheit unter Tage.',
    },
    scheduleHint: {
      en: 'Coordinates on the West Berlin side with Heinrich Voss and Klara Hoffmann.',
      de: 'Steht von West-Berlin aus mit Heinrich Voss und Klara Hoffmann in Verbindung.',
    },
    connections: ['heinrich', 'klara'],
    knownOpportunities: ['the_tunnel'],
    notes: [
      {
        en: 'Fictionalized West Berlin organizer guiding the western side of Heinrich Voss’s cellar passage.',
        de: 'Organisator auf West-Berliner Seite, der den Ausgang von Heinrich Voss’ Kellergang absichert.',
      },
    ],
    trust: 35,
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
      en: 'About Ursula’s uncle and the warehouse gables',
      de: 'Wegen Ursulas Onkel und den alten Speichern',
    },
    body: {
      en: `My dearest Anna,\n\nAunt Hannelore let me read the note where you mentioned Ursula’s uncle from the theater stage crew. Please don’t do anything alone or take foolish risks—yet if you truly mean what you hinted about standing ready on the western side before November, write back plainly through Hannelore. I will not choose this path unless both of us agree with open eyes.\n\nYours always,\n{{playerName}}`,
      de: `Meine liebste Anna,\n\nTante Hannelore hat mich deine Zeilen über Ursulas Onkel vom Theater lesen lassen. Bitte unternimm nichts leichtfertig allein – doch wenn du es ernst meinst, auf westlicher Seite bereitzustehen, antworte mir offen über Hannelore. Ich gehe diesen Weg nur, wenn wir ihn beide gemeinsam tragen.\n\nImmer dein\n{{playerName}}`,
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
      en: `{{playerName}},\n\nI thought long and hard before giving Aunt Hannelore this answer. Ursula’s uncle—old Herr Kästner from the Charlottenburg stage crew—checked the old canal warehouse span again last night. It terrifies me, and I still wish the streets would simply open on their own. Yet if every crossing locks shut this winter, I will not sit helplessly behind a café window while you face it alone.\n\nTell Hannelore if you choose the High Wire. I will be waiting on the western roof.\n\nWith all my love,\nAnna`,
      de: `{{playerName}},\n\nich habe lange nachgedacht, bevor ich Tante Hannelore diese Antwort mitgab. Ursulas Onkel vom Bühnenbau hat die alten Giebel am Kanal noch einmal geprüft. Es macht mir Angst – doch wenn sich alles bis zum Winter weiter schließt, werde ich nicht untätig warten.\n\nSag Hannelore Bescheid, falls du den Drahtseilakt wählst. Ich stehe auf der westlichen Seite.\n\nIn tiefer Liebe,\nAnna`,
    },
    direction: 'incoming',
    read: false,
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
      en: 'Committed to crossing at night along Hannes Kroll’s unfinished freight siding north of Pankow.',
      de: 'Entschlossen, nachts über Hannes Krolls noch nicht vollständig vermauertes Gütergleis bei Pankow zu gehen.',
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
      en: 'Committed to Martin Brandt’s hospital transport arranged quietly through Frau Gerda Lindner.',
      de: 'Entschlossen, Martin Brandts über Frau Lindner vermittelten Krankentransport durch die Kontrolle zu wagen.',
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
      en: 'Joined Klara Hoffmann, Heinrich Voss, and West Berlin organizer Friedrich Weber in the northern cellar passage.',
      de: 'Mit Klara Hoffmann, Heinrich Voss und dem West-Berliner Koordinator Friedrich Weber den unterirdischen Gang gewählt.',
    },
  },
  camp_d_committed: {
    id: 'camp_d_committed',
    category: 'decision',
    epistemicStatus: 'personal',
    title: {
      en: 'Campaign Decision: Der Drahtseilakt',
      de: 'Entschluss: Der Drahtseilakt',
    },
    body: {
      en: 'Entered the joint rooftop passage above the canal with Aunt Hannelore, Sabine Richter, and Anna waiting directly across the divide.',
      de: 'Gemeinsam mit Tante Hannelore, Sabine Richter und Anna auf der anderen Dachseite den Drahtseilakt gewagt.',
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
      en: 'Fictional outcome: Emerged in a western cellar welcomed by Friedrich Weber alongside Klara Hoffmann and Heinrich Voss’s circle, then walked straight into Anna’s arms.',
      de: 'Fiktiver Ausgang: Gemeinsam mit Klara Hoffmann und Heinrich Voss’ Kreis in Friedrich Webers West-Berliner Keller angekommen und Anna wiedergefunden.',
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
    sound: { en: 'Typewriter Sound', de: 'Schreibmaschinengeräusch' },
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

import {
  EscapeRouteId,
  LocalizedText,
  RouteProgress,
  Rumor,
  RumorReliability,
  RumorSource,
} from '../types/game';

export const RUMOR_RELIABILITY_LABELS: Record<RumorReliability, LocalizedText> = {
  unconfirmed: {
    en: 'Unconfirmed rumor',
    de: 'Unbestätigtes Gerücht',
  },
  secondhand: {
    en: 'Secondhand information',
    de: 'Information aus zweiter Hand',
  },
  trusted: {
    en: 'From a trusted acquaintance',
    de: 'Von einer vertrauenswürdigen Person',
  },
  confirmed: {
    en: 'Confirmed story information',
    de: 'Bestätigte Information',
  },
};

export const RUMOR_SOURCE_LABELS: Record<RumorSource, LocalizedText> = {
  pub: { en: 'Pub talk', de: 'Kneipengespräch' },
  friends: { en: 'Friend', de: 'Freundeskreis' },
  work: { en: 'Workplace', de: 'Betrieb' },
  letter: { en: 'Correspondence', de: 'Briefwechsel' },
  gathering: { en: 'Social gathering', de: 'Treffen im Hinterzimmer' },
  event: { en: 'Story encounter', de: 'Begegnung' },
  street: { en: 'Street observation', de: 'Beobachtung' },
};

export const ROUTE_METADATA: Record<
  EscapeRouteId,
  {
    id: EscapeRouteId;
    germanTitle: string;
    title: LocalizedText;
    summary: LocalizedText;
  }
> = {
  over_the_wall: {
    id: 'over_the_wall',
    germanTitle: 'Über die Mauer',
    title: {
      en: 'Route A: Über die Mauer — Over the Wall',
      de: 'Weg A: Über die Mauer',
    },
    summary: {
      en: 'A direct nocturnal crossing near an overgrown northern freight siding, learned from railway shunter Hannes Kroll.',
      de: 'Ein direkter nächtlicher Übergang an einem verwilderten nördlichen Gütergleis, vermittelt durch den Rangierer Hannes Kroll.',
    },
  },
  smuggled_out: {
    id: 'smuggled_out',
    germanTitle: 'Im Kofferraum',
    title: {
      en: 'Route B: Im Kofferraum — Smuggled Out',
      de: 'Weg B: Im Kofferraum',
    },
    summary: {
      en: 'Concealed transport across the sector checkpoint inside licensed medical-supply driver Martin Brandt’s vehicle—built entirely on personal discretion.',
      de: 'Versteckte Fahrt über den Kontrollpunkt im Lieferwagen des Medizintransport-Fahrers Martin Brandt – ganz auf persönliches Vertrauen gebaut.',
    },
  },
  the_tunnel: {
    id: 'the_tunnel',
    germanTitle: 'Der Tunnel',
    title: {
      en: 'Route C: Der Tunnel — The Tunnel',
      de: 'Weg C: Der Tunnel',
    },
    summary: {
      en: 'An underground passage excavated silently by Klara’s friend Heinrich Voss and a small student circle beneath northern Mitte.',
      de: 'Ein unterirdischer Stollen, den Klaras Bekannter Heinrich Voss mit einer kleinen Gruppe im Norden von Mitte gräbt.',
    },
  },
  high_wire: {
    id: 'high_wire',
    germanTitle: 'Der Drahtseilakt',
    title: {
      en: 'Route D: Der Drahtseilakt — The High Wire',
      de: 'Weg D: Der Drahtseilakt',
    },
    summary: {
      en: 'A daring, fragile arrangement coordinated directly with Anna in West Berlin and her theatrical rigging contact through Aunt Hannelore.',
      de: 'Ein waghalsiges, gemeinsam mit Anna in West-Berlin und einem Bühnenarbeiter abgestimmtes Vorhaben über Tante Hannelores Postweg.',
    },
  },
  patience: {
    id: 'patience',
    germanTitle: 'Die Geduld',
    title: {
      en: 'Route E: Die Geduld — Patience',
      de: 'Weg E: Die Geduld',
    },
    summary: {
      en: 'Choosing not to risk death or imprisonment at the border—enduring the separation and waiting for history to turn.',
      de: 'Die bewusste Entscheidung, kein tödliches Risiko an der Grenze einzugehen – sondern auszuharren und auf einen Wandel zu warten.',
    },
  },
};

export function createInitialRoutes(): Record<EscapeRouteId, RouteProgress> {
  return {
    over_the_wall: {
      routeId: 'over_the_wall',
      discovered: false,
      available: false,
      charactersIntroduced: [],
      conversationsCompleted: [],
      trustEstablished: false,
      eventsCompleted: [],
      outcome: 'undecided',
    },
    smuggled_out: {
      routeId: 'smuggled_out',
      discovered: false,
      available: false,
      charactersIntroduced: [],
      conversationsCompleted: [],
      trustEstablished: false,
      eventsCompleted: [],
      outcome: 'undecided',
    },
    the_tunnel: {
      routeId: 'the_tunnel',
      discovered: false,
      available: false,
      charactersIntroduced: [],
      conversationsCompleted: [],
      trustEstablished: false,
      eventsCompleted: [],
      outcome: 'undecided',
    },
    high_wire: {
      routeId: 'high_wire',
      discovered: false,
      available: false,
      charactersIntroduced: [],
      conversationsCompleted: [],
      trustEstablished: false,
      eventsCompleted: [],
      outcome: 'undecided',
    },
    patience: {
      routeId: 'patience',
      discovered: false,
      available: true,
      charactersIntroduced: [],
      conversationsCompleted: [],
      trustEstablished: true,
      eventsCompleted: [],
      outcome: 'undecided',
    },
  };
}

export const RUMOR_TEMPLATES: Record<string, Rumor> = {
  // Atmospheric & False Rumors (Do NOT open viable escape routes)
  rumor_barge_coal: {
    id: 'rumor_barge_coal',
    title: {
      en: 'Coal Barges at the Osthafen Lock',
      de: 'Kohlenkähne an der Osthafen-Schleuse',
    },
    body: {
      en: 'Deckhands at Zur Eckkneipe muttered that river barges still cross sectors—though guards now probe coal holds with long iron rods.',
      de: 'Schiffer in der Eckkneipe murmelten, Kohlenkähne passierten noch die Schleuse – allerdings stechen Posten mit Eisenstangen durch die Ladung.',
    },
    source: 'pub',
    reliability: 'unconfirmed',
    leadsToRoute: null,
  },
  rumor_diplomatic_plates: {
    id: 'rumor_diplomatic_plates',
    title: {
      en: 'Parked Western Sedans Near Friedrichstraße',
      de: 'Westliche Wagen nahe der Friedrichstraße',
    },
    body: {
      en: 'A loud regular claimed foreign drivers leave trunks unlocked near the station—almost certainly pub bravado or a trap.',
      de: 'Ein Stammgast prahlte, ausländische Fahrer ließen nahe dem Bahnhof Kofferräume offen – höchstwahrscheinlich Kneipengerede oder eine Falle.',
    },
    source: 'pub',
    reliability: 'unconfirmed',
    leadsToRoute: null,
    isFalseLead: true,
  },
  rumor_sewer_welding: {
    id: 'rumor_sewer_welding',
    title: {
      en: 'Welded Drainage Grates Under Mitte',
      de: 'Zugeschweißte Schächte unter Mitte',
    },
    body: {
      en: 'Older fitters at Treptow report municipal brigades welding heavy steel bars across every canal and storm conduit linking Mitte to the West.',
      de: 'Ältere Monteure in Treptow berichten, dass städtische Brigaden alle Gitter in den Kanälen unter Mitte zuschweißen.',
    },
    source: 'work',
    reliability: 'secondhand',
    leadsToRoute: null,
  },

  // Route A: Over the Wall (Über die Mauer)
  rumor_freight_sidings: {
    id: 'rumor_freight_sidings',
    title: {
      en: 'Overgrown Freight Yard Beyond Pankow',
      de: 'Verwachsenes Gütergleis hinter Pankow',
    },
    body: {
      en: 'Dieter heard from a former railway shunter, Hannes Kroll, that weeds and brick rubble still obscure an old freight spur before the concrete crews arrive.',
      de: 'Dieter hörte von dem Rangierer Hannes Kroll, dass hinter einem alten Gütergleis noch keine durchgehende Mauer steht.',
    },
    source: 'work',
    reliability: 'trusted',
    leadsToRoute: 'over_the_wall',
  },
  rumor_wall_patrol_gap: {
    id: 'rumor_wall_patrol_gap',
    title: {
      en: 'Hannes’s Nocturnal Crossing Window',
      de: 'Hannes’ nächtliche Lücke am Bahndamm',
    },
    body: {
      en: 'Hannes Kroll showed you where watchtower arcs miss a sunken siding embankment during shift changes—perilous, direct, and closing within days.',
      de: 'Hannes Kroll bestätigte dir eine Stelle am Bahndamm, wo die Scheinwerfer beim Wachwechsel kurz aussetzen – direkt, lebensgefährlich und bald vermauert.',
    },
    source: 'event',
    reliability: 'confirmed',
    leadsToRoute: 'over_the_wall',
  },

  // Route B: Smuggled Out (Im Kofferraum)
  rumor_hospital_van: {
    id: 'rumor_hospital_van',
    title: {
      en: 'Medical Supply Runs Across the Sector',
      de: 'Medizinische Lieferfahrten durch die Sektoren',
    },
    body: {
      en: 'Frau Lindner whispered that her nephew’s friend, Martin Brandt, still drives sterile medical crates past checkpoint barriers on rare hospital permits.',
      de: 'Frau Lindner flüsterte, ein Bekannter ihres Neffen – Martin Brandt – fahre noch mit Sondergenehmigung medizinische Vorräte über die Grenze.',
    },
    source: 'friends',
    reliability: 'trusted',
    leadsToRoute: 'smuggled_out',
  },
  rumor_brandt_trunk: {
    id: 'rumor_brandt_trunk',
    title: {
      en: 'Martin Brandt’s Rear Compartment',
      de: 'Martin Brandts Ladefläche',
    },
    body: {
      en: 'After testing your discretion, Martin admitted he can hide one person under false-bottomed supply cases—if you trust him enough to climb inside blind.',
      de: 'Nachdem du sein Vertrauen gewonnen hast, räumte Martin ein, dass unter den Kisten im Wagen Platz für einen Menschen wäre.',
    },
    source: 'event',
    reliability: 'confirmed',
    leadsToRoute: 'smuggled_out',
  },

  // Route C: The Tunnel (Der Tunnel)
  rumor_cellar_digging: {
    id: 'rumor_cellar_digging',
    title: {
      en: 'Whispers of Cellar Digging Near Mitte',
      de: 'Gerüchte über Kellerarbeiten nahe Mitte',
    },
    body: {
      en: 'At a quiet Friedrichshain gathering, someone mentioned engineering students hauling damp sand bags out of an abandoned courtyard cellar at night.',
      de: 'Bei einem stillen Treffen in Friedrichshain fiel das Wort über Studenten, die nachts feuchten Sand aus einem Hinterhofkeller schaffen.',
    },
    source: 'gathering',
    reliability: 'secondhand',
    leadsToRoute: 'the_tunnel',
  },
  rumor_tunnel_crew: {
    id: 'rumor_tunnel_crew',
    title: {
      en: 'Heinrich Voss’s Tunnel Cooperative',
      de: 'Heinrich Voss’ Tunnelgruppe',
    },
    body: {
      en: 'Heinrich Voss confirmed an organized tunnel beneath a northern side street—relying on rotating diggers, shoring timber, and absolute group silence.',
      de: 'Heinrich Voss bestätigte ein gemeinsames Tunnelprojekt unter einer Seitenstraße im Norden – abhängig von Vertrauen und strengstem Schweigen.',
    },
    source: 'friends',
    reliability: 'confirmed',
    leadsToRoute: 'the_tunnel',
  },

  // Route D: The High Wire (Der Drahtseilakt)
  rumor_church_relay: {
    id: 'rumor_church_relay',
    title: {
      en: 'Parish Couriers & Aunt Hannelore’s Circle',
      de: 'Gemeinde-Boten über Tante Hannelore',
    },
    body: {
      en: 'Sabine’s sewing circle spoke of older relatives in Potsdam and Charlottenburg who still exchange unsealed notes outside official mail sacks.',
      de: 'Sabines Nähkreis erwähnte ältere Verwandte in Potsdam und Charlottenburg, die noch persönliche Grüße jenseits der Postwege weitergeben.',
    },
    source: 'friends',
    reliability: 'secondhand',
    leadsToRoute: 'high_wire',
  },
  rumor_high_wire_span: {
    id: 'rumor_high_wire_span',
    title: {
      en: 'Anna’s Mention of an Old Theater Rigger',
      de: 'Annas Hinweis auf einen alten Bühnenarbeiter',
    },
    body: {
      en: 'Through Aunt Hannelore’s private note, Anna wrote that Ursula’s uncle—a retired Varieté stage rigger—spoke strangely of high warehouse gables along the canal.',
      de: 'In einer Nachricht über Tante Hannelore schrieb Anna von Ursulas Onkel, einem alten Bühnenmechaniker, und hohen Speicher-Giebeln am Kanal.',
    },
    source: 'letter',
    reliability: 'trusted',
    leadsToRoute: 'high_wire',
  },
  rumor_high_wire_agreed: {
    id: 'rumor_high_wire_agreed',
    title: {
      en: 'Anna’s Signal From West Berlin',
      de: 'Annas Zusage aus West-Berlin',
    },
    body: {
      en: 'Anna confirmed she will personally stand on the western rooftop with the stage rigger’s crew if you decide to risk the High Wire.',
      de: 'Anna hat zugesagt, selbst auf westlicher Seite bereitzustehen, falls du dich für den Drahtseilakt entscheidest.',
    },
    source: 'letter',
    reliability: 'confirmed',
    leadsToRoute: 'high_wire',
  },
};

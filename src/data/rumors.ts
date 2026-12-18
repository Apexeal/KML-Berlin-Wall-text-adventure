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
      en: 'A concealed checkpoint crossing arranged through cold intermediary Thomas Berger after earning mechanic Klaus Richter’s trust—marked by secrecy and uncertainty.',
      de: 'Ein verdeckter Fahrzeugübergang, vermittelt über den kühlen Zwischenhändler Thomas Berger nach wachsendem Vertrauen zum Mechaniker Klaus Richter.',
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
      en: 'An underground passage coordinated from West Berlin by Michael Weber for his East Berlin brother Friedrich Weber, Friedrich’s family, and a small trusted circle.',
      de: 'Ein unterirdischer Weg, den Michael Weber von West-Berlin aus für seinen Ost-Berliner Bruder Friedrich Weber, dessen Familie und einen kleinen vertrauten Kreis vorbereitet.',
    },
  },
  high_wire: {
    id: 'high_wire',
    germanTitle: 'Der Drahtseilakt',
    title: {
      en: 'Route D: Der Drahtseilakt — The Zipline Escape',
      de: 'Weg D: Der Drahtseilakt – Flucht per Seilbahn',
    },
    summary: {
      en: 'An unconventional rooftop zipline crossing conceived and quietly prepared by Anna from West Berlin, carried forward only if both of you agree.',
      de: 'Eine von Anna selbst in West-Berlin erdachte und vorbereitete Überquerung per Seilbahn zwischen erhöhten Gebäuden – nur gemeinsam gewagt.',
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
  rumor_klaus_shared_hope: {
    id: 'rumor_klaus_shared_hope',
    title: {
      en: 'Klaus Richter’s Confided Hope',
      de: 'Klaus Richters anvertraute Hoffnung',
    },
    body: {
      en: 'Over quiet café tables at Senefelderplatz, your coworker Klaus Richter admitted he has been thinking of escaping across to West Berlin himself—before winter closes every northern gap.',
      de: 'Bei ruhigen Gesprächen im Café am Senefelderplatz gestand dein Kollege Klaus Richter, dass er selbst daran denkt, noch vor dem Winter nach West-Berlin zu gehen.',
    },
    source: 'friends',
    reliability: 'trusted',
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
      en: 'Vehicle Crossing Through an Intermediary',
      de: 'Fahrzeugübergang über einen Vermittler',
    },
    body: {
      en: 'After earning mechanic Klaus Richter’s trust, he admitted he knows someone professionally—Thomas Berger—who arranges quiet crossings by vehicle under strict secrecy and uncertainty.',
      de: 'Nachdem echtes Vertrauen gewachsen war, deutete der Mechaniker Klaus Richter an, über jemanden – Thomas Berger – verdeckte Fahrzeugübergänge zu kennen.',
    },
    source: 'friends',
    reliability: 'trusted',
    leadsToRoute: 'smuggled_out',
  },
  rumor_thomas_arrangement: {
    id: 'rumor_thomas_arrangement',
    title: {
      en: 'Thomas Berger’s Conditional Arrangement',
      de: 'Thomas Bergers ungewisse Vermittlung',
    },
    body: {
      en: 'At Klaus’s garage, Thomas Berger agreed only to look for a crossing opening over an uncertain period—promising neither timetable nor warmth.',
      de: 'In Klaus’ Werkstatt sagte Thomas Berger nur zu, über ungewisse Zeit eine Möglichkeit zu prüfen – ohne festen Termin und ohne falsche Zusagen.',
    },
    source: 'event',
    reliability: 'confirmed',
    leadsToRoute: 'smuggled_out',
  },

  // Route C: The Tunnel (Der Tunnel)
  rumor_cellar_digging: {
    id: 'rumor_cellar_digging',
    title: {
      en: 'Friedrich’s Confidence About a Western Group',
      de: 'Friedrichs Hinweis auf eine Gruppe im Westen',
    },
    body: {
      en: 'After earning his quiet trust, Friedrich Weber confided that people in West Berlin are organizing an underground passage—leaving the details guarded until confirmation arrives.',
      de: 'Nachdem echtes Vertrauen gewachsen war, deutete Friedrich Weber an, dass Bekannte in West-Berlin an einem Tunnel arbeiten – noch ohne Namen zu nennen.',
    },
    source: 'friends',
    reliability: 'trusted',
    leadsToRoute: 'the_tunnel',
  },
  rumor_tunnel_crew: {
    id: 'rumor_tunnel_crew',
    title: {
      en: 'Michael Weber’s Confirmed Tunnel Circle',
      de: 'Michael Webers bestätigte Tunnelgruppe',
    },
    body: {
      en: 'Friedrich revealed his brother Michael Weber in Wedding is coordinating the passage for Friedrich’s family and invited you to wait with them until final word arrives.',
      de: 'Friedrich offenbarte, dass sein Bruder Michael Weber im Wedding den Weg für Friedrichs Familie vorbereitet, und lud dich in die Wartegruppe ein.',
    },
    source: 'friends',
    reliability: 'confirmed',
    leadsToRoute: 'the_tunnel',
  },

  // Route D: Der Drahtseilakt — The Zipline Escape
  rumor_church_relay: {
    id: 'rumor_church_relay',
    title: {
      en: 'Parish Couriers & Aunt Hannelore’s Circle',
      de: 'Gemeinde-Boten über Tante Hannelore',
    },
    body: {
      en: 'Sabine’s sewing circle spoke of older relatives in Potsdam and Charlottenburg who still exchange unsealed family letters outside official mail sacks.',
      de: 'Sabines Nähkreis erwähnte ältere Verwandte in Potsdam und Charlottenburg, die noch persönliche Briefe jenseits der Postwege weitergeben.',
    },
    source: 'friends',
    reliability: 'secondhand',
    leadsToRoute: null,
  },
  rumor_high_wire_span: {
    id: 'rumor_high_wire_span',
    title: {
      en: 'Anna’s Zipline Proposal Across the Divide',
      de: 'Annas eigener Seilbahn-Gedanke',
    },
    body: {
      en: 'Through private letters, Anna began developing an unconventional plan of her own—stretching a quiet line high above a narrow canal boundary where street barriers cannot reach.',
      de: 'In ihren Briefen entwickelte Anna selbst den ungewöhnlichen Gedanken, hoch über einem schmalen Grenzabschnitt eine Seilverbindung vorzubereiten.',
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
      en: 'Anna confirmed her preparations on the western side are ready and that she will stand waiting across the gap if you choose the Zipline Escape.',
      de: 'Anna hat bestätigt, dass auf westlicher Seite alles vorbereitet ist und sie selbst auf der anderen Seite auf dein Zeichen wartet.',
    },
    source: 'letter',
    reliability: 'confirmed',
    leadsToRoute: 'high_wire',
  },
};

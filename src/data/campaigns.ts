import { GameState, StoryNode } from '../types/game';

function resolveCampaignAOutcome(state: GameState): string {
  const hannesTrust =
    state.knownCharacters.find((c) => c.id === 'hannes')?.trust ?? 30;
  const rushed =
    Boolean(state.storyFlags.camp_a_rushed_early) ||
    Boolean(state.storyFlags.camp_a_panicked_wire);
  const careful =
    Boolean(state.storyFlags.camp_a_waited_interval) &&
    Boolean(state.storyFlags.camp_a_steady_crossing);
  const suspicionScore =
    state.officialAttention +
    (state.storyFlags.camp_a_rushed_early ? 14 : 0) +
    (state.storyFlags.camp_a_panicked_wire ? 20 : 0) -
    (hannesTrust >= 50 ? 6 : 0) -
    (state.escapePreparation >= 25 ? 4 : 0);

  if (rushed || !careful || suspicionScore >= 28) {
    return 'camp_a_outcome_a2';
  }
  return 'camp_a_outcome_a1';
}

function resolveCampaignBOutcome(state: GameState): string {
  const martinTrust =
    state.knownCharacters.find((c) => c.id === 'martin')?.trust ?? 30;
  const lindnerTrust =
    state.knownCharacters.find((c) => c.id === 'lindner')?.trust ?? 35;
  const indiscreet =
    Boolean(state.storyFlags.camp_b_nervous_loading) ||
    Boolean(state.storyFlags.camp_b_shifted_checkpoint);
  const highHeat =
    state.officialAttention >= 26 ||
    Boolean(state.storyFlags.authority_visited_home) ||
    Boolean(state.storyFlags.boettcher_antagonized && state.officialAttention >= 18);

  if (indiscreet || highHeat || martinTrust < 30 || lindnerTrust < 40) {
    return 'camp_b_outcome_b2';
  }
  return 'camp_b_outcome_b1';
}

function resolveCampaignCOutcome(state: GameState): string {
  const heinrichTrust =
    state.knownCharacters.find((c) => c.id === 'heinrich')?.trust ?? 30;
  const klaraTrust =
    state.knownCharacters.find((c) => c.id === 'klara')?.trust ?? 30;
  const careless =
    Boolean(state.storyFlags.camp_c_ignored_seepage) ||
    Boolean(state.storyFlags.camp_c_rushed_crawl);
  const highHeat = state.officialAttention >= 30;

  if (careless || highHeat || heinrichTrust < 35 || klaraTrust < 35) {
    return 'camp_c_outcome_c2';
  }
  return 'camp_c_outcome_c1';
}

function resolveCampaignDOutcome(state: GameState): string {
  const annaTrust = state.annaProfile?.trust ?? 80;
  const annaCloseness =
    state.annaProfile?.closeness ?? state.relationshipWithAnna ?? 80;
  const brokenSteady = Boolean(
    state.annaProfile?.promises.some(
      (p) => p.id === 'promise_stay_steady' && p.status === 'broken'
    )
  );
  const actedAgainstAnna =
    Boolean(state.storyFlags.camp_d_ignored_anna_warning) ||
    Boolean(state.storyFlags.camp_d_rushed_span);

  if (
    actedAgainstAnna ||
    annaTrust < 72 ||
    annaCloseness < 72 ||
    (brokenSteady && state.officialAttention >= 20) ||
    state.officialAttention >= 32
  ) {
    return 'camp_d_outcome_d2';
  }
  return 'camp_d_outcome_d1';
}

export const CAMPAIGN_NODES: Record<string, StoryNode> = {
  // =========================================================================
  // CAMPAIGN A: ÜBER DIE MAUER (OVER THE WALL)
  // =========================================================================
  camp_a_intro: {
    id: 'camp_a_intro',
    locationId: 'apartment',
    time: '18:40',
    timePeriod: 'evening',
    onEnterEffects: {
      setCampaign: { routeId: 'over_the_wall', stage: 'briefing' },
      addJournalEntries: ['camp_a_committed'],
    },
    paragraphs: [
      {
        en: 'Two evenings after Checkpoint Charlie, Dieter König knocks softly on your third-floor door after dark instead of calling upstairs. Inside the kitchen, he lays a grease-stained railway timecard beside your cold teacup.',
        de: 'Zwei Abende nach dem Panzeraufmarsch am Checkpoint Charlie klopft Dieter König leise an deine Tür im dritten Stock, statt durch das Treppenhaus zu rufen. In der Küche legt er eine ölverschmierte Schichtkarte neben die kalte Teetasse.',
      },
      {
        en: '“Hannes says concrete trucks arrived at the Pankow yard siding this afternoon,” Dieter says without sitting down. “By Monday they’ll seal the last gap behind the coal shed. If you’re going over, it has to be tomorrow night or never.”',
        de: '„Hannes sagt, heute Nachmittag seien Betonlaster am Pankower Gütergleis vorgefahren“, sagt Dieter im Stehen. „Bis Montag schließen sie die letzte Lücke hinter dem Kohlenschuppen. Wenn du gehst, dann morgen Nacht oder nie.“',
      },
    ],
    dialogue: [
      {
        id: 'camp_a_dieter_briefing',
        speaker: { en: 'Dieter König', de: 'Dieter König' },
        text: {
          en: '“Don’t show up at Hall 3 looking like a man packing his room. Leave your key where it won’t start Böttcher screaming before midnight, and listen to Hannes out on the gravel.”',
          de: '„Komm morgen nicht nach Halle 3 wie jemand, der seine Siebensachen packt. Mach zu Hause kein Aufsehen vor Böttcher, und hör draußen auf dem Schotter genau auf Hannes.“',
        },
      },
    ],
    choices: [
      {
        id: 'camp_a_go_farewell',
        text: {
          en: 'Thank Dieter quietly and prepare your room without drawing notice',
          de: 'Dieter still danken und das Zimmer unauffällig vorbereiten',
        },
        nextNodeId: 'camp_a_farewell',
        effects: {
          setFlags: { camp_a_dieter_farewell: true },
          setCampaignStage: 'farewell',
          advanceToNextMorning: true,
        },
      },
    ],
  },

  camp_a_farewell: {
    id: 'camp_a_farewell',
    locationId: 'apartment',
    time: '19:50',
    timePeriod: 'evening',
    paragraphs: [
      {
        en: 'The next evening arrives under damp October mist. You wear dark wool trousers, laced work boots, and carry only your Personalausweis, Anna’s worn photograph from Müggelsee, and the letters wrapped flat inside your coat lining.',
        de: 'Der nächste Abend sinkt in feuchtem Oktobernebel herab. Du trägst dunkle Arbeitshosen, fest geschnürte Stiefel und nimmst nur deinen Personalausweis, Annas Foto vom Müggelsee und die Briefe flach im Mantelfutter mit.',
      },
      {
        en: 'On the landing below, Frau Lindner’s parlor radio murmurs softly. How do you leave Dunckerstraße?',
        de: 'Im Stockwerk darunter summt leise Frau Lindners Radio. Wie verlässt du die Dunckerstraße?',
      },
    ],
    choices: [
      {
        id: 'camp_a_leave_quietly',
        text: {
          en: 'Walk past the stairwell calmly with an empty repair satchel as if called to an evening fuse fault',
          de: 'Ruhig mit leerer Werkzeugtasche die Treppe hinabgehen, als gingest du zu einer späten Störung',
        },
        nextNodeId: 'camp_a_yard',
        effects: {
          setLocation: 'freight_yard',
          setPeriod: 'night',
          setTime: '22:45',
          setCampaignStage: 'freight_yard',
        },
      },
      {
        id: 'camp_a_knock_lindner',
        text: {
          en: 'Pause at Frau Lindner’s door to hand back an old borrowed jar so she remembers nothing odd',
          de: 'Kurz an Frau Lindners Tür klopfen und ein geliehenes Einmachglas zurückgeben',
        },
        nextNodeId: 'camp_a_yard',
        effects: {
          officialAttentionDelta: -2,
          setLocation: 'freight_yard',
          setPeriod: 'night',
          setTime: '22:55',
          setCampaignStage: 'freight_yard',
        },
      },
    ],
  },

  camp_a_yard: {
    id: 'camp_a_yard',
    locationId: 'freight_yard',
    time: '23:10',
    timePeriod: 'night',
    paragraphs: [
      {
        en: 'Behind the dead brick signal shed north of Pankow, frost smells sharp on the steel rails. Hannes Kroll crouches beside a rusted switch lever in a dark oilskin jacket, listening to the distant clank of shunting cars half a mile south.',
        de: 'Hinter dem verlassenen Ziegel-Stellwerk nördlich von Pankow riecht der Frost scharf auf den Stahlschienen. Hannes Kroll kauert in dunkler Wachsjacke neben einem verrosteten Weichenhebel und lauscht in die Dunkelheit.',
      },
      {
        en: '“Patrol passes the concrete post every twenty minutes,” Hannes murmurs, pointing toward the boundary ditch where low barbed wire meets stacked masonry blocks. “Their second man always lingers by the brazier for two minutes before turning north. Do we wait out one full pass to verify tonight’s rhythm, or move right after their flashlights pass the shed?”',
        de: '„Die Streife kommt alle zwanzig Minuten am Betonpfosten vorbei“, murmelt Hannes und deutet auf die Grabenböschung, wo niedriger Stacheldraht an gestapelte Mauersteine stößt. „Warten wir einen vollen Umlauf ab, um ihren Takt heute sicher zu kennen, oder gehen wir sofort nach dem ersten Lichtkegel?“',
      },
    ],
    dialogue: [
      {
        id: 'camp_a_hannes_watch',
        speaker: { en: 'Hannes Kroll', de: 'Hannes Kroll' },
        text: {
          en: '“Your call, {{playerName}}. Once we drop into the gravel cut, there isn’t any walking back to Prenzlauer Berg.”',
          de: '„Deine Entscheidung, {{playerName}}. Sobald wir unten im Schotterbett liegen, gibt es keinen Rückweg nach Prenzlauer Berg mehr.“',
        },
      },
    ],
    choices: [
      {
        id: 'camp_a_wait_patrol',
        text: {
          en: 'Stay flat in the weeds and time one full patrol cycle by your watch first',
          de: 'Flach im Unkraut bleiben und zuerst einen vollen Streifengang mit der Uhr abstoppen',
        },
        nextNodeId: 'camp_a_crossing',
        effects: {
          setFlags: { camp_a_waited_interval: true },
          updateCharacterState: { characterId: 'hannes', trustDelta: 8 },
          setCampaignStage: 'wire_crossing',
        },
      },
      {
        id: 'camp_a_move_early',
        text: {
          en: 'Insist on moving immediately before fog lifts or the midnight relief shift arrives',
          de: 'Sofort losziehen, bevor der Nebel sich lichtet oder die Mitternachtswache aufzieht',
        },
        nextNodeId: 'camp_a_crossing',
        effects: {
          setFlags: { camp_a_rushed_early: true },
          updateCharacterState: { characterId: 'hannes', trustDelta: -8 },
          setCampaignStage: 'wire_crossing',
        },
      },
    ],
  },

  camp_a_crossing: {
    id: 'camp_a_crossing',
    locationId: 'freight_yard',
    time: '23:38',
    timePeriod: 'night',
    paragraphs: (state) => [
      state.storyFlags.camp_a_waited_interval
        ? {
            en: 'Waiting out the cycle pays off: you hear the patrol boots pause exactly where Hannes predicted—two cigarettes glowing faintly near the brazier before the beam swings south toward Bornholmer.',
            de: 'Das Abwarten zahlt sich aus: Genau wie Hannes sagte, verweilt die Streife kurz am Kohlenbecken, ehe ihr Scheinwerferkegel nach Süden schwenkt.',
          }
        : {
            en: 'Moving without checking the relief rotation leaves you guessing in the mist. Halfway across the damp ballast, a second distant flashlight flickers closer along the brick shed than Hannes expected.',
            de: 'Ohne den genauen Takt abgewartet zu haben, tappt ihr im Nebel vorwärts. Auf halbem Weg über den Schotter zuckt ein zweiter Lichtkegel näher am Ziegelschuppen auf als erwartet.',
          },
      {
        en: 'Right ahead lies the shallow boundary ditch and the low double coil before western embankment scrub. When Hannes raises two fingers for the sprint—and his wool coat snags briefly on loose wire beside a wooden post—what do you do?',
        de: 'Unmittelbar vor euch liegt der flache Graben mit den doppelten Drahtrollen vor dem westlichen Gebüsch. Als Hannes zwei Finger zum Zeichen hebt – und sein Mantelärmel kurz an losem Draht hängenbleibt – wie handelst du?',
      },
    ],
    choices: [
      {
        id: 'camp_a_steady_help',
        text: {
          en: 'Stay low, unhook Hannes’s sleeve calmly without rattling the wire, and cross together',
          de: 'Tief bleiben, Hannes’ Ärmel ruhig vom Draht lösen ohne Lärm zu schlagen und gemeinsam hinübersteigen',
        },
        nextNodeId: resolveCampaignAOutcome,
        effects: {
          setFlags: {
            camp_a_steady_crossing: true,
            camp_a_protected_hannes: true,
          },
          updateCharacterState: { characterId: 'hannes', trustDelta: 10 },
        },
      },
      {
        id: 'camp_a_panic_sprint',
        text: {
          en: 'Break into an all-out sprint straight across the gravel toward the western fence',
          de: 'Alles auf eine Karte setzen und im vollen Lauf über den Schotter vorstürmen',
        },
        nextNodeId: resolveCampaignAOutcome,
        effects: {
          setFlags: {
            camp_a_panicked_wire: true,
            camp_a_protected_hannes: true,
          },
        },
      },
    ],
  },

  camp_a_outcome_a1: {
    id: 'camp_a_outcome_a1',
    locationId: 'west_berlin_charlottenburg',
    time: '00:15',
    timePeriod: 'night',
    onEnterEffects: {
      triggerEnding: 'A1',
    },
    paragraphs: [
      {
        en: 'The wire gives cleanly without a metallic twang. Seconds later both of you drop quietly down the western cinder bank into Reinickendorf.',
        de: 'Der Draht gibt lautlos nach. Sekunden später lasst ihr euch still die westliche Böschung nach Reinickendorf hinabgleiten.',
      },
    ],
    choices: [],
  },

  camp_a_outcome_a2: {
    id: 'camp_a_outcome_a2',
    locationId: 'detention_interrogation',
    time: '23:55',
    timePeriod: 'night',
    onEnterEffects: {
      triggerEnding: 'A2',
    },
    paragraphs: [
      {
        en: 'Metal wire snaps taut against the gravel. Seconds later a trip-flare hisses overhead, bleaching the rails blinding white.',
        de: 'Metalldraht schnellt über dem Schotter zurück. Augenblicke später zischt eine Leuchtrakete auf und taucht die Gleise in grelles Licht.',
      },
    ],
    choices: [],
  },

  // =========================================================================
  // CAMPAIGN B: IM KOFFERRAUM (SMUGGLED OUT)
  // =========================================================================
  camp_b_intro: {
    id: 'camp_b_intro',
    locationId: 'courtyard',
    time: '17:45',
    timePeriod: 'evening',
    onEnterEffects: {
      setCampaign: { routeId: 'smuggled_out', stage: 'preparation' },
      addJournalEntries: ['camp_b_committed'],
    },
    paragraphs: [
      {
        en: 'At dusk on October 28, Frau Lindner waits by the second-floor landing with an empty milk pitcher so any eavesdropper sees ordinary neighborly chatter. Her fingers tremble slightly against the porcelain.',
        de: 'In der Abenddämmerung des 28. Oktober wartet Frau Lindner mit einem leeren Milchtopf auf dem Flur, damit jedes lauschende Ohr nur Alltagsgeplauder hört. Ihre Finger zittern leicht am Porzellan.',
      },
      {
        en: '“Martin Brandt called at the bakery payphone,” she whispers quickly. “Hospital clinic rosters are changing November first. Monday afternoon is his last medical van run under the old permit. He says if you still have a clean head, be behind the Greifswalder yard shed at four.”',
        de: '„Martin Brandt hat vom Münztelefon an der Bäckerei angerufen“, flüstert sie rasch. „Ab ersten November gelten neue Dienstpläne für die Kliniken. Montagnachmittag ist seine letzte Arzneifahrt mit dem alten Passierschein. Wenn du ruhige Nerven hast, sei um vier hinter dem Schuppen an der Greifswalder Straße.“',
      },
    ],
    dialogue: [
      {
        id: 'camp_b_lindner_warn',
        speaker: { en: 'Frau Gerda Lindner', de: 'Frau Gerda Lindner' },
        text: {
          en: '“Remember Martin has two small children in Weißensee. Do not take a suitcase, do not say goodbye in the stairwell, and pray Herr Böttcher stays in his ground-floor parlor.”',
          de: '„Vergiss nicht, Martin hat zwei kleine Kinder in Weißensee. Nimm keinen Koffer mit, verabschiede dich von niemandem im Hausflur und bete, dass Böttcher unten bleibt.“',
        },
      },
    ],
    choices: [
      {
        id: 'camp_b_prepare_apt',
        text: {
          en: 'Nod gratefully, carry her pitcher downstairs as cover, and pack nothing conspicuous',
          de: 'Dankbar nicken und oben im Zimmer nur das Nötigste einstecken',
        },
        nextNodeId: 'camp_b_farewell',
        effects: {
          setFlags: { camp_b_spared_lindner: true },
          setCampaignStage: 'farewell',
          advanceToNextMorning: true,
        },
      },
    ],
  },

  camp_b_farewell: {
    id: 'camp_b_farewell',
    locationId: 'apartment',
    time: '15:10',
    timePeriod: 'afternoon',
    paragraphs: [
      {
        en: 'Monday afternoon smells of wet coal smoke. You leave the brass key on the table beside an unremarkable laundry note, slipping only your Personalausweis, Anna’s photograph, and her folded letters into your coat lining.',
        de: 'Montagnachmittag riecht die Luft nach nassem Kohlenrauch. Du lässt den Wohnungsschlüssel neben einem harmlosen Wäschezettel auf dem Tisch und steckst nur Ausweis, Annas Foto und ihre Briefe ins Mantelfutter.',
      },
      {
        en: 'On the ground floor, Herr Böttcher stands sorting circulars beside the front mailboxes as your footsteps reach the bottom landing.',
        de: 'Unten im Erdgeschoss steht Herr Böttcher neben den Briefkästen und sortiert Rundschreiben, genau als deine Schritte die letzte Stufe erreichen.',
      },
    ],
    choices: [
      {
        id: 'camp_b_calm_greeting',
        text: {
          en: 'Tip your cap evenly, mention an afternoon errand at the post office, and walk out without hurrying',
          de: 'Gleichmütig grüßen, einen Gang zum Postamt erwähnen und ohne Hast hinausgehen',
        },
        nextNodeId: 'camp_b_loading',
        effects: {
          officialAttentionDelta: -2,
          setLocation: 'street_schoenhauser',
          setCampaignStage: 'loading',
        },
      },
      {
        id: 'camp_b_brush_past',
        text: {
          en: 'Keep your collar up and hurry straight out the courtyard door without meeting his eyes',
          de: 'Den Kragen hochschlagen und wortlos rasch aus der Hoftür eilen',
        },
        nextNodeId: 'camp_b_loading',
        effects: {
          officialAttentionDelta: 5,
          behaviorTags: ['neighborConcerns'],
          setLocation: 'street_schoenhauser',
          setCampaignStage: 'loading',
        },
      },
    ],
  },

  camp_b_loading: {
    id: 'camp_b_loading',
    locationId: 'street_schoenhauser',
    time: '16:05',
    timePeriod: 'afternoon',
    paragraphs: [
      {
        en: 'Behind a grey brick pharmacy warehouse off Greifswalder Straße, Martin Brandt’s green panel van idles softly, loaded with strapped wooden crates stenciled with sterilization depot numbers. A false floor space behind the forward bulkhead leaves barely room for knees drawn tight to your chest.',
        de: 'Hinter einem grauen Ziegelschuppen an der Greifswalder Straße läuft Martin Brandts grüner Lieferwagen leise im Stand, beladen mit vernagelten Holzkisten. Hinter der vorderen Trennwand bleibt ein enger Hohlraum – gerade groß genug, die Knie an die Brust zu ziehen.',
      },
      {
        en: 'Before sliding the outer crates shut, Martin studies your face steadily in the dim courtyard light. “If they open the doors at the crossing, it is prison for both of us—no heroics, no lies that collapse under one glance. Tell me straight: are your nerves steady?”',
        de: 'Bevor er die vorderen Kisten davorschiebt, mustert Martin Brandt dein Gesicht im grauen Hoflicht. „Wenn sie die Türen am Schlagbaum öffnen, kostet es uns beide Jahre – kein Heldentum, keine Ausreden. Sag mir offen: Hältst du die Stille aus?“',
      },
    ],
    dialogue: [
      {
        id: 'camp_b_martin_dialogue',
        speaker: { en: 'Martin Brandt', de: 'Martin Brandt' },
        text: {
          en: '“Do not hold your breath so loud they hear you exhale when the engine cuts off. Breathe slow through your nose, and do not shift once I lock the latch.”',
          de: '„Halt die Luft nicht so lange an, dass man dich keuchen hört, wenn der Motor ausgeht. Ruhig durch die Nase atmen und nicht rühren.“',
        },
      },
    ],
    choices: [
      {
        id: 'camp_b_steady_answer',
        text: {
          en: 'Look Martin in the eye, thank him honestly for his courage, and climb silently into the crate recess',
          de: 'Martin fest ansehen, ihm ehrlich für seinen Mut danken und still in das Versteck klettern',
        },
        nextNodeId: 'camp_b_checkpoint',
        effects: {
          updateCharacterState: { characterId: 'martin', trustDelta: 10 },
          setLocation: 'east_checkpoint',
          setPeriod: 'evening',
          setTime: '17:15',
          setCampaignStage: 'checkpoint',
        },
      },
      {
        id: 'camp_b_nervous_answer',
        text: {
          en: 'Ask twice how fast he plans to drive past the barrier and scramble awkwardly behind the crates',
          de: 'Nervös zweimal nachfragen, wie schnell er über den Übergang fährt, und hastig hineinklettern',
        },
        nextNodeId: 'camp_b_checkpoint',
        effects: {
          setFlags: { camp_b_nervous_loading: true },
          updateCharacterState: { characterId: 'martin', trustDelta: -8 },
          setLocation: 'east_checkpoint',
          setPeriod: 'evening',
          setTime: '17:15',
          setCampaignStage: 'checkpoint',
        },
      },
    ],
  },

  camp_b_checkpoint: {
    id: 'camp_b_checkpoint',
    locationId: 'east_checkpoint',
    time: '17:25',
    timePeriod: 'evening',
    paragraphs: [
      {
        en: 'Brakes squeal on wet cobbles. The engine dies. Outside the thin wooden partition, heavy boots crunch around the fenders while an inspector runs a pencil down Martin’s typed hospital manifest.',
        de: 'Bremsen quietschen auf nassem Pflaster. Der Motor verstummt. Vor der dünnen Holzwand knirschen Stiefel um die Kotflügel, während ein Kontrolleur Martin Brandts Frachtpapiere prüft.',
      },
      {
        en: 'A sharp knuckle raps twice against the rear steel door. From the cab, Martin’s door creaks open—and for one frozen minute the beam of an inspection torch flickers through the vertical seam above your shoulder.',
        de: 'Ein harter Knöchel klopft zweimal gegen die Hecktür. Vorn quietscht die Fahrertür, und eine Minute lang streicht der Strahl einer Kontrolllampe über den schmalen Spalt dicht über deiner Schulter.',
      },
    ],
    choices: [
      {
        id: 'camp_b_hold_still',
        text: {
          en: 'Keep your lungs slow, press your palms flat against the floorboard, and trust Martin to talk them clear',
          de: 'Ganz ruhig atmen, die Handflächen fest auf den Boden drücken und darauf vertrauen, dass Martin ruhig redet',
        },
        nextNodeId: resolveCampaignBOutcome,
      },
      {
        id: 'camp_b_shift_weight',
        text: {
          en: 'Shift your cramped leg slightly to reach your Personalausweis inside your coat',
          de: 'Das verkrampfte Bein leicht verschieben, um den Ausweis griffbereit zu halten',
        },
        nextNodeId: resolveCampaignBOutcome,
        effects: {
          setFlags: { camp_b_shifted_checkpoint: true },
        },
      },
    ],
  },

  camp_b_outcome_b1: {
    id: 'camp_b_outcome_b1',
    locationId: 'west_berlin_charlottenburg',
    time: '18:05',
    timePeriod: 'evening',
    onEnterEffects: {
      triggerEnding: 'B1',
    },
    paragraphs: [
      {
        en: 'The latch clicks back onto its hook. Seconds later Martin’s starter catches, the gears engage smoothly, and the barrier counterweight groans upward behind you.',
        de: 'Der Türriegel schnappt zurück. Sekunden später springt der Anlasser an, die Gänge greifen ruhig, und der Schlagbaum hebt sich hinter euch.',
      },
    ],
    choices: [],
  },

  camp_b_outcome_b2: {
    id: 'camp_b_outcome_b2',
    locationId: 'detention_interrogation',
    time: '17:45',
    timePeriod: 'evening',
    onEnterEffects: {
      triggerEnding: 'B2',
    },
    paragraphs: [
      {
        en: 'A sergeant’s whistle cuts the silence outside. Heavy bolts scrape back, and cold evening air pours into the crate bay as the wooden partition is dragged aside.',
        de: 'Ein Pfiff zerschneidet die Stille. Eisenriegel klirren auf, und kalte Abendluft strömt in den Laderaum, als die Kisten zur Seite gezerrt werden.',
      },
    ],
    choices: [],
  },

  // =========================================================================
  // CAMPAIGN C: DER TUNNEL (THE TUNNEL)
  // =========================================================================
  camp_c_intro: {
    id: 'camp_c_intro',
    locationId: 'backroom_friedrichshain',
    time: '19:20',
    timePeriod: 'evening',
    onEnterEffects: {
      setCampaign: { routeId: 'the_tunnel', stage: 'cellar_prep' },
      unlockCharacters: ['friedrich'],
      addJournalEntries: ['camp_c_committed'],
    },
    paragraphs: [
      {
        en: 'Two evenings after October 27, Klara Hoffmann intercepts you outside the Warschauer corner and leads you through a dark coal corridor to Heinrich Voss. Beneath a shaded desk lamp lies a single pencil-drawn cellar cross-section—no street names written, only timber measurements and a tapping rhythm.',
        de: 'Zwei Abende nach dem 27. Oktober fängt Klara Hoffmann dich an der Warschauer Ecke ab und führt dich durch einen dunklen Kohlenflur zu Heinrich Voss. Unter einer abgeschirmten Lampe liegt eine schlichte Kellergrundriss-Skizze – keine Straßennamen, nur Stützmaße und ein Klopfrhythmus.',
      },
      {
        en: '“Our contact on the western side—Friedrich Weber—sent word through church mail,” Heinrich says quietly, rubbing clay from beneath his fingernails. “The gallery is two meters short of his basement coal vault. Seven people go through together in two nights: Klara, my younger sister, two cousins, and you.”',
        de: '„Unser Mann auf westlicher Seite – Friedrich Weber – hat über Gemeindepost Zeichen gegeben“, sagt Heinrich leise. „Der Gang reicht bis auf zwei Meter an seinen Kohlenkeller heran. In zwei Nächten gehen sieben Leute hinüber: Klara, meine Schwester, zwei Verwandte und du.“',
      },
    ],
    dialogue: [
      {
        id: 'camp_c_klara_rule',
        speaker: { en: 'Klara Hoffmann', de: 'Klara Hoffmann' },
        text: {
          en: '“No heroics down there, {{playerName}}. Nobody runs ahead and leaves the person behind them in dark water. When Friedrich knocks three-and-two from his cellar wall, we move together.”',
          de: '„Unten gibt es keine Alleingänge, {{playerName}}. Niemand kriecht voraus und lässt den Nächsten im dunklen Wasser zurück. Erst wenn Friedrich dreimal und zweimal klopft, öffnen wir.“',
        },
      },
    ],
    choices: [
      {
        id: 'camp_c_head_to_cellar',
        text: {
          en: 'Commit to the group schedule and meet at the northern Mitte cellar before midnight tomorrow',
          de: 'Dich an den Zeitplan der Gruppe binden und morgen vor Mitternacht im Keller in Mitte erscheinen',
        },
        nextNodeId: 'camp_c_cellar',
        effects: {
          setLocation: 'tunnel_cellar',
          setCampaignStage: 'cellar_seepage',
          advanceToNextMorning: true,
        },
      },
    ],
  },

  camp_c_cellar: {
    id: 'camp_c_cellar',
    locationId: 'tunnel_cellar',
    time: '23:20',
    timePeriod: 'night',
    paragraphs: [
      {
        en: 'Beneath a condemned laundry courtyard in northern Mitte, candlelight flickers off wet brick arches. Cold autumn rain has pushed groundwater ankle-deep against the entry trench, and two timber props lean slightly under sandy loam.',
        de: 'Unter einem halb leerstehenden Waschhaus-Hof im nördlichen Mitte flackert Kerzenlicht über feuchte Ziegelbögen. Herbstregen hat Grundwasser knöcheltief in den Einstieg gedrückt, und zwei Stützhölzer geben leicht unter sandigem Lehm nach.',
      },
      {
        en: 'Heinrich wipes mud from his forehead. “Before we haul the last spoil sacks out to the yard bin, we can either spend forty minutes bailing water and tightening that oak brace—or start crawling right now while the street above sounds empty.”',
        de: 'Heinrich wischt sich Schlamm von der Stirn. „Entweder wir schöpfen erst vierzig Minuten lang Wasser ab und keilen den Eichenbalken fest – oder wir kriechen sofort los, solange es oben auf der Straße still ist.“',
      },
    ],
    choices: [
      {
        id: 'camp_c_shore_and_bail',
        text: {
          en: 'Take a bucket, help Heinrich wedge the timber brace tight, and bail the sump first',
          de: 'Einen Eimer nehmen, mit Heinrich den Stützbalken nachkeilen und zuerst das Wasser ausschöpfen',
        },
        nextNodeId: 'camp_c_descent',
        effects: {
          updateCharacterState: { characterId: 'heinrich', trustDelta: 10 },
          appendCharacterNote: {
            characterId: 'klara',
            trustDelta: 8,
            note: {
              en: 'Respected your steadiness shoring the cellar brace and bailing groundwater before entering the shaft.',
              de: 'Schätzte deine Ruhe beim Abstützen des Kellers und Ausschöpfen des Wassers.',
            },
          },
          setCampaignStage: 'descent',
        },
      },
      {
        id: 'camp_c_ignore_seepage',
        text: {
          en: 'Urge them to skip extra bailing and push into the crawlspace immediately',
          de: 'Darauf drängen, nicht weiter auszuschöpfen, sondern sofort loszukriechen',
        },
        nextNodeId: 'camp_c_descent',
        effects: {
          setFlags: { camp_c_ignored_seepage: true },
          updateCharacterState: { characterId: 'heinrich', trustDelta: -8 },
          setCampaignStage: 'descent',
        },
      },
    ],
  },

  camp_c_descent: {
    id: 'camp_c_descent',
    locationId: 'tunnel_cellar',
    time: '00:15',
    timePeriod: 'night',
    paragraphs: (state) => {
      const hasLamp = state.inventory.some((i) => i.id === 'pocket_lamp');
      return [
        {
          en: 'Single file beneath the cobblestone road, air smells sharply of wet clay and candle wax. Halfway through the narrow timber gallery, Heinrich’s younger sister freezes ahead of you when distant tram bells rumble faintly overhead through the earth.',
          de: 'Hintereinander kriecht ihr unter dem Straßenpflaster entlang; die Luft riecht scharf nach feuchtem Lehm und Wachs. Auf halbem Weg erstarrt Heinrichs jüngere Schwester vor dir, als über euren Köpfen dumpf eine Straßenbahn durch die Erde dröhnt.',
        },
        hasLamp
          ? {
              en: 'You cup your repaired pocket lamp gently with three fingers so a warm sliver of light steadies the timber ceiling beside her shoulder.',
              de: 'Du schirmst deine selbst reparierte Taschenlampe mit drei Fingern ab, sodass ein ruhiger Lichtschein an der Holzverschalung neben ihr Halt gibt.',
            }
          : {
              en: 'In near-total darkness behind her boots, only your voice and the steady hand on her heel keep panic from spreading down the line.',
              de: 'In fast völliger Dunkelheit hinter ihr sind nur deine ruhige Stimme und eine Hand am Stiefel Halt gegen die aufsteigende Panik.',
            },
      ];
    },
    choices: [
      {
        id: 'camp_c_steady_group',
        text: {
          en: 'Whisper steadily, pace your breathing with hers, and move forward one timber frame at a time',
          de: 'Ruhig zusprechen, gemeinsam durchatmen und Feld um Feld im Takt weiterkriechen',
        },
        nextNodeId: 'camp_c_breakthrough',
        effects: {
          updateCharacterState: { characterId: 'klara', trustDelta: 8 },
          setCampaignStage: 'breakthrough',
        },
      },
      {
        id: 'camp_c_push_past',
        text: {
          en: 'Tell everyone sharply to hurry forward before groundwater rises behind you',
          de: 'Scharf zur Eile antreiben, bevor hinter euch noch mehr Wasser nachläuft',
        },
        nextNodeId: 'camp_c_breakthrough',
        effects: {
          setFlags: { camp_c_rushed_crawl: true },
          updateCharacterState: { characterId: 'klara', trustDelta: -8 },
          setCampaignStage: 'breakthrough',
        },
      },
    ],
  },

  camp_c_breakthrough: {
    id: 'camp_c_breakthrough',
    locationId: 'tunnel_cellar',
    time: '01:05',
    timePeriod: 'night',
    paragraphs: [
      {
        en: 'At the far clay face, Heinrich presses his ear against cold earth. Faintly through brick and mortar comes the deliberate cadence from West Berlin: tap-tap-tap… pause… tap-tap. Friedrich Weber is waiting directly beyond the final beam.',
        de: 'An der vordersten Lehmwand legt Heinrich sein Ohr an die kalte Erde. Dumpf durch Ziegel und Mörtel klingt das vereinbarte Zeichen von westlicher Seite: dreimal kurz… Pause… zweimal kurz. Friedrich Weber wartet direkt hinter dem letzten Balken.',
      },
    ],
    dialogue: [
      {
        id: 'camp_c_friedrich_knock',
        speaker: { en: 'Friedrich Weber (Beyond the Wall)', de: 'Friedrich Weber (Jenseits der Mauer)' },
        text: {
          en: '“Three and two… we’re braced on this side. Pull the last boarding cleanly, no heavy strikes.”',
          de: '„Drei und zwei… hier drüben ist alles abgestützt. Die letzte Verschalung sauber ziehen, keine lauten Schläge.“',
        },
      },
    ],
    choices: [
      {
        id: 'camp_c_pull_last_board',
        text: {
          en: 'Hand Heinrich the wedge bar and keep the line calm as the western opening clears',
          de: 'Heinrich das Brecheisen reichen und die Gruppe ruhig halten, während sich der Ausgang öffnet',
        },
        nextNodeId: resolveCampaignCOutcome,
        effects: {
          updateCharacterState: { characterId: 'friedrich', trustDelta: 15 },
        },
      },
    ],
  },

  camp_c_outcome_c1: {
    id: 'camp_c_outcome_c1',
    locationId: 'west_berlin_charlottenburg',
    time: '01:35',
    timePeriod: 'night',
    onEnterEffects: {
      triggerEnding: 'C1',
    },
    paragraphs: [
      {
        en: 'Dry cellar air rushes inward around the timber frame as Friedrich Weber’s lantern catches everyone’s eyes in West Berlin.',
        de: 'Trockene Kellerluft strömt herein, als Friedrich Webers Lampe euch auf West-Berliner Boden entgegenleuchtet.',
      },
    ],
    choices: [],
  },

  camp_c_outcome_c2: {
    id: 'camp_c_outcome_c2',
    locationId: 'detention_interrogation',
    time: '01:15',
    timePeriod: 'night',
    onEnterEffects: {
      triggerEnding: 'C2',
    },
    paragraphs: [
      {
        en: 'A beam groans violently as muddy water surges behind the heels of the last climber—while heavy shouting breaks out down the eastern cellar stairs.',
        de: 'Ein Stützbalken ächzt laut unter drückendem Grundwasser, während über der östlichen Kellertreppe plötzlich schwere Stiefel und Rufe hallen.',
      },
    ],
    choices: [],
  },

  // =========================================================================
  // CAMPAIGN D: DER DRAHTSEILAKT (THE HIGH WIRE) — ANNA AS ACTIVE PARTNER
  // =========================================================================
  camp_d_intro: {
    id: 'camp_d_intro',
    locationId: 'parish_hall',
    time: '18:30',
    timePeriod: 'evening',
    onEnterEffects: {
      setCampaign: { routeId: 'high_wire', stage: 'parish_relay' },
      addJournalEntries: ['camp_d_committed'],
    },
    paragraphs: [
      {
        en: 'At Köpenick parish hall, Sabine Richter and Aunt Hannelore sit beside a shaded enamel lamp with an unsealed envelope smelling faintly of Charlottenburg coal smoke. Inside is Anna’s handwriting—no cautious postal phrasing this time, every line urgent and clear.',
        de: 'Im Gemeindehof in Köpenick sitzen Sabine Richter und Tante Hannelore neben einer abgeschirmten Emaillelampe vor einem offenen Umschlag aus Charlottenburg. Darin steht Annas Handschrift – diesmal ohne verdeckte Andeutungen, jedes Wort klar und offen.',
      },
      {
        en: '“Ursula’s uncle checked the vacant warehouse gables across the narrow canal basin one more time,” Aunt Hannelore reads gently aloud. “Anna refuses to let you walk onto an empty dark roof without her standing across from you with the lamp.”',
        de: '„Ursulas Onkel hat die alten Speichergiebel am schmalen Kanal noch einmal geprüft“, liest Tante Hannelore leise vor. „Und Anna weigert sich, dich auf ein leeres Dach steigen zu lassen, ohne dass sie selbst mit dem Lichtzeichen gegenüber steht.“',
      },
    ],
    dialogue: [
      {
        id: 'camp_d_hannelore_line',
        speaker: { en: 'Tante Hannelore', de: 'Tante Hannelore' },
        text: {
          en: '“Understand me, {{playerName}}: Anna is nineteen, not a porcelain doll waiting in a parlor. She knows the danger just as well as you do—and if you break your word or try to rush her, she will step down before throwing both lives away.”',
          de: '„Versteh das richtig, {{playerName}}: Anna ist neunzehn und keine Puppe im Salon. Sie kennt die Gefahr genauso gut wie du – wenn du unüberlegt drängst oder dein Wort brichst, bricht sie ab.“',
        },
      },
    ],
    choices: [
      {
        id: 'camp_d_send_confirmation',
        text: {
          en: 'Write a final honest note back to Anna via Hannelore agreeing to wait on her signal',
          de: 'Über Hannelore eine letzte ehrliche Nachricht an Anna schicken und ihr Wort geben, auf ihr Zeichen zu warten',
        },
        nextNodeId: 'camp_d_anna_exchange',
        effects: {
          annaTrustDelta: 3,
          setCampaignStage: 'anna_dialogue_relay',
        },
      },
    ],
  },

  camp_d_anna_exchange: {
    id: 'camp_d_anna_exchange',
    locationId: 'apartment',
    time: '20:15',
    timePeriod: 'evening',
    paragraphs: (state) => {
      const hasCherry = state.unlockedMemories.some(
        (m) => m.id === 'mem_mueggelsee_photo'
      );
      const hasRain = state.unlockedMemories.some(
        (m) => m.id === 'mem_bookshop_umbrella'
      );
      const brokenSteady = state.annaProfile.promises.some(
        (p) => p.id === 'promise_stay_steady' && p.status === 'broken'
      );

      return [
        {
          en: 'Two nights later, Sabine returns silently from Köpenick with Anna’s final pencil slip folded inside a skein of dark knitting wool. Even in pencil, Anna’s voice comes off the paper unmistakable and direct.',
          de: 'Zwei Abende später kehrt Sabine still aus Köpenick zurück und zieht Annas letzten Bleistiftzettel aus einem dunklen Wollknäuel. Selbst mit Bleistift klingt Annas Stimme unverkennbar und direkt.',
        },
        hasCherry
          ? {
              en: 'In the margin she drew a tiny pair of cherries beside the clock hour—reminding you of the rainstorm at the Müggelsee tram loop when neither of you ran until the last wagon.',
              de: 'An den Rand hat sie zwei kleine Kirschen neben die Uhrzeit gezeichnet – eine Erinnerung an den Sommerregen an der Müggelsee-Schleife.',
            }
          : hasRain
            ? {
                en: 'She reminds you of the bookshop awning where you both stood soaking wet over one umbrella—writing that this time she will hold the light steady while you cross.',
                de: 'Sie erinnert dich an das schmale Vordach im Regen, unter dem ihr beide ein Buch getrocknet habt – diesmal hält sie dir das Licht.',
              }
            : {
                en: 'She asks you plainly not to bring anything heavy—only yourself and your promise from August.',
                de: 'Sie bittet dich schlicht, nichts Schweres mitzubringen – nur dich selbst und dein Versprechen aus dem August.',
              },
        brokenSteady
          ? {
              en: 'Yet her closing sentence carries sharp edge: “Sabine told me how recklessly you tested patrols earlier this month. Prove to me tomorrow night that you actually listen when I ask you to pause.”',
              de: 'Doch ihr letzter Satz trägt ernsten Nachdruck: „Ich weiß, wie leichtsinnig du früher im Herbst an den Streifen warst. Beweis mir morgen Nacht, dass du wirklich innehältst, wenn ich es sage.“',
            }
          : {
              en: 'Her closing line steadies your chest: “I trust your hands as I always have. Look for two slow flashes from the western cornice at eleven.”',
              de: 'Ihr letzter Satz gibt dir Ruhe: „Ich vertraue dir wie eh und je. Achte um elf Uhr auf zwei ruhige Lichtzeichen vom westlichen Gesims.“',
            },
      ];
    },
    dialogue: [
      {
        id: 'camp_d_anna_note_voice',
        speaker: { en: 'Anna Müller (Relayed Note)', de: 'Anna Müller (Botschaft über Hannelore)' },
        text: {
          en: '“If anything feels wrong on your stairwell tomorrow night—a patrol lingering, a flashlight too close—you stop and walk away. Do you hear me, {{playerName}}? I would rather wait another year than watch you fall in the dark.”',
          de: '„Wenn morgen Nacht in deinem Treppenhaus oder am Wasser irgendetwas nicht stimmt, gehst du sofort zurück. Hörst du, {{playerName}}? Lieber warte ich noch ein Jahr, als dich im Dunkeln zu verlieren.“',
        },
      },
    ],
    choices: [
      {
        id: 'camp_d_walk_with_sabine',
        text: {
          en: 'Keep Anna’s slip pressed inside your coat and meet Sabine the next evening near the canal district',
          de: 'Annas Zettel fest einstecken und dich am nächsten Abend mit Sabine nahe dem Kanal treffen',
        },
        nextNodeId: 'camp_d_sabine_walk',
        effects: {
          setLocation: 'treptow_park',
          setCampaignStage: 'sabine_escort',
          advanceToNextMorning: true,
        },
      },
    ],
  },

  camp_d_sabine_walk: {
    id: 'camp_d_sabine_walk',
    locationId: 'treptow_park',
    time: '21:50',
    timePeriod: 'evening',
    paragraphs: [
      {
        en: 'Cold drizzle drifts off the canal two streets back from the old brick warehouse. Sabine walks briskly beside you under a shared dark umbrella until the last corner streetlamp, then stops with both hands clutching her scarf.',
        de: 'Kalter Niesel treibt zwei Straßen hinter dem alten Ziegelspeicher vom Kanal herüber. Sabine geht unter einem dunklen Schirm neben dir bis zur letzten Straßenlaterne, dann bleibt sie stehen und hält ihren Schal fest.',
      },
      {
        en: '“Anna is terrified, even if she writes bravely,” Sabine whispers, eyes bright in the rain. “When you reach her in Charlottenburg, don’t pretend tonight didn’t shake her. She waited every single evening since August.”',
        de: '„Anna hat furchtbare Angst, auch wenn sie tapfer schreibt“, flüstert Sabine im Regen. „Wenn du drüben bist, tu nicht so, als wäre sie aus Stein. Sie hat jeden einzelnen Abend seit August auf dich gewartet.“',
      },
    ],
    dialogue: [
      {
        id: 'camp_d_sabine_goodbye',
        speaker: { en: 'Sabine Richter', de: 'Sabine Richter' },
        text: {
          en: '“Tell Anna I’ll keep checking on her mother in Köpenick every Sunday. Now go quietly up the courtyard stairs—no goodbyes.”',
          de: '„Sag Anna, ich schaue sonntags weiter nach ihrer Mutter in Köpenick. Jetzt geh still die Hoftreppe hinauf – kein langer Abschied.“',
        },
      },
    ],
    choices: [
      {
        id: 'camp_d_climb_warehouse',
        text: {
          en: 'Slip inside the unlit canal warehouse stairwell and climb to the top cornice',
          de: 'Ungesehen ins dunkle Treppenhaus des Kanalspeichers schlüpfen und zum obersten Dachgesims steigen',
        },
        nextNodeId: 'camp_d_anna_across',
        effects: {
          updateCharacterState: { characterId: 'sabine', trustDelta: 10 },
          setLocation: 'canal_warehouse',
          setPeriod: 'night',
          setTime: '22:50',
          setCampaignStage: 'rooftop_face_to_face',
        },
      },
    ],
  },

  camp_d_anna_across: {
    id: 'camp_d_anna_across',
    locationId: 'canal_warehouse',
    time: '23:00',
    timePeriod: 'night',
    paragraphs: (state) => {
      const trust = state.annaProfile?.trust ?? 80;
      const closeness =
        state.annaProfile?.closeness ?? state.relationshipWithAnna ?? 80;
      const steady = trust >= 78 && closeness >= 76;

      return [
        {
          en: 'Through the attic skylight, wind smells of wet slate and river oil. Across the narrow canal gap—barely fifteen yards away on the western gable ledge—a small silhouette in a wool coat steps beside an iron chimney.',
          de: 'Durch die Dachluke riecht der Wind nach nassem Schiefer und Flusswasser. Jenseits der schmalen Kanallücke – kaum fünfzehn Schritte entfernt am westlichen Dachsims – tritt eine schlanke Gestalt im Wollmantel neben einen Eisenschornstein.',
        },
        {
          en: 'It is Anna. Even in the rain without a word spoken aloud, you know the tilt of her shoulders instantly. When the distant street patrol’s cigarette ember pauses near the lower quay wall, she raises one hand—not flashing the crossing light yet, holding you still.',
          de: 'Es ist Anna. Selbst im Regen erkennst du sofort die Haltung ihrer Schultern. Als unten am Kai kurz die Glut einer Streifen-Zigarette aufleuchtet, hebt sie ruhig eine Hand – und hält dich zurück, statt schon das Lichtzeichen zu geben.',
        },
        steady
          ? {
              en: 'From her coat she pulls a folded piece of paper—showing only a faint pocket-lamp glow on two quiet words written large so you can read her will even across the dark gap: WAIT FOR MY TWO FLASHES.',
              de: 'Kurz leuchtet sie abgeschirmt auf ein gefaltetes Blatt an ihrer Brüstung, auf dem groß geschrieben steht: WARTE AUF ZWEI BLINKE.',
            }
          : {
              en: 'Her posture looks tense, frightened by weeks of doubt and strained letters. She hesitates longer than expected, watching the water below and checking whether you will honor her pause instead of forcing the crossing.',
              de: 'Ihre Haltung wirkt angespannt von wochenlangen Sorgen und stockendem Briefwechsel. Sie zögert lange und prüft, ob du ihr Zeichen wirklich abwartest, statt eigenmächtig vorzugehen.',
            },
      ];
    },
    dialogue: [
      {
        id: 'camp_d_anna_across_voice',
        speaker: { en: 'Anna Müller (Across the Canal Roof)', de: 'Anna Müller (Gegenüber am Giebel)' },
        text: {
          en: '“Hold still, {{playerName}}… the patrol hasn’t turned the brick corner yet. Wait for me—let me call the moment, just like we agreed.”',
          de: '„Still bleiben, {{playerName}}… die Streife ist noch nicht um die Ecke gebogen. Warte auf mich – lass mich den Augenblick bestimmen, wie wir es abgemacht haben.“',
        },
      },
    ],
    choices: [
      {
        id: 'camp_d_trust_anna_cue',
        text: {
          en: 'Kneel motionless behind the wet slate ridge and wait faithfully for Anna’s two slow flashes',
          de: 'Reglos hinter dem nassen First knien und treu auf Annas zwei ruhige Lichtzeichen warten',
        },
        nextNodeId: resolveCampaignDOutcome,
        effects: {
          annaTrustDelta: 6,
          annaClosenessDelta: 6,
          resolvePromise: { id: 'promise_stay_steady', status: 'kept' },
        },
      },
      {
        id: 'camp_d_rush_before_anna',
        text: {
          en: 'Wave impatiently and step onto the open gable ridge before Anna flashes the green-clear',
          de: 'Ungeduldig winken und auf den offenen First hinaustreten, bevor Anna das Zeichen gibt',
        },
        nextNodeId: resolveCampaignDOutcome,
        effects: {
          setFlags: {
            camp_d_ignored_anna_warning: true,
            camp_d_rushed_span: true,
          },
          annaTrustDelta: -10,
          resolvePromise: { id: 'promise_stay_steady', status: 'broken' },
        },
      },
    ],
  },

  camp_d_outcome_d1: {
    id: 'camp_d_outcome_d1',
    locationId: 'west_berlin_charlottenburg',
    time: '23:24',
    timePeriod: 'night',
    onEnterEffects: {
      triggerEnding: 'D1',
    },
    paragraphs: [
      {
        en: 'Two steady, unhurried flashes blink from Anna’s palm once the quay falls empty. You step smoothly across—and Anna’s wool-gloved hands seize yours on the western slate.',
        de: 'Zwei ruhige, sichere Lichtzeichen blinken aus Annas Handfläche, sobald der Kai leer ist. Du setzt hinüber – und Annas Hände greifen dich auf dem westlichen Dach.',
      },
    ],
    choices: [],
  },

  camp_d_outcome_d2: {
    id: 'camp_d_outcome_d2',
    locationId: 'detention_interrogation',
    time: '23:18',
    timePeriod: 'night',
    onEnterEffects: {
      triggerEnding: 'D2',
    },
    paragraphs: [
      {
        en: 'A sharp beam sweeps upward from the canal quay, pinning wet slate and timber in cold silver light while Anna turns pale across the dark gap.',
        de: 'Ein greller Suchscheinwerfer fährt vom Kai herauf und nagelt nassen Schiefer in kaltes Licht, während Anna auf der anderen Seite erstarrt.',
      },
    ],
    choices: [],
  },

  // =========================================================================
  // CAMPAIGN E: DIE GEDULD (PATIENCE — 1961 TO NOVEMBER 9, 1989)
  // =========================================================================
  camp_e_intro: {
    id: 'camp_e_intro',
    locationId: 'apartment',
    time: '10:30',
    timePeriod: 'morning',
    onEnterEffects: {
      setCampaign: { routeId: 'patience', stage: '1961_decision' },
    },
    paragraphs: [
      {
        en: 'October 27, 1961. You fold Anna’s letters carefully inside an old biscuit tin and set the kettle back onto the stove. Watching tanks idle near Friedrichstraße, you make a harder, quieter vow than any midnight sprint: you will not let concrete bury either of you young.',
        de: '27. Oktober 1961. Du faltest Annas Briefe sorgfältig in eine alte Keksdose und stellst den Kessel zurück auf den Herd. Während an der Friedrichstraße Panzer stehen, fasst du einen stillen, schweren Entschluss: Du wirst euer Leben nicht im Scheinwerferlicht wegwerfen.',
      },
      {
        en: 'Years will pass. Seasons will turn over Dunckerstraße, Treptow Depot, and Charlottenburg. Yet you have chosen Die Geduld—to endure with quiet dignity and see what history brings.',
        de: 'Jahre werden vergehen. Jahreszeiten werden über die Dunckerstraße, Treptow und Charlottenburg ziehen. Doch du hast Die Geduld gewählt – auszuharren und zu erleben, was die Geschichte bringt.',
      },
    ],
    choices: [
      {
        id: 'camp_e_to_1966',
        text: {
          en: 'Step into the long years ahead — Summer 1966',
          de: 'In die langen Jahre voranschreiten – Sommer 1966',
        },
        nextNodeId: 'camp_e_1966',
        effects: {
          setDate: '1966-07-14',
          setPeriod: 'evening',
          setTime: '18:30',
          setCampaignStage: '1966',
          addJournalEntries: ['hist_1966_berlin'],
        },
      },
    ],
  },

  camp_e_1966: {
    id: 'camp_e_1966',
    locationId: 'apartment',
    time: '18:30',
    timePeriod: 'evening',
    paragraphs: (state) => {
      const trustedAnna =
        (state.annaProfile?.trust ?? 80) >= 75 &&
        (state.annaProfile?.lettersSentCount ?? 0) >= 2;
      const knewLindner =
        (state.knownCharacters.find((c) => c.id === 'lindner')?.trust ?? 0) >= 45;
      return [
        {
          en: 'July 1966. Five years since the Sunday morning the S-Bahn stopped. You are twenty-five now, wearing a senior technician’s badge at Treptow Depot while watchtowers and bright sodium lights turn the old brick wall into an automated border strip.',
          de: 'Juli 1966. Fünf Jahre seit jenem Sonntagmorgen. Du bist nun fünfundzwanzig, trägst den Facharbeiter-Ausweis im Werk Treptow, während Wachtürme und grelles Natriumlicht die alte Mauer zu einem perfekten Grenzstreifen machen.',
        },
        knewLindner
          ? {
              en: 'Downstairs, Frau Lindner’s hair has turned snow-white, though she still leaves jars of summer plum jam outside your door whenever pension days allow. Even Herr Böttcher grows quieter as rheumatism slows his rounds.',
              de: 'Unten ist Frau Lindners Haar schneeweiß geworden, doch sie stellt dir noch immer Pflaumenmus vor die Tür. Selbst Herr Böttcher wird stiller, seit ihm das Rheuma zu schaffen macht.',
            }
          : {
              en: 'In the stairwell, old neighbors come and go behind closed doors while young apprentices at Treptow speak of August 1961 as something from schoolbooks.',
              de: 'Im Treppenhaus bleiben die Türen meist geschlossen, und die jungen Lehrlinge in Treptow kennen den August 1961 schon wie aus Geschichtsbüchern.',
            },
        trustedAnna
          ? {
              en: 'Every third month, an envelope routed via Brandenburg brings Anna’s steady handwriting—now managing inventory at the Savignyplatz bookshop, refusing to let silence turn your names into memories.',
              de: 'Alle paar Monate bringt ein Umweg-Brief über Brandenburg Annas feste Handschrift – sie leitet inzwischen den Einkauf in der Buchhandlung am Savignyplatz und hält fest zu dir.',
            }
          : {
              en: 'In the biscuit tin sit your August 1961 letters, though long silences between rare postcards already stretch into heavy, unspoken seasons.',
              de: 'In der Keksdose liegen die alten Briefe aus dem August 1961, doch zwischen seltenen Postkarten dehnen sich lange, schweigende Monate.',
            },
      ];
    },
    choices: [
      {
        id: 'camp_e_1966_keep_writing',
        text: {
          en: 'Send another carefully worded parcel card via Aunt Hannelore’s Potsdam friends',
          de: 'Eine weitere sorgfältig geschriebene Karte über Tante Hannelores Potsdamer Freunde schicken',
        },
        nextNodeId: 'camp_e_1973',
        effects: {
          annaClosenessDelta: 4,
          annaTrustDelta: 4,
          setFlags: { camp_e_maintained_contact_60s: true },
          setDate: '1973-05-03',
          setPeriod: 'evening',
          setTime: '19:15',
          setCampaignStage: '1973',
          addJournalEntries: ['hist_1973_normalization'],
        },
      },
      {
        id: 'camp_e_1966_bury_in_work',
        text: {
          en: 'Bury yourself in evening shift overtime at Treptow so quiet hours hurt less',
          de: 'Dich abends in Überstunden im Werk Treptow stürzen, um die Stille weniger zu spüren',
        },
        nextNodeId: 'camp_e_1973',
        effects: {
          annaClosenessDelta: -6,
          setDate: '1973-05-03',
          setPeriod: 'evening',
          setTime: '19:15',
          setCampaignStage: '1973',
          addJournalEntries: ['hist_1973_normalization'],
        },
      },
    ],
  },

  camp_e_1973: {
    id: 'camp_e_1973',
    locationId: 'pub',
    time: '19:15',
    timePeriod: 'evening',
    paragraphs: (state) => {
      const knewOtto = state.knownCharacters.some((c) => c.id === 'otto');
      const knewSabine = state.knownCharacters.some((c) => c.id === 'sabine');
      return [
        {
          en: 'May 1973. You are thirty-two. Under new Four-Power transit treaties, West Berlin relatives queue for day permits across Friedrichstraße—yet ordinary East Berliners your age still cannot obtain an exit visa west.',
          de: 'Mai 1973. Du bist zweiunddreißig. Nach den neuen Verträgen stehen West-Berliner Verwandte für Tagesbesuche an der Friedrichstraße Schlange – doch Ost-Berlinern in deinem Alter bleibt jede Ausreise weiter verwehrt.',
        },
        knewOtto
          ? {
              en: 'At Zur Eckkneipe, Dieter raises a pilsner toward the empty window seat where retired tram driver Otto Wendt once dealt Skat until his quiet passing two winters ago. “To old lines that never closed in our heads,” Dieter murmurs.',
              de: 'In der Eckkneipe hebt Dieter sein Glas auf den leeren Fensterplatz, an dem der alte Straßenbahnfahrer Otto Wendt bis vor zwei Wintern noch Skat gab. „Auf die alten Linien“, murmelt Dieter.',
            }
          : {
              en: 'At Zur Eckkneipe, Dieter sits beside you nursing a pale beer after a twelve-hour switchgear overhaul, both of you quieter than twenty-year-olds ever knew how to be.',
              de: 'In der Eckkneipe sitzt Dieter nach einer langen Werkstattschicht bei einem hellen Bier neben dir; ihr seid stiller geworden, als Zwanzigjährige je waren.',
            },
        knewSabine
          ? {
              en: 'Sabine visits Dunckerstraße with sewing patterns and rare good news: Anna used a west-visitor transit loophole to see her mother once in Köpenick—and asked Sabine quietly whether your kitchen window still looks out over the chestnut tree.',
              de: 'Sabine bringt manchmal gute Nachricht vorbei: Anna durfte im Rahmen der neuen Besucherscheine einmal ihre Mutter in Köpenick sehen – und fragte still, ob dein Fenster noch auf den Kastanienbaum blickt.',
            }
          : {
              en: 'Outside on Schönhauser Allee, trams still stop three blocks short of the concrete strip.',
              de: 'Draußen auf der Schönhauser Allee wenden die Straßenbahnen noch immer drei Querstraßen vor dem Betonstreifen.',
            },
      ];
    },
    choices: [
      {
        id: 'camp_e_1973_continue',
        text: {
          en: 'Carry on quietly through the 1970s — Autumn 1982',
          de: 'Ruhig durch die siebziger Jahre weitergehen – Herbst 1982',
        },
        nextNodeId: 'camp_e_1982',
        effects: {
          setDate: '1982-10-18',
          setPeriod: 'evening',
          setTime: '20:00',
          setLocation: 'apartment',
          setCampaignStage: '1982',
        },
      },
    ],
  },

  camp_e_1982: {
    id: 'camp_e_1982',
    locationId: 'apartment',
    time: '20:00',
    timePeriod: 'evening',
    paragraphs: (state) => {
      const keptBond =
        Boolean(state.storyFlags.camp_e_maintained_contact_60s) ||
        (state.annaProfile?.closeness ?? 80) >= 75;
      return [
        {
          en: 'October 1982. Forty-one years old. Silver threads show above Dieter’s ears when he visits for coffee, and younger colleagues whisper cautiously about peace candles at Gethsemane Church down the street.',
          de: 'Oktober 1982. Einundvierzig Jahre alt. An Dieters Schläfen zeigt sich Grau, wenn er abends auf einen Kaffee heraufkommt, und jüngere Kollegen flüstern über Friedensgebete in der Gethsemanekirche.',
        },
        keptBond
          ? {
              en: 'Every autumn, Anna’s card still finds its way to Dunckerstraße—sometimes via Köpenick, sometimes postmarked cleanly with a West Berlin stamp now that censors grow tired of forty-year-old love letters. In her margin last week: “I still walk past Zoo Station and picture the S-Bahn running straight to Alexanderplatz.”',
              de: 'Jeden Herbst findet Annas Karte noch in die Dunckerstraße – manchmal offen mit West-Berliner Marke. Am Rand schrieb sie letzte Woche: „Ich gehe noch immer am Bahnhof Zoo vorbei und stelle mir vor, wie die S-Bahn einfach durchfährt.“',
            }
          : {
              en: 'Life settled into routines of workshop rosters, winter coal deliveries, and quiet evenings—yet Anna’s 1960 Müggelsee photograph still rests behind the glass of your bookshelf.',
              de: 'Der Alltag wurde zu Schichten, Kohlenlieferungen und stillen Abenden – doch Annas Foto vom Müggelsee von 1960 steht noch immer hinter dem Glas deines Bücherregals.',
            },
      ];
    },
    choices: [
      {
        id: 'camp_e_to_1989',
        text: {
          en: 'Turn the calendar toward the autumn that changes everything — November 9, 1989',
          de: 'Die Jahre bis zu jenem Herbst durchleben, der alles verändert – 9. November 1989',
        },
        nextNodeId: 'camp_e_1989',
        effects: {
          setDate: '1989-11-09',
          setPeriod: 'night',
          setTime: '22:45',
          setLocation: 'bornholmer_crossing',
          setCampaignStage: '1989_nov9',
          addJournalEntries: ['hist_1989_nov9_wall_falls'],
        },
      },
    ],
  },

  camp_e_1989: {
    id: 'camp_e_1989',
    locationId: 'bornholmer_crossing',
    time: '22:45',
    timePeriod: 'night',
    paragraphs: [
      {
        en: 'November 9, 1989. You are forty-eight years old. At seven that evening, television sets all down Dunckerstraße crackled with bewildered voices replaying an improvised press conference: travel regulations lifted “immediately, without delay.”',
        de: '9. November 1989. Du bist achtundvierzig Jahre alt. Um sieben Uhr abends knisterten in der ganzen Dunckerstraße die Fernseher mit fassungslosen Stimmen: Ausreisen sollten „sofort, unverzüglich“ möglich sein.',
      },
      {
        en: 'By half past ten, nobody stays indoors. Carrying only your blue coat and the small biscuit tin of letters inside your pocket, you walk down Schönhauser Allee beside Dieter König and hundreds of neighbors toward Bornholmer Straße—where floodlights shine down on thousands chanting peacefully in front of the iron gate.',
        de: 'Um halb elf bleibt niemand mehr in den Wohnungen. Nur mit deinem Mantel und der kleinen Blechdose voller Briefe gehst du neben Dieter König und Hunderten Nachbarn die Schönhauser Allee hinunter zur Bornholmer Straße, wo Tausende friedlich im Flutlicht vor dem eisernen Schlagbaum stehen.',
      },
    ],
    dialogue: [
      {
        id: 'camp_e_dieter_bornholmer',
        speaker: { en: 'Dieter König', de: 'Dieter König' },
        text: {
          en: '“Look at the guards’ faces, {{playerName}}… they aren’t raising rifles. They’re unlocking the gate!”',
          de: '„Schau in die Gesichter der Posten, {{playerName}}… niemand hebt ein Gewehr. Sie machen den Schlagbaum auf!“',
        },
      },
    ],
    choices: [
      {
        id: 'camp_e_cross_bornholmer',
        text: {
          en: 'Walk across Bornholmer Bridge with the crowd at 23:30 into West Berlin',
          de: 'Um 23:30 Uhr mit der Menge über die Bösebrücke nach West-Berlin gehen',
        },
        nextNodeId: 'camp_e_outcome_e1',
      },
    ],
  },

  camp_e_outcome_e1: {
    id: 'camp_e_outcome_e1',
    locationId: 'west_berlin_charlottenburg',
    time: '23:30',
    timePeriod: 'night',
    onEnterEffects: {
      triggerEnding: 'E1',
    },
    paragraphs: [
      {
        en: 'The barrier swings upward. Twenty-eight years of patience dissolve into tears, laughter, and strangers hugging strangers across the bridge into Wedding and Charlottenburg.',
        de: 'Der Schlagbaum hebt sich. Achtundzwanzig Jahre Geduld lösen sich auf der Brücke in Tränen, Lachen und Umarmungen.',
      },
    ],
    choices: [],
  },
};

import { StoryNode } from '../types/game';
import {
  canReopenGarageKlausOffer,
  hasGarageKlausFriendship,
} from '../engine/carSmugglingHelpers';

function getMethodLabel(method: unknown, lang: 'en' | 'de'): string {
  if (method === 'klaus_relay') {
    return lang === 'de' ? 'durch Klaus übermittelt' : 'passed quietly through Klaus';
  }
  if (method === 'intermediary') {
    return lang === 'de' ? 'durch einen namenlosen Boten' : 'delivered by an unnamed intermediary';
  }
  return lang === 'de' ? 'persönlich durch Thomas Berger' : 'spoken directly in person by Thomas Berger';
}

export const CAR_SMUGGLING_NODES: Record<string, StoryNode> = {
  // =========================================================================
  // 1. FIRST MEETING WITH MECHANIC KLAUS RICHTER AT ZUR ECKKNEIPE (ORDINARY)
  // =========================================================================
  activity_pub_klaus_mech_intro: {
    id: 'activity_pub_klaus_mech_intro',
    locationId: 'pub',
    onEnterEffects: {
      markEventTriggered: 'ev_pub_klaus_mech_intro',
      unlockCharacters: ['klaus_mechanic'],
    },
    paragraphs: [
      {
        en: 'At the far end of the zinc bar in Zur Eckkneipe, a broad-shouldered man in his late twenties with faint engine grease still dark around his knuckles grins at a sputtering pocket lighter before coaxing a flame out of it on the fourth strike.',
        de: 'Am hinteren Ende der Theke in der Eckkneipe grinst ein breitschultriger Mann Ende zwanzig mit leichtem Ölrest an den Knöcheln ein störrisches Feuerzeug an, bis beim vierten Drehen endlich eine Flamme springt.',
      },
      {
        en: '“East Berlin flint,” he mutters cheerfully, sliding onto the stool beside yours and setting down a battered workshop cap. “If a Wartburg ignition gave half the trouble this lighter gives me, half of Pankow would walk to work. I’m Klaus—Klaus Richter. Over by the repair garage past the rail bridge.”',
        de: '„Ost-Berliner Feuerstein“, brummt er gutmütig, schiebt sich auf den Hocker neben dir und legt eine zerbeulte Arbeitsmütze ab. „Wenn eine Wartburg-Zündung halb so bockig wäre wie das Ding hier, liefe ganz Pankow zu Fuß. Ich bin Klaus – Klaus Richter, aus der kleinen Autowerkstatt hinter der Bahnunterführung.“',
      },
    ],
    dialogue: [
      {
        id: 'pub_klaus_mech_intro_line',
        speaker: { en: 'Klaus Richter (Mechanic)', de: 'Klaus Richter (Mechaniker)' },
        text: {
          en: '“Rough week in the grease pit—two delivery trucks with cracked distributor caps and a baker yelling that his flour won’t wait for spare parts. Buy yourself a decent beer, friend, and tell me what keeps you busy in this neighborhood.”',
          de: '„Was für eine Woche in der Grube – zwei Lieferwagen mit gebrochener Verteilerkappe und ein Bäcker, der wegen Ersatzteilen tobt. Nimm dir ein ordentliches Bier, Kollege, und erzähl, was dich hier im Kiez umtreibt.“',
        },
      },
    ],
    choices: [
      {
        id: 'pub_klaus_mech_talk_cars',
        text: {
          en: 'Laugh along and ask him about fixing old cars and engines around Pankow',
          de: 'Mitlachen und ihn nach seiner Arbeit an Motoren und alten Wagen in Pankow fragen',
        },
        nextNodeId: 'activity_pub_klaus_mech_intro_reply',
        effects: {
          setFlags: {
            met_klaus_mechanic: true,
            klaus_mech_remembered_cars: true,
            klaus_mech_last_topic: 'cars',
          },
          recordCurrentDayFlags: ['klaus_mech_met_day'],
          incrementFlagCounters: [
            'klaus_mech_interactions',
            'klaus_mech_ordinary_hangs',
          ],
          updateCharacterState: {
            characterId: 'klaus_mechanic',
            trustDelta: 8,
            setFlags: { met_in_pub: true },
          },
          addJournalEntries: ['car_met_klaus_mechanic'],
        },
      },
      {
        id: 'pub_klaus_mech_talk_life',
        text: {
          en: 'Trade dry jokes about East Berlin ration queues and everyday life in the district',
          de: 'Trockene Witze über Warteschlangen und den ganz normalen Ost-Berliner Alltag tauschen',
        },
        nextNodeId: 'activity_pub_klaus_mech_intro_reply',
        effects: {
          setFlags: {
            met_klaus_mechanic: true,
            klaus_mech_remembered_workshop: true,
            klaus_mech_last_topic: 'life',
          },
          recordCurrentDayFlags: ['klaus_mech_met_day'],
          incrementFlagCounters: [
            'klaus_mech_interactions',
            'klaus_mech_ordinary_hangs',
          ],
          updateCharacterState: {
            characterId: 'klaus_mechanic',
            trustDelta: 8,
            setFlags: { met_in_pub: true },
          },
          addJournalEntries: ['car_met_klaus_mechanic'],
        },
      },
    ],
  },

  activity_pub_klaus_mech_intro_reply: {
    id: 'activity_pub_klaus_mech_intro_reply',
    locationId: 'pub',
    paragraphs: (state) => {
      const cars = state.storyFlags?.klaus_mech_last_topic === 'cars';
      return [
        cars
          ? {
              en: 'Klaus’s eyes light up at once—tracing a carburetor diagram right across the damp coaster with the blunt end of a matchstick while comparing pre-war Opel blocks against newer Sachsenring engines. Nothing weighs down the evening; for an hour it is simply two Berliners talking iron and noise.',
              de: 'Sofort leuchten Klaus’ Augen auf – mit einem abgebrannten Streichholz zeichnet er dir eine Vergaserführung auf den feuchten Bierdeckel und fachsimpelt über alte Opel-Blöcke gegen neuere Sachsenring-Motoren.',
            }
          : {
              en: 'Klaus leans back with an easy laugh, trading stories about impatient tram conductors, watery canteen soup, and trying to buy decent rubber boots in autumn. Before finishing his glass, he claps your shoulder lightly: “Drop by my workshop sometime if you’re ever walking past Pankow.”',
              de: 'Klaus lehnt sich lachend zurück und erzählt von schimpfenden Straßenbahnschaffnern, dünner Kantinensuppe und der Suche nach ordentlichen Stiefeln. Zum Abschied klopft er dir leicht auf die Schulter: „Schau ruhig mal an der Werkstatt in Pankow vorbei.“',
            },
      ];
    },
    choices: [
      {
        id: 'pub_klaus_mech_intro_done',
        text: {
          en: 'Finish your glass and walk home through the cool evening',
          de: 'Austrinken und durch den kühlen Abend heimgehen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  // =========================================================================
  // 2. ORDINARY PUB HANGOUTS & GARAGE SCHEDULE / FRIENDSHIP VISITS
  // =========================================================================
  activity_pub_klaus_mech_ordinary: {
    id: 'activity_pub_klaus_mech_ordinary',
    locationId: 'pub',
    paragraphs: (state) => {
      const talkedCars = Boolean(state.storyFlags?.klaus_mech_remembered_cars);
      return [
        {
          en: talkedCars
            ? 'Klaus Richter waves you over from his corner stool at Zur Eckkneipe with a folded newspaper tucked under one elbow. “Good—you showed up just as I needed someone who actually remembers what a clean spark plug looks like,” he laughs, tapping the rim of your glass.'
            : 'Mechanic Klaus Richter spots you stepping out of the smoky doorway and slides a spare coaster across the oak table. “Evening, {{playerName}}. Saved you a dry seat away from the draft—tell me the depot hasn’t worn you flat this week.”',
          de: talkedCars
            ? 'Klaus Richter winkt dich mit einer gefalteten Zeitung unterm Arm an seinen Eckhocker. „Gut, dass du kommst – genau heute brauchte ich jemanden, der noch weiß, wie eine saubere Zündkerze aussieht“, lacht er.'
            : 'Kfz-Mechaniker Klaus Richter entdeckt dich in der rauchigen Tür und schiebt einen Bierdeckel über den Eichentisch. „Guten Abend, {{playerName}}. Hab dir einen Platz ohne Zugluft freigehalten.“',
        },
      ];
    },
    choices: [
      {
        id: 'pub_klaus_mech_engines_chat',
        text: {
          en: 'Swap stories about stubborn engines, workshop repairs, and autumn weather',
          de: 'Geschichten über bockige Motoren, Werkstattarbeit und das Herbstwetter tauschen',
        },
        nextNodeId: 'activity_pub_klaus_mech_hangout_end',
        effects: {
          setFlags: {
            klaus_mech_remembered_cars: true,
            klaus_mech_last_topic: 'cars',
          },
          incrementFlagCounters: [
            'klaus_mech_interactions',
            'klaus_mech_ordinary_hangs',
          ],
          updateCharacterState: {
            characterId: 'klaus_mechanic',
            trustDelta: 8,
          },
        },
      },
      {
        id: 'pub_klaus_mech_talk_anna_pub',
        text: {
          en: 'Talk quietly about how long the weeks feel with Anna trapped in the West',
          de: 'Leise davon sprechen, wie lang die Wochen werden, seit Anna im Westen feststeckt',
        },
        nextNodeId: (s) =>
          hasGarageKlausFriendship(s) && !s.storyFlags?.klaus_mech_serious_seen
            ? 'activity_klaus_mech_serious_talk'
            : 'activity_pub_klaus_mech_hangout_end',
        effects: {
          setFlags: {
            klaus_mech_shared_anna: true,
            klaus_mech_last_topic: 'anna',
          },
          incrementFlagCounters: ['klaus_mech_interactions'],
          updateCharacterState: {
            characterId: 'klaus_mechanic',
            trustDelta: 7,
          },
        },
      },
    ],
  },

  activity_pub_klaus_mech_hangout_end: {
    id: 'activity_pub_klaus_mech_hangout_end',
    locationId: 'pub',
    paragraphs: (state) => {
      const topic = state.storyFlags?.klaus_mech_last_topic;
      return [
        topic === 'anna'
          ? {
              en: 'Klaus’s easy smile fades the moment the border enters the conversation. He turns his glass slowly between his palms and murmurs that half the city is carrying a hollow seat at home—sympathetic, quiet, yet keeping his thoughts strictly to himself before wishing you a safe walk.',
              de: 'Sobald die Grenze im Gespräch auftaucht, verfliegt Klaus’ Lächeln sofort. Nachdenklich dreht er sein Glas zwischen den Händen und meint leise, halb Berlin leide unter leeren Stühlen – mitfühlend, aber ohne weitere Andeutung.',
            }
          : {
              en: 'The hour passes quickly over roasted peanuts and loud jokes about the neighborhood football table. Before zipping his oilskin jacket, Klaus reminds you he’s usually tinkering at the Pankow yard if you ever drop past after shifts.',
              de: 'Die Stunde vergeht rasch bei trockenem Humor und Gesprächen über Fußball und alte Motoren. Beim Anziehen seiner Jacke erinnert Klaus dich daran, wann er in der Pankower Werkstatt anzutreffen ist.',
            },
      ];
    },
    choices: [
      {
        id: 'pub_klaus_mech_leave',
        text: {
          en: 'Thank Klaus for the company and head home',
          de: 'Klaus für den Abend danken und heimgehen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_klaus_mech_unavailable: {
    id: 'activity_klaus_mech_unavailable',
    locationId: 'klaus_garage',
    paragraphs: [
      {
        en: 'At the corrugated-iron gate of the Pankow repair garage, a teenage apprentice wipes his forehead and shakes his head. “Klaus took the handcart over to Weißensee for wheel bearings and an axle shaft—he won’t be back at the bench until evening or the weekend.”',
        de: 'Am Wellblechtor der Pankower Werkstatt wischt sich ein junger Lehrling die Stirn ab und schüttelt den Kopf. „Klaus ist nach Weißensee gefahren, Radlager und eine Achswelle holen – vor dem Abend oder dem Wochenende ist er nicht zurück.“',
      },
    ],
    choices: [
      {
        id: 'klaus_mech_unavail_back',
        text: {
          en: 'Leave a friendly greeting with the boy and catch Klaus another time',
          de: 'Einen Gruß ausrichten lassen und ein andermal wiederkommen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_klaus_mech_ordinary: {
    id: 'activity_klaus_mech_ordinary',
    locationId: 'klaus_garage',
    paragraphs: (state) => {
      const talkedCars = Boolean(state.storyFlags?.klaus_mech_remembered_cars);
      const declinedBefore = Boolean(state.storyFlags?.klaus_mech_offer_declined);
      return [
        {
          en: talkedCars
            ? 'Inside the brick workshop bay, Klaus Richter is wiping down a brass carburetor with a rag when he spots your shadow across the threshold. “There’s the fellow who knows a fouled plug when he sees one,” he grins, gesturing toward two upturned wooden crates near the bench kettle.'
            : 'In the quiet workshop bay smelling of motor oil and damp brick, Klaus Richter steps out from beneath a raised delivery sedan and grins as he wipes his hands. “Come in out of the wind, {{playerName}}. Tea’s weak, stove’s warm—what brings you past Pankow?”',
          de: talkedCars
            ? 'In der Backsteinwerkstatt wischt Klaus Richter gerade einen Messingvergaser ab, als er dich in der Tür erkennt. „Na schau, da ist ja mein Motorenkenner“, grinst er und deutet auf zwei umgedrehte Holzkisten am Werkbankkocher.'
            : 'In der nach Öl und nassem Backstein riechenden Werkstatt taucht Klaus Richter unter einem aufgebockten Wagen hervor und lacht. „Komm rein aus dem Wind, {{playerName}}. Der Tee ist dünn, der Ofen warm.“',
        },
        ...(declinedBefore
          ? [
              {
                en: 'Beneath his easy banter, Klaus watches you with quiet respect—never once pressuring or reviving what you stepped away from earlier.',
                de: 'Unter dem lockeren Ton liegt stille Achtung – kein Drängen, kein unbedachtes Wort über das, wovon du dich neulich zurückgezogen hast.',
              },
            ]
          : []),
      ];
    },
    choices: [
      {
        id: 'klaus_mech_reopen_choice',
        text: {
          en: 'Lower your voice and bring up the crossing contact Klaus mentioned before',
          de: 'Die Stimme senken und das frühere Gespräch über die Möglichkeit nach West-Berlin wieder aufnehmen',
        },
        hint: {
          en: 'Reopens the Car Smuggling introduction after declining earlier',
          de: 'Nimmt das zuvor abgelehnte Angebot wieder auf',
        },
        condition: {
          custom: (s) => canReopenGarageKlausOffer(s),
        },
        nextNodeId: 'activity_klaus_mech_reopen',
      },
      {
        id: 'klaus_mech_ordinary_engines',
        text: {
          en: 'Ask how his brake job is going and swap jokes about neighborhood drivers',
          de: 'Nach seiner Arbeit an der Bremsanlage fragen und über Fahrer aus dem Kiez scherzen',
        },
        nextNodeId: 'activity_klaus_mech_ordinary_reply',
        effects: {
          setFlags: {
            klaus_mech_remembered_cars: true,
            klaus_mech_last_topic: 'cars',
          },
          incrementFlagCounters: [
            'klaus_mech_interactions',
            'klaus_mech_ordinary_hangs',
          ],
          updateCharacterState: {
            characterId: 'klaus_mechanic',
            trustDelta: 9,
          },
        },
      },
      {
        id: 'klaus_mech_ordinary_life',
        text: {
          en: 'Share tea by the iron stove and talk about ordinary life and winter coal',
          de: 'Am Eisenofen Tee trinken und über Alltag und Wintervorräte sprechen',
        },
        nextNodeId: 'activity_klaus_mech_ordinary_reply',
        effects: {
          setFlags: {
            klaus_mech_remembered_workshop: true,
            klaus_mech_last_topic: 'life',
          },
          incrementFlagCounters: [
            'klaus_mech_interactions',
            'klaus_mech_ordinary_hangs',
          ],
          updateCharacterState: {
            characterId: 'klaus_mechanic',
            trustDelta: 8,
          },
        },
      },
      {
        id: 'klaus_mech_talk_anna_workshop',
        text: {
          en: 'Open up honestly about Anna and how unbearable the separation across the Wall feels',
          de: 'Ehrlich von Anna erzählen und davon, wie schwer die Trennung durch die Mauer wiegt',
        },
        nextNodeId: (s) =>
          hasGarageKlausFriendship(s) && !s.storyFlags?.klaus_mech_serious_seen
            ? 'activity_klaus_mech_serious_talk'
            : 'activity_klaus_mech_ordinary_reply',
        effects: {
          setFlags: {
            klaus_mech_shared_anna: true,
            klaus_mech_last_topic: 'anna',
          },
          incrementFlagCounters: ['klaus_mech_interactions'],
          updateCharacterState: {
            characterId: 'klaus_mechanic',
            trustDelta: 7,
          },
        },
      },
    ],
  },

  activity_klaus_mech_ordinary_reply: {
    id: 'activity_klaus_mech_ordinary_reply',
    locationId: 'klaus_garage',
    paragraphs: (state) => {
      const topic = state.storyFlags?.klaus_mech_last_topic;
      if (topic === 'anna') {
        return [
          {
            en: 'Klaus stops rattling the stove poker immediately when you speak of Anna. “It’s cruel what they’ve nailed across this city,” he says softly, his usual humor gone. He offers no reckless promises—only sits beside you quietly while the kettle cools, listening like an honest friend.',
            de: 'Als du von Anna sprichst, legt Klaus sofort den Schürhaken aus der Hand. „Es ist grausam, was sie durch diese Stadt geschlagen haben“, sagt er leise, ohne jeden Spott. Er gibt keine vorschnellen Versprechen, sondern hört einfach als ehrlicher Freund zu.',
          },
        ];
      }
      return [
        {
          en: 'Klaus laughs easily as he recounts a neighbor bringing in a pre-war motorcycle held together with twine and optimism. By the time you button your coat, the tension of the afternoon feels lighter—one genuine friendship earned without favors or strings.',
          de: 'Klaus lacht herzlich über einen Nachbarn, der mit einem halb mit Draht zusammengehaltenen Vorkriegsrad vorgefahren kam. Als du deinen Mantel zuknöpfst, fühlt sich der graue Tag spürbar leichter an.',
        },
      ];
    },
    choices: [
      {
        id: 'klaus_mech_ordinary_done',
        text: {
          en: 'Head back toward Prenzlauer Berg',
          de: 'Zurück nach Prenzlauer Berg gehen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  // =========================================================================
  // 3. REVEALING THE OPPORTUNITY (SERIOUS TALK + ACCEPT / DECLINE + REOPEN)
  // =========================================================================
  activity_klaus_mech_serious_talk: {
    id: 'activity_klaus_mech_serious_talk',
    locationId: 'klaus_garage',
    onEnterEffects: {
      markEventTriggered: 'ev_klaus_mech_serious_offer',
      setFlags: { klaus_mech_serious_seen: true },
      addJournalEntries: ['car_klaus_serious_offer'],
    },
    paragraphs: [
      {
        en: 'When the workshop door latches shut against the autumn draft and your conversation settles again onto Anna sitting alone in West Berlin, Klaus sets his wrench down with a quiet click. Every trace of his usual banter disappears from his face.',
        de: 'Als die Werkstatttür gegen den Herbstzug ins Schloss fällt und das Gespräch erneut auf Anna in West-Berlin kommt, legt Klaus seinen Schraubenschlüssel mit leisem Klicken beiseite. Jeder Schimmer seines üblichen Humors weicht aus seinem Gesicht.',
      },
      {
        en: '“Listen carefully to me, {{playerName}}, because I wouldn’t say this to anyone else at that bar,” he says in a low voice, looking straight at you. “Through repairs I’ve done around the city, I happen to know someone who sometimes gets people across to the West. I don’t ask him how, I don’t pry into his dealings—and I won’t give you his name unless you tell me clearly you’re truly ready to take a very dark risk.”',
        de: '„Hör mir gut zu, {{playerName}}, denn zu keinem anderen aus der Kneipe würde ich das sagen“, beginnt er gedämpft. „Über meine Arbeit in der Stadt kenne ich jemanden, der mitunter Menschen nach Westen bringt. Ich frage ihn nicht aus – und ich nenne dir weder Namen noch Treffpunkt, solange du dir nicht wirklich klar bist, ob du ein ernstes Risiko eingehen willst.“',
      },
    ],
    dialogue: [
      {
        id: 'klaus_mech_serious_line',
        speaker: { en: 'Klaus Richter (Mechanic)', de: 'Klaus Richter (Mechaniker)' },
        text: {
          en: '“Once you step into a room with him, there aren’t any friendly guarantees or cheerful timetables. So tell me honestly first: are you genuinely willing to accept that risk—or would you rather keep both feet safe here?”',
          de: '„Wenn du diesem Mann einmal gegenübersitzt, gibt es keine netten Versprechen und keinen festen Zeitplan. Sag mir ehrlich: Willst du dieses Risiko wirklich auf dich nehmen – oder lieber Abstand halten?“',
        },
      },
    ],
    choices: [
      {
        id: 'klaus_mech_accept_intro',
        text: {
          en: 'Tell Klaus sincerely you understand the danger and want to meet his contact',
          de: 'Klaus aufrichtig sagen, dass du das Risiko verstehst und seinen Bekannten treffen willst',
        },
        nextNodeId: 'activity_klaus_mech_serious_accepted',
        effects: {
          setFlags: {
            klaus_mech_offer_accepted: true,
            thomas_intro_pending: true,
            klaus_mech_offer_declined: false,
          },
          incrementFlagCounters: ['klaus_mech_interactions'],
          addRumors: ['rumor_brandt_trunk'],
          updateCharacterState: {
            characterId: 'klaus_mechanic',
            trustDelta: 8,
            addSharedInfo: ['klaus_offered_intermediary'],
          },
          updateRoute: {
            routeId: 'smuggled_out',
            discovered: true,
            addCharacter: 'klaus_mechanic',
            addConversation: 'klaus_serious_offer',
          },
        },
      },
      {
        id: 'klaus_mech_decline_intro',
        text: {
          en: 'Step back honestly—you aren’t ready to put yourself or Klaus into that danger',
          de: 'Ehrlich ablehnen – du willst dich und Klaus jetzt nicht in diese Gefahr bringen',
        },
        hint: {
          en: 'Does not lock you out permanently—you can revisit this later if trust holds',
          de: 'Schließt den Weg nicht dauerhaft aus – kann später wieder aufgegriffen werden',
        },
        nextNodeId: 'activity_klaus_mech_serious_declined',
        effects: {
          setFlags: {
            klaus_mech_offer_declined: true,
          },
          recordCurrentDayFlags: ['klaus_mech_declined_day'],
          incrementFlagCounters: ['klaus_mech_interactions'],
          addJournalEntries: ['car_klaus_declined_temporary'],
        },
      },
    ],
  },

  activity_klaus_mech_serious_accepted: {
    id: 'activity_klaus_mech_serious_accepted',
    locationId: 'klaus_garage',
    paragraphs: [
      {
        en: 'Klaus holds your gaze for three steady seconds, then lets out a tight breath and nods once. “Alright. Come back here to the garage once you have a free afternoon or evening—I’ll ask him to stop by so the two of you can speak face to face. And remember: outside these brick walls, you never heard a word from me.”',
        de: 'Klaus sieht dich drei ruhige Sekunden lang an, atmet aus und nickt einmal. „Gut. Komm die Tage wieder hier in die Werkstatt – ich sage ihm Bescheid, damit ihr unter vier Augen reden könnt. Und draußen vor der Tür hast du von mir nie ein Wort gehört.“',
      },
    ],
    choices: [
      {
        id: 'klaus_mech_serious_acc_leave',
        text: {
          en: 'Nod quietly and head home',
          de: 'Still nicken und heimgehen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_klaus_mech_serious_declined: {
    id: 'activity_klaus_mech_serious_declined',
    locationId: 'klaus_garage',
    paragraphs: [
      {
        en: 'Instead of arguing, Klaus’s shoulders relax slightly and a gentler look returns to his eyes. “Good head on your shoulders, {{playerName}}. Nobody should ever push a friend toward a border if his gut says no. We’ll forget I said a word—though my stove’s always lit whenever you feel like talking things over again.”',
        de: 'Ohne ein Wort des Drängens entspannen sich Klaus’ Schultern wieder. „Vernünftig, {{playerName}}. Niemand sollte einen Freund gegen sein eigenes Gefühl an die Grenze schicken. Damit bleibt alles unter uns – meine Tür steht dir trotzdem jederzeit offen.“',
      },
    ],
    choices: [
      {
        id: 'klaus_mech_serious_dec_leave',
        text: {
          en: 'Thank Klaus for understanding and walk home',
          de: 'Klaus für sein Verständnis danken und heimgehen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_klaus_mech_reopen: {
    id: 'activity_klaus_mech_reopen',
    locationId: 'klaus_garage',
    paragraphs: [
      {
        en: 'Klaus turns the shop radio slightly lower and wipes his palms slowly across a clean cotton rag, studying your face without humor.',
        de: 'Klaus dreht das Werkstattradio ein wenig leiser und wischt sich langsam die Hände an einem Putzlappen ab, während er dich ohne jeden Scherz mustert.',
      },
    ],
    dialogue: [
      {
        id: 'klaus_mech_reopen_line',
        speaker: { en: 'Klaus Richter (Mechanic)', de: 'Klaus Richter (Mechaniker)' },
        text: {
          en: '“I wasn’t sure you’d bring that up again, {{playerName}}. Are you certain this time—really certain?”',
          de: '„Ich war nicht sicher, ob du das noch einmal ansprichst, {{playerName}}. Bist du dir diesmal sicher – wirklich sicher?“',
        },
      },
    ],
    choices: [
      {
        id: 'klaus_mech_reopen_accept',
        text: {
          en: 'Yes—you’ve thought it through and you’re certain now; ask Klaus to arrange the meeting',
          de: 'Ja – du hast alles bedacht und bist dir sicher; Klaus um das Treffen bitten',
        },
        nextNodeId: 'activity_klaus_mech_serious_accepted',
        effects: {
          setFlags: {
            klaus_mech_offer_reopened: true,
            klaus_mech_offer_accepted: true,
            klaus_mech_offer_declined: false,
            thomas_intro_pending: true,
          },
          addJournalEntries: ['car_klaus_reopened_offer'],
          addRumors: ['rumor_brandt_trunk'],
          updateCharacterState: {
            characterId: 'klaus_mechanic',
            trustDelta: 6,
            addSharedInfo: ['klaus_reopened_intermediary'],
          },
          updateRoute: {
            routeId: 'smuggled_out',
            discovered: true,
            addCharacter: 'klaus_mechanic',
            addConversation: 'klaus_reopened_offer',
          },
        },
      },
      {
        id: 'klaus_mech_reopen_wait',
        text: {
          en: 'Hold back a bit longer—you still need a clear head before committing',
          de: 'Noch etwas zögern – du brauchst noch einen klaren Kopf',
        },
        nextNodeId: 'daily_hub',
        effects: {
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  // =========================================================================
  // 4. FIRST MEETING WITH THOMAS BERGER AT KLAUS'S GARAGE
  // =========================================================================
  activity_thomas_first_meeting: {
    id: 'activity_thomas_first_meeting',
    locationId: 'klaus_garage',
    onEnterEffects: {
      markEventTriggered: 'ev_klaus_mech_thomas_intro',
      unlockCharacters: ['thomas'],
    },
    paragraphs: [
      {
        en: 'Klaus walks beside you down the narrow alley behind his Pankow garage and unlatches the side bay door. Inside beside a cold oil drum stands a lean man in a pressed grey overcoat—dark hair combed straight back, gloves still on, eyes already measuring you before either of you speaks.',
        de: 'Klaus geht neben dir durch die schmale Gasse hinter seiner Pankower Werkstatt und schließt die Seitentür auf. Drinnen steht neben einem kalten Ölfass ein hagerer Mann im grauen Mantel – das Haar streng zurückgekämmt, die Handschuhe noch an, den Blick kühl prüfend auf dich gerichtet.',
      },
      {
        en: '“{{playerName}}, this is Thomas Berger,” Klaus says evenly, keeping his tone deliberately light without sounding nervous. “Thomas, this is the friend I mentioned. Tea’s already brewed if you two want to talk quietly.” Thomas gives a single crisp nod without offering his hand.',
        de: '„{{playerName}}, das ist Thomas Berger“, sagt Klaus ruhig, ohne Hast in der Stimme. „Thomas, das ist der Freund, von dem ich sprach. Wenn ihr zwei ungestört reden wollt, lasse ich euch kurz allein.“ Thomas nickt einmal knapp, ohne dir die Hand zu reichen.',
      },
    ],
    dialogue: [
      {
        id: 'thomas_intro_trio_line',
        speaker: { en: 'Thomas Berger', de: 'Thomas Berger' },
        text: {
          en: '“Keep introductions brief, Klaus. If you have work waiting outside, go do it.”',
          de: '„Lassen wir lange Vorreden, Klaus. Wenn Sie draußen Arbeit haben, gehen Sie ihr nach.“',
        },
      },
      {
        id: 'klaus_deniability_exit_line',
        speaker: { en: 'Klaus Richter (Mechanic)', de: 'Klaus Richter (Mechaniker)' },
        text: {
          en: '“Right—I’ve got a delivery axle to pull in the front yard anyway, {{playerName}}. Whatever you two talk about stays cleanly between yourselves; I don’t want or need to know a single detail.”',
          de: '„Stimmt – vorn im Hof wartet ohnehin noch eine Achse auf mich, {{playerName}}. Was ihr zwei besprecht, bleibt sauber unter euch; ich will und muss davon nichts wissen.“',
        },
      },
    ],
    choices: [
      {
        id: 'thomas_intro_stay_alone',
        text: {
          en: 'Watch Klaus step outside to his front yard work and face Thomas alone',
          de: 'Klaus nach vorn zu seiner Arbeit gehen lassen und Thomas allein gegenübertreten',
        },
        nextNodeId: 'activity_thomas_private_talk',
      },
    ],
  },

  activity_thomas_private_talk: {
    id: 'activity_thomas_private_talk',
    locationId: 'klaus_garage',
    paragraphs: [
      {
        en: 'Once the timber door clicks shut behind Klaus—leaving him visibly occupied under a delivery hood out in the yard where no question could ever tie him to what passes inside—Thomas pulls a brass watch from his cuff and speaks without wasting a syllable.',
        de: 'Als die Holztür hinter Klaus ins Schloss fällt und er draußen sichtbar unter einer Motorhaube arbeitet, spricht Thomas sofort weiter, ohne ein unnötiges Wort zu verlieren.',
      },
      {
        en: '“Understand the terms plainly,” Thomas says in a flat, unhurried voice. “I may be able to arrange passage by vehicle across a border checkpoint to West Berlin. I do not promise that a slot will open quickly, and I certainly do not promise success. Arrangements take uncertain time—and until I contact you, you carry on your ordinary shifts and tell nobody my name.”',
        de: '„Verstehen Sie die Lage ohne Umschweife“, sagt Thomas trocken und sachlich. „Es ist möglich, dass ich eine Überfahrt im Fahrzeug nach West-Berlin vermitteln kann. Ich verspreche weder einen schnellen Termin noch irgendeine Gewissheit. Alles braucht ungewisse Zeit – bis ich mich melde, gehen Sie ganz normal Ihrer Arbeit nach und nennen niemandem meinen Namen.“',
      },
      {
        en: 'He volunteers nothing about himself, asks nothing about Anna, and mentions neither price nor motive—only cold terms of silence and patience.',
        de: 'Er gibt nichts über sich preis, fragt nicht nach Anna und erwähnt weder Geld noch eigene Beweggründe – nur Verschwiegenheit und ungewisses Warten.',
      },
    ],
    dialogue: [
      {
        id: 'thomas_private_terms_line',
        speaker: { en: 'Thomas Berger', de: 'Thomas Berger' },
        text: {
          en: '“I will make contact when there is something to tell—whether directly, through Klaus’s bench, or via someone you do not know. Do not come looking for me. Wait until you hear.”',
          de: '„Ich melde mich, sobald es etwas zu sagen gibt – persönlich, über Klaus oder über jemanden, den Sie nicht kennen. Suchen Sie mich nicht auf. Warten Sie einfach.“',
        },
      },
    ],
    choices: [
      {
        id: 'thomas_accept_uncertainty',
        text: {
          en: 'Agree calmly to his terms and accept the uncertain wait',
          de: 'Seinen Bedingungen ruhig zustimmen und das ungewisse Warten annehmen',
        },
        nextNodeId: 'activity_thomas_meeting_end',
        effects: {
          setFlags: {
            thomas_first_meeting_done: true,
            thomas_intro_pending: false,
            met_thomas: true,
          },
          initCarSmugglingWait: true,
          addRumors: ['rumor_thomas_arrangement'],
          addJournalEntries: ['car_met_thomas_garage'],
          updateCharacterState: {
            characterId: 'thomas',
            addSharedInfo: ['thomas_terms_set'],
          },
          updateRoute: {
            routeId: 'smuggled_out',
            discovered: true,
            trustEstablished: true,
            addCharacter: 'thomas',
            addConversation: 'thomas_garage_intro',
            addEvent: 'car_smuggling_wait_started',
          },
        },
      },
      {
        id: 'thomas_walk_away_cold',
        text: {
          en: 'Refuse his cold terms—tell him you will not put your life in a stranger’s hands',
          de: 'Seine kühlen Bedingungen ablehnen – du willst dein Leben keinem Fremden anvertrauen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          setFlags: {
            thomas_first_meeting_done: true,
            thomas_intro_pending: false,
            car_smuggling_abandoned: true,
          },
          markMissedOpportunity: 'route_smuggled_out',
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_thomas_meeting_end: {
    id: 'activity_thomas_meeting_end',
    locationId: 'klaus_garage',
    paragraphs: [
      {
        en: 'Thomas does not nod goodbye; he simply slips out through the rear alley door before Klaus even finishes clattering his wrenches in the front yard. Out front, Klaus asks nothing—only grins slightly and remarks that the evening train looks brisk as you step back onto the street.',
        de: 'Thomas verabschiedet sich nicht; er verschwindet lautlos durch die Hintertür, noch ehe Klaus vorn die Schraubenschlüssel beiseitelegt. Draußen fragt Klaus nach nichts – er wünscht dir nur ruhig einen guten Heimweg.',
      },
    ],
    choices: [
      {
        id: 'thomas_meeting_leave',
        text: {
          en: 'Walk home quietly and return to daily life while waiting',
          de: 'Still heimgehen und während des Wartens den gewohnten Alltag weiterführen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_klaus_mech_wait_chat: {
    id: 'activity_klaus_mech_wait_chat',
    locationId: 'klaus_garage',
    paragraphs: [
      {
        en: 'Klaus looks up from a grease-stained manifold gasket and waves you over to the stove kettle, keeping his voice light and ordinary. Just as he promised, he knows nothing of Thomas’s arrangements—talking cheerfully instead about cold starter batteries and a loud neighbor’s Trabant.',
        de: 'Klaus blickt von einer Dichtung auf und winkt dich freundlich an den Teekocher, ganz im gewohnten Alltagston. Wie vereinbart weiß er nichts von Thomas’ Schritten und plaudert stattdessen locker über schwache Autobatterien.',
      },
    ],
    choices: [
      {
        id: 'klaus_wait_ordinary_back',
        text: {
          en: 'Share a quiet cup of tea with Klaus and keep life looking completely ordinary',
          de: 'Eine ruhige Tasse Tee mit Klaus trinken und den Alltag völlig normal weiterleben',
        },
        nextNodeId: 'daily_hub',
        effects: {
          incrementFlagCounters: ['klaus_mech_interactions'],
          updateCharacterState: {
            characterId: 'klaus_mechanic',
            trustDelta: 4,
          },
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  // =========================================================================
  // 5. IRREGULAR COMMUNICATION DURING THE VARIABLE WAITING PERIOD (3 METHODS)
  // =========================================================================
  event_car_comm_1: {
    id: 'event_car_comm_1',
    locationId: 'street_schoenhauser',
    time: '07:20',
    timePeriod: 'morning',
    onEnterEffects: {
      markEventTriggered: 'ev_car_comm_1',
      setFlags: { car_comm_1_seen: true },
      addJournalEntries: ['car_thomas_irregular_contact'],
    },
    paragraphs: (state) => {
      const method = state.storyFlags?.car_comm_1_method;
      if (method === 'klaus_relay') {
        return [
          {
            en: 'Outside the bakery on Schönhauser Allee, mechanic Klaus Richter stops briefly beside your bicycle and hands you an empty spark-plug box as though returning borrowed change. “A man asked me to pass that along without saying a word,” Klaus murmurs, eyes straight ahead. Inside is an unsigned pencil line: “Schedules tightening. Nothing ready yet. Keep quiet.”',
            de: 'Vor dem Bäcker an der Schönhauser Allee hält Klaus Richter kurz neben dir an und drückt dir eine leere Zündkerzenschachtel in die Hand. „Sollte dir das ohne Kommentar geben“, murmelt er. Darin liegt ein Zettel ohne Unterschrift: „Pläne verzögern sich. Noch nichts frei. Ruhig bleiben.“',
          },
        ];
      }
      if (method === 'intermediary') {
        return [
          {
            en: 'Near the tram island, a man in a grey railway cap you have never seen before brushes past your coat pocket and speaks cleanly without turning his head: “Word from Berger—nothing has changed yet. Don’t look for him.” By the time the tram bell clangs, he has vanished into the crowd.',
            de: 'An der Straßenbahnhaltestelle streift ein völlig fremder Mann im grauen Mantel kurz an dir vorbei und spricht ohne sich umzudrehen: „Nachricht von Berger – noch hat sich nichts bewegt. Suchen Sie ihn nicht.“ Ehe du dich umsiehst, ist er in der Menge verschwunden.',
          },
        ];
      }
      return [
        {
          en: 'At the dim corner by the coal shed, Thomas Berger steps out from the doorway just long enough to match your stride for half a block. His face is pale, dry, and unreadable. “Nothing has changed yet,” he says flatly. “Keep your shifts clean and stay patient.” Before the corner lamp, he turns down a side passage alone.',
          de: 'An der dunklen Ecke beim Kohlenschuppen tritt Thomas Berger kurz aus einem Hauseingang und geht zehn Schritte schweigend neben dir her. „Es hat sich noch nichts geändert“, sagt er kühl. „Gehen Sie weiter regelmäßig zur Arbeit und bleiben Sie still.“ An der nächsten Ecke biegt er wortlos ab.',
        },
      ];
    },
    choices: [
      {
        id: 'car_comm_1_ack',
        text: {
          en: 'Keep walking at an ordinary pace and let the day unfold normally',
          de: 'Ganz ruhig weitergehen und den Tag wie gewohnt fortsetzen',
        },
        nextNodeId: (s) =>
          s.turningPointReached ? 'camp_b_waiting_bridge' : 'daily_hub',
      },
    ],
  },

  event_car_comm_2: {
    id: 'event_car_comm_2',
    locationId: 'apartment',
    time: '07:10',
    timePeriod: 'morning',
    onEnterEffects: {
      markEventTriggered: 'ev_car_comm_2',
      setFlags: { car_comm_2_seen: true },
    },
    paragraphs: (state) => {
      const method = state.storyFlags?.car_comm_2_method;
      const methodText = getMethodLabel(method, 'en');
      const methodTextDe = getMethodLabel(method, 'de');
      return [
        {
          en: `After several silent days with no sign from anyone, brief word reaches you again—${methodText}. There is still no date and no certainty.`,
          de: `Nach mehreren völlig stillen Tagen erreicht dich unerwartet wieder ein kurzes Zeichen – ${methodTextDe}. Noch immer gibt es weder Datum noch Gewissheit.`,
        },
        {
          en: 'The message itself carries barely six words: “Checkpoint rosters shifted. Stay clear of trouble. Wait.” Whether anything real is moving behind closed doors or everything is stalled, you are left carrying on normal work with no way to verify either.',
          de: 'Die Nachricht enthält kaum mehr als ein paar nüchterne Worte: „Schichtpläne am Übergang geändert. Unauffällig bleiben. Warten.“ Ob sich tatsächlich etwas bewegt oder alles stillsteht, lässt sich nicht überprüfen.',
        },
      ];
    },
    choices: [
      {
        id: 'car_comm_2_ack',
        text: {
          en: 'Destroy any slip carefully and keep your routine steady',
          de: 'Den Hinweis vorsichtig vernichten und im gewohnten Alltag bleiben',
        },
        nextNodeId: (s) =>
          s.turningPointReached ? 'camp_b_waiting_bridge' : 'daily_hub',
      },
    ],
  },

  // =========================================================================
  // 6. THOMAS BERGER'S FINANCIAL MOTIVATION REVEAL (LATER CONVERSATION)
  // =========================================================================
  event_thomas_financial_reveal: {
    id: 'event_thomas_financial_reveal',
    locationId: 'back_lane_east',
    time: '18:40',
    timePeriod: 'evening',
    onEnterEffects: {
      markEventTriggered: 'ev_thomas_financial_reveal',
      addJournalEntries: ['car_thomas_money_reveal'],
    },
    paragraphs: [
      {
        en: 'Turning out of the damp lane behind Prenzlauer Allee toward evening, you find Thomas Berger waiting calmly beneath an unlit archway. No Klaus, no courier—just Thomas leaning against wet brick with his collar turned up against the drizzle.',
        de: 'Als du gegen Abend in eine feuchte Seitenstraße hinter der Prenzlauer Allee einbiegst, wartet Thomas Berger allein unter einem dunklen Torbogen – ohne Klaus, ohne Boten, den Mantelkragen gegen den Nieselregen hochgeschlagen.',
      },
      {
        en: '“Hold on a second before you ask about dates,” he says softly, his eyes cold as river ice. “I’ve been hearing how patiently you wait, how earnestly Klaus vouched for your character. Let’s drop any quiet misunderstanding right here so neither of us wastes breath later.”',
        de: '„Bleiben Sie kurz stehen, bevor Sie nach einem Termin fragen“, sagt er leise, mit kaltem, reglosem Blick. „Klaus spricht ständig davon, wie anständig und geduldig Sie seien. Räumen wir hier besser jedes Missverständnis sofort aus.“',
      },
    ],
    dialogue: [
      {
        id: 'thomas_money_reveal_line',
        speaker: { en: 'Thomas Berger', de: 'Thomas Berger' },
        text: {
          en: '“I’m only doing this for the money. My contact in West Berlin pays me for every person I get across—did you think I genuinely cared about you or your girlfriend?”',
          de: '„Ich mache das nur wegen des Geldes. Mein Kontaktmann in West-Berlin zahlt für jeden, den ich rüberbringe – dachten Sie etwa, Sie oder Ihre Freundin lägen mir persönlich am Herzen?“',
        },
      },
    ],
    choices: [
      {
        id: 'thomas_reveal_stay_quiet',
        text: {
          en: 'Stay quiet—let his words pass without challenging him and keep the deal strictly professional',
          de: 'Schweigen – seine Worte ohne Widerspruch hinnehmen und beim reinen Geschäft bleiben',
        },
        nextNodeId: 'event_thomas_financial_after_quiet',
        effects: {
          setFlags: {
            thomas_financial_revealed: true,
            thomas_confronted: false,
            thomas_hostility: false,
            thomas_betrayal_eligible: false,
          },
          updateCharacterState: {
            characterId: 'thomas',
            addSharedInfo: ['thomas_admitted_payment'],
          },
        },
      },
      {
        id: 'thomas_reveal_confront',
        text: {
          en: 'Confront Thomas—tell him straight that trading on separated people for cash is contemptible',
          de: 'Thomas zur Rede stellen – ihm offen sagen, wie verächtlich das Geschäft mit der Not ist',
        },
        nextNodeId: 'event_thomas_financial_after_confront',
        effects: {
          setFlags: {
            thomas_financial_revealed: true,
            thomas_confronted: true,
            thomas_hostility: true,
            thomas_betrayal_eligible: true,
          },
          addJournalEntries: ['car_thomas_confronted'],
          updateCharacterState: {
            characterId: 'thomas',
            trustDelta: -18,
            addSharedInfo: ['thomas_admitted_payment'],
            setFlags: { confronted_by_player: true },
          },
        },
      },
    ],
  },

  event_thomas_financial_after_quiet: {
    id: 'event_thomas_financial_after_quiet',
    locationId: 'back_lane_east',
    paragraphs: [
      {
        en: 'For a second Thomas studies your silence, visibly satisfied that you neither flinched nor preached. “Good,” he replies crisply. “A clean transaction is the safest kind in this city. Wait for my word—and keep your nose clean.”',
        de: 'Einen Moment prüft Thomas dein Schweigen, sichtbar zufrieden, dass du keine moralischen Vorwürfe machst. „Gut“, sagt er knapp. „Ein klares Geschäft ist hier noch das Verlässlichste. Warten Sie auf mein Zeichen.“',
      },
    ],
    choices: [
      {
        id: 'thomas_quiet_leave',
        text: {
          en: 'Turn back toward your street without another word',
          de: 'Wortlos umkehren und heimgehen',
        },
        nextNodeId: (s) =>
          s.turningPointReached ? 'camp_b_waiting_bridge' : 'daily_hub',
        effects: {
          setLocation: 'apartment',
        },
      },
    ],
  },

  event_thomas_financial_after_confront: {
    id: 'event_thomas_financial_after_confront',
    locationId: 'back_lane_east',
    paragraphs: [
      {
        en: 'Thomas’s jaw tightens until a pale line shows along his cheek. Whatever thin professional courtesy existed between you vanishes completely. “Careful who you lecture on a dark corner,” he replies in an icy whisper. “You want across this border—not a sermon. Don’t mistake who needs whom when my line rings.”',
        de: 'Thomas’ Kiefer spannt sich hart an; jeder Rest kühler Höflichkeit erlischt augenblicklich. „Passen Sie auf, wen Sie in einer dunklen Straße belehren“, zischt er eisig. „Sie wollen über diese Grenze – nicht ich. Vergessen Sie nicht, wer hier von wem abhängt.“',
      },
    ],
    choices: [
      {
        id: 'thomas_confront_leave',
        text: {
          en: 'Leave the lane with a cold knot in your stomach',
          de: 'Die Gasse mit einem kalten Gefühl im Magen verlassen',
        },
        nextNodeId: (s) =>
          s.turningPointReached ? 'camp_b_waiting_bridge' : 'daily_hub',
        effects: {
          setLocation: 'apartment',
        },
      },
    ],
  },

  event_car_comm_3: {
    id: 'event_car_comm_3',
    locationId: 'apartment',
    time: '07:15',
    timePeriod: 'morning',
    onEnterEffects: {
      markEventTriggered: 'ev_car_comm_3',
      setFlags: { car_comm_3_seen: true },
    },
    paragraphs: (state) => {
      const hostile = Boolean(state.storyFlags?.thomas_hostility);
      const method = state.storyFlags?.car_comm_3_method;
      const methodEn = getMethodLabel(method, 'en');
      const methodDe = getMethodLabel(method, 'de');
      return [
        hostile
          ? {
              en: `Late in the week, another terse note reaches you—${methodEn}. There is an unmistakable edge to its phrasing since you confronted him: “No changes yet. Do not test my patience or speak out of turn if you still intend to leave.”`,
              de: `Gegen Ende der Woche erreicht dich erneut eine knappe Botschaft – ${methodDe}. Seit deiner Konfrontation schwingt darin spürbare Kälte mit: „Noch nichts. Stellen Sie meine Geduld nicht noch einmal auf die Probe.“`,
            }
          : {
              en: `Late in the week, a short quiet message arrives—${methodEn}: “Driver check delayed by weather. Hold steady. Soon.” Businesslike, distant, yet still moving.`,
              de: `Gegen Ende der Woche erreicht dich eine knappe Rückmeldung – ${methodDe}: „Prüfung durch Wetter verzögert. Ruhig bleiben. Bald.“ Kühl und sachlich, doch noch in Bewegung.`,
            },
      ];
    },
    choices: [
      {
        id: 'car_comm_3_ack',
        text: {
          en: 'Tuck the warning away and wait for final word',
          de: 'Den Hinweis ruhig abhaken und auf das letzte Wort warten',
        },
        nextNodeId: (s) =>
          s.turningPointReached ? 'camp_b_waiting_bridge' : 'daily_hub',
      },
    ],
  },

  // =========================================================================
  // 7. CAMPAIGN COMPLETION — THOMAS SIGNALS OPPORTUNITY AVAILABLE
  // =========================================================================
  event_thomas_opportunity_ready: {
    id: 'event_thomas_opportunity_ready',
    locationId: 'apartment',
    time: '07:05',
    timePeriod: 'morning',
    onEnterEffects: {
      markEventTriggered: 'ev_thomas_opportunity_ready',
      resolveThomasBetrayalRoll: true,
      setFlags: {
        car_opportunity_ready: true,
        car_opportunity_resolved: true,
        car_smuggling_waiting: false,
      },
      addJournalEntries: ['car_thomas_opportunity_ready'],
      updateRoute: {
        routeId: 'smuggled_out',
        discovered: true,
        trustEstablished: true,
        available: true,
        addEvent: 'thomas_opportunity_confirmed',
      },
    },
    paragraphs: (state) => {
      const hostile = Boolean(state.storyFlags?.thomas_hostility);
      return [
        {
          en: hostile
            ? 'Before dawn, an unmarked slip sits pressed right under your outer door latch—barely five dry words in Thomas Berger’s cramped hand: “Vehicle slot open. Be ready.” No signature, no greeting, only the cold echo of your last argument hanging over the staircase.'
            : 'Before dawn, a plain folded slip lies pressed beneath your outer door latch—just five crisp words in Thomas Berger’s cramped handwriting: “A vehicle slot is open.” No signature, no reassurance, only the quiet certainty that the long wait has reached its edge.',
          de: hostile
            ? 'Noch vor Morgengrauen steckt ein unbeschrifteter Zettel unter deiner Wohnungstür – fünf knappe Worte in Thomas Bergers enger Handschrift: „Fahrzeugplatz frei. Halten Sie sich bereit.“ Keine Anrede, kein Gruß, nur der kühle Nachhall eures Streits.'
            : 'Noch vor Morgengrauen steckt ein unscheinbarer Zettel unter der Wohnungstür – fünf knappe Worte in Thomas Bergers Handschrift: „Ein Fahrzeugplatz ist frei.“ Keine Unterschrift, keine Beschönigung, nur das Ende des ungewissen Wartens.',
        },
        state.turningPointReached
          ? {
              en: 'Everything on the turning point now converges right here: you can step into the arranged Car Smuggling crossing now or prepare in town first.',
              de: 'Nach dem Wendepunkt im Oktober läuft alles auf diesen Abend zu: Du kannst den vermittelten Fahrzeugübergang direkt antreten oder dich zunächst in Ruhe bereithalten.',
            }
          : {
              en: 'Route B (Im Kofferraum — Smuggled Out) is now open as an active escape path when October’s turning point arrives.',
              de: 'Weg B (Im Kofferraum) steht dir damit zum Wendepunkt im Oktober als bestätigte Fluchtmöglichkeit offen.',
            },
      ];
    },
    choices: [
      {
        id: 'thomas_ready_begin_now',
        text: {
          en: 'Commit to the arranged crossing now — enter Route B (Im Kofferraum)',
          de: 'Den vermittelten Übergang jetzt antreten – Kampagne B (Im Kofferraum) beginnen',
        },
        condition: {
          custom: (s) => Boolean(s.turningPointReached),
        },
        nextNodeId: 'camp_b_intro',
        effects: {
          setEscapeRoute: 'smuggled_out',
          updateRoute: { routeId: 'smuggled_out', outcome: 'selected' },
        },
      },
      {
        id: 'thomas_ready_continue_day',
        text: {
          en: 'Burn the paper slip over the washbasin and step into the morning calmly',
          de: 'Den Zettel über dem Waschbecken verbrennen und ruhig in den Tag gehen',
        },
        nextNodeId: 'daily_hub',
      },
    ],
  },

  // =========================================================================
  // 8. POST-OCTOBER 27 WAITING BRIDGE (IF STILL IN WAITING PERIOD AT OCT 27)
  // =========================================================================
  camp_b_waiting_bridge: {
    id: 'camp_b_waiting_bridge',
    locationId: 'apartment',
    paragraphs: [
      {
        en: 'You are holding onto the arrangement made with Thomas Berger while ordinary days continue to turn. Until Thomas sends word that a vehicle opening is ready, you must keep going to work, writing Anna, and moving quietly through Berlin without drawing notice.',
        de: 'Du hältst an der Verabredung mit Thomas Berger fest, während die grauen Herbsttage weiterlaufen. Bis sein Zeichen eintrifft, heißt es weiterarbeiten, Anna schreiben und im Alltag völlig unauffällig bleiben.',
      },
    ],
    choices: [
      {
        id: 'camp_b_bridge_continue_life',
        text: {
          en: 'Continue ordinary daily life while waiting for Thomas Berger’s contact',
          de: 'Den normalen Alltag fortführen und auf Thomas Bergers Zeichen warten',
        },
        nextNodeId: 'daily_hub',
      },
      {
        id: 'camp_b_bridge_step_into_crossing',
        text: {
          en: 'Thomas’s word has arrived — begin Route B: Im Kofferraum',
          de: 'Thomas’ Zeichen ist da – Weg B (Im Kofferraum) antreten',
        },
        condition: {
          hasFlags: { car_opportunity_ready: true },
        },
        nextNodeId: 'camp_b_intro',
        effects: {
          setEscapeRoute: 'smuggled_out',
          updateRoute: { routeId: 'smuggled_out', outcome: 'selected' },
        },
      },
    ],
  },
};

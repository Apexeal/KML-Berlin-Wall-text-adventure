import { StoryNode } from '../types/game';
import { getTunnelWaitStatus } from '../engine/tunnelHelpers';

export const TUNNEL_NODES: Record<string, StoryNode> = {
  // =========================================================================
  // 1. FIRST MEETING AT ZUR ECKKNEIPE (CAN BE MISSED)
  // =========================================================================
  activity_pub_friedrich_intro: {
    id: 'activity_pub_friedrich_intro',
    locationId: 'pub',
    time: '19:40',
    timePeriod: 'evening',
    onEnterEffects: {
      markEventTriggered: 'ev_pub_friedrich_intro',
    },
    paragraphs: [
      {
        en: 'Zur Eckkneipe smells of wet wool coats and damp coal smoke. Near the coat rack sits a quiet man in his early thirties wearing a clean canvas work jacket, nursing a single glass of pale beer while two regulars further down the bar murmur nervously about guards along Bernauer Straße.',
        de: 'In der Eckkneipe riecht es nach nassen Wollmänteln und kaltem Zigarettenrauch. Nahe der Garderobe sitzt ein ruhiger Mann Anfang dreißig in sauberer Arbeitsjoppe vor einem einzelnen Glas Hellem, während am Tresen zwei Stammgäste leise über die Sperren an der Bernauer Straße reden.',
      },
      {
        en: 'When you step up to hang your cap, he glances over calmly—no swagger, no loud political jokes—and nudges the empty chair beside his elbow slightly clear so you don’t catch your sleeve on the stove rail.',
        de: 'Als du deine Mütze aufhängst, blickt er ruhig auf – ohne großes Gehabe, ohne laute Sprüche – und rückt den freien Stuhl neben sich ein Stück zurecht, damit dein Ärmel nicht am Ofengeländer hängen bleibt.',
      },
    ],
    dialogue: [
      {
        id: 'pub_friedrich_greeting',
        speaker: { en: 'Friedrich Weber', de: 'Friedrich Weber' },
        text: {
          en: '“Evening. Cold drizzle out there tonight—looks like September is turning early. Grab the chair if your feet are tired; I’m only staying for one glass before heading home to my wife and the little ones.”',
          de: '„Guten Abend. Ganz schön feucht draußen heute – der September kündigt sich früh an. Nimm dir ruhig den Stuhl; ich bleibe nur auf ein Glas, bevor ich zu meiner Frau und den Kindern heimgehe.“',
        },
      },
    ],
    choices: [
      {
        id: 'friedrich_intro_talk_ordinary',
        text: {
          en: 'Sit down calmly, introduce yourself, and talk about shift work and Berlin weather',
          de: 'Dich ruhig dazusetzen, dich vorstellen und über Schichtarbeit und das Wetter sprechen',
        },
        nextNodeId: 'activity_pub_friedrich_intro_warm',
        effects: {
          unlockCharacters: ['friedrich'],
          setFlags: {
            met_friedrich: true,
            friedrich_remembered_family: true,
          },
          recordCurrentDayFlags: ['friedrich_met_day'],
          incrementFlagCounters: ['friedrich_interactions', 'friedrich_ordinary_hangs'],
          updateCharacterState: {
            characterId: 'friedrich',
            trustDelta: 10,
            setFlags: { met_in_pub: true },
          },
          appendCharacterNote: {
            characterId: 'friedrich',
            note: {
              en: 'Met quietly at Zur Eckkneipe. Mentioned his wife Johanna and two small children at home in Gleimviertel.',
              de: 'Ruhig in der Eckkneipe kennengelernt. Erwähnte seine Frau Johanna und zwei kleine Kinder im Gleimviertel.',
            },
          },
          addJournalEntries: ['tunnel_met_friedrich'],
        },
      },
      {
        id: 'friedrich_intro_ask_border_blunt',
        text: {
          en: 'Ask him bluntly whether anyone around here knows how people slip across the border',
          de: 'Ihn direkt fragen, ob man hier in der Gegend jemanden kennt, der rüberhilft',
        },
        nextNodeId: 'activity_pub_friedrich_intro_cold',
        effects: {
          setFlags: { friedrich_opportunity_missed: true },
          markMissedOpportunity: 'route_the_tunnel',
          behaviorTags: ['suspiciousContacts'],
        },
      },
      {
        id: 'friedrich_intro_nod_away',
        text: {
          en: 'Thank him with a brief nod and take a stool alone at the zinc counter instead',
          de: 'Nur kurz nicken und dich stattdessen allein an den Zinktresen setzen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          setFlags: { friedrich_opportunity_missed: true },
          markMissedOpportunity: 'route_the_tunnel',
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_pub_friedrich_intro_warm: {
    id: 'activity_pub_friedrich_intro_warm',
    locationId: 'pub',
    paragraphs: [
      {
        en: 'For twenty minutes neither of you mentions politics or boundaries. He introduces himself simply as Friedrich Weber—a heating and pipe fitter over toward Gleimviertel—and admits with a quiet smile that his six-year-old son Lukas expects a bedtime story every night even when his hands still ache from heavy wrenches.',
        de: 'Zwanzig Minuten lang verliert keiner von euch ein Wort über Politik oder Grenzen. Er stellt sich schlicht als Friedrich Weber vor – Heizungsmonteur aus dem Gleimviertel – und gesteht mit leisem Lächeln, dass sein kleiner Sohn Lukas jeden Abend eine Geschichte verlangt, selbst wenn ihm noch die Hände von den Rohrzangen schmerzen.',
      },
      {
        en: 'When he stands to button his coat, he pauses briefly. “You seem decent, {{playerName}}, and you actually listen instead of shouting across tables. Look me up near the Gleimviertel corner on a free afternoon or weekend if you ever want a quiet walk away from empty walls.”',
        de: 'Als er aufsteht und seinen Mantel zuknöpft, hält er kurz inne. „Du machst einen ruhigen Eindruck, {{playerName}}, und hörst zu, statt am Tresen groß zu reden. Schau mal an einem freien Nachmittag oder Wochenende im Gleimviertel vorbei, wenn dir nach einem stillen Spaziergang ist.“',
      },
    ],
    choices: [
      {
        id: 'friedrich_intro_warm_leave',
        text: {
          en: 'Wish Friedrich’s family well and walk back to Dunckerstraße',
          de: 'Friedrich und seiner Familie alles Gute wünschen und heimgehen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_pub_friedrich_intro_cold: {
    id: 'activity_pub_friedrich_intro_cold',
    locationId: 'pub',
    paragraphs: [
      {
        en: 'The quiet warmth leaves Friedrich’s eyes in a heartbeat. His hand tightens once around his glass, and he looks squarely at his watch instead of your face.',
        de: 'Die ruhige Wärme weicht augenblicklich aus Friedrichs Blick. Seine Hand schließt sich kurz fester um das Glas, und er sieht auf seine Uhr statt in dein Gesicht.',
      },
      {
        en: '“I fix boiler pipes and go home to my children,” he says evenly, loud enough for the bartender to hear if anyone happened to glance over. “You have the wrong table for street gossip, friend.” He leaves three coins beside the coaster and walks out into the drizzle without looking back.',
        de: '„Ich repariere Heizungsrohre und gehe abends heim zu meinen Kindern“, sagt er gleichmütig und so klar, dass der Wirt es hören könnte. „Für solche Fragen bist du am falschen Tisch.“ Er legt Münzen auf den Bierdeckel und geht in den Nieselregen hinaus, ohne sich umzusehen.',
      },
    ],
    choices: [
      {
        id: 'friedrich_intro_cold_leave',
        text: {
          en: 'Finish your drink quietly and head home',
          de: 'Schweigend austrinken und heimgehen',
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
  // 2. CHANCE PUB MEETINGS & REALISTIC UNAVAILABILITY
  // =========================================================================
  activity_pub_friedrich_ordinary: {
    id: 'activity_pub_friedrich_ordinary',
    locationId: 'pub',
    time: '19:45',
    timePeriod: 'evening',
    onEnterEffects: {
      markEventTriggered: 'ev_pub_friedrich_hangout',
    },
    paragraphs: (state) => {
      const hasRemembered = Boolean(state.storyFlags?.friedrich_remembered_family);
      return [
        {
          en: 'Inside Zur Eckkneipe, you spot Friedrich Weber tucked quietly into the corner bench reading a creased plumbing catalog while waiting for a mug of dark beer.',
          de: 'In der Eckkneipe entdeckst du Friedrich Weber still auf der Eckbank, wie er in einem zerknickten Katalog blättert und auf sein Glas Dunkles wartet.',
        },
        hasRemembered
          ? {
              en: 'He brightens slightly when you sit down. “Glad it’s you, {{playerName}}. Johanna sent me out for ten minutes of quiet because Lukas and little Emma turned the kitchen into a train yard again.”',
              de: 'Er lächelt kurz auf, als du dich setzt. „Gut, dass du es bist, {{playerName}}. Johanna hat mich für zehn ruhige Minuten weggeschickt, weil Lukas und die kleine Emma in der Küche wieder Eisenbahn gespielt haben.“',
            }
          : {
              en: 'He nods politely as you pull out the opposite chair, keeping conversation unhurried and grounded in work and neighborhood news.',
              de: 'Er nickt freundlich, als du den Stuhl gegenüber ziehst, und spricht ruhig über Arbeit und Alltag im Viertel.',
            },
      ];
    },
    choices: [
      {
        id: 'pub_friedrich_family_talk',
        text: {
          en: 'Ask how Johanna, Lukas, and little Emma are doing—and share news of Anna’s letters',
          de: 'Nach Johanna, Lukas und der kleinen Emma fragen – und von Annas Briefen erzählen',
        },
        nextNodeId: 'activity_pub_friedrich_ordinary_end',
        effects: {
          setFlags: {
            friedrich_remembered_family: true,
            friedrich_last_topic: 'family',
          },
          incrementFlagCounters: ['friedrich_interactions', 'friedrich_ordinary_hangs'],
          updateCharacterState: {
            characterId: 'friedrich',
            trustDelta: 9,
          },
        },
      },
      {
        id: 'pub_friedrich_brother_talk',
        text: {
          en: 'Mention how hard it feels having someone close in West Berlin, and listen if he shares anything',
          de: 'Erzählen, wie schwer die Trennung von jemandem in West-Berlin wiegt, und zuhören',
        },
        nextNodeId: 'activity_pub_friedrich_ordinary_end',
        effects: {
          setFlags: {
            friedrich_remembered_michael: true,
            friedrich_last_topic: 'west_ties',
          },
          incrementFlagCounters: ['friedrich_interactions', 'friedrich_ordinary_hangs'],
          updateCharacterState: {
            characterId: 'friedrich',
            trustDelta: 10,
          },
        },
      },
    ],
  },

  activity_pub_friedrich_ordinary_end: {
    id: 'activity_pub_friedrich_ordinary_end',
    locationId: 'pub',
    paragraphs: (state) => {
      if (state.storyFlags?.friedrich_last_topic === 'west_ties') {
        return [
          {
            en: 'Friedrich stares silently into his glass for several seconds before speaking low. “My younger brother Michael lives over in Wedding,” he admits quietly—not as a grand confession, simply one man trusting another with an ache. “Before August he brought bicycles over for the kids every second Sunday. Now Johanna and I catch ourselves setting an extra saucer out of habit.”',
            de: 'Friedrich blickt mehrere Sekunden still in sein Glas, bevor er leise antwortet. „Mein jüngerer Bruder Michael wohnt drüben im Wedding“, gibt er zu – nicht als großes Geheimnis, sondern wie jemand, der einem anderen Schmerz anvertraut. „Vor dem August kam er jeden zweiten Sonntag mit den Kindern. Jetzt stellen Johanna und ich manchmal noch aus Gewohnheit eine Tasse zu viel hin.“',
          },
        ];
      }
      return [
        {
          en: 'Friedrich laughs softly when you recall how Lukas insists on railway stories before sleep, and he listens warmly as you speak about Anna’s letters from Charlottenburg. Nothing urgent is settled—yet when you step into the night air together, the street feels less lonely.',
          de: 'Friedrich lacht leise, als du an Lukas’ Eisenbahngeschichten anknüpfst, und hört aufmerksam zu, als du von Annas Briefen aus Charlottenburg erzählst. Nichts Drängendes wird besprochen – und doch fühlt sich die dunkle Straße danach weniger einsam an.',
        },
      ];
    },
    choices: [
      {
        id: 'pub_friedrich_ordinary_home',
        text: {
          en: 'Part ways cleanly before curfew and walk home',
          de: 'Sich ruhig vor der Sperrstunde verabschieden und heimgehen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_friedrich_unavailable: {
    id: 'activity_friedrich_unavailable',
    locationId: 'friedrich_flat',
    paragraphs: (state) => {
      const isAfternoon = state.timePeriod === 'afternoon';
      return [
        isAfternoon
          ? {
              en: 'You walk over toward Friedrich’s building in Gleimviertel, only to find his stairwell bell unanswered and a neighbor carrying coal buckets up from the cellar. “Herr Weber’s still out on an afternoon pipe repair down in Lichtenberg,” she calls down kindly. “He doesn’t get home before dark on shifts like that.”',
              de: 'Du gehst hinüber ins Gleimviertel, doch an Friedrichs Wohnungstür öffnet niemand. Eine Nachbarin mit Kohleneimer ruft freundlich herüber: „Herr Weber ist nachmittags noch auf Rohrmontage in Lichtenberg – vor Einbruch der Dunkelheit kommt er bei solchen Schichten nicht heim.“',
            }
          : {
              en: 'Through the stairwell transom on Friedrich’s landing, you hear low children’s laughter, clinking soup spoons, and Johanna humming softly while clearing supper. Not wanting to intrude on a family’s evening together, you leave quietly without knocking.',
              de: 'Durch das Oberlicht in Friedrichs Flur hörst du gedämpftes Kinderlachen, das Klappern von Suppenlöffeln und Johanna, die leise vor sich hin summt. Um den stillen Familienabend nicht zu stören, gehst du leise wieder hinab, ohne anzuklopfen.',
            },
      ];
    },
    choices: [
      {
        id: 'friedrich_unavail_back',
        text: {
          en: 'Respect his time and walk slowly back to Dunckerstraße',
          de: 'Seine Zeit achten und langsam in die Dunckerstraße zurückgehen',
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
  // 3. ORDINARY WALKS & HOME VISITS (HIDDEN FRIENDSHIP BUILDING)
  // =========================================================================
  activity_friedrich_ordinary: {
    id: 'activity_friedrich_ordinary',
    locationId: 'tunnel_walk',
    paragraphs: (state) => {
      const talkedWest = Boolean(state.storyFlags?.friedrich_remembered_michael);
      return [
        {
          en: 'You catch Friedrich outside his building just as he finishes wiping grease from his cuffs with a rag. With half an hour before supper, the two of you walk slowly along the quiet chestnut-lined sidewalks away from the noisy main avenue.',
          de: 'Du triffst Friedrich vor dem Haus, gerade als er sich mit einem Lappen Werkfett von den Ärmeln wischt. Da noch eine halbe Stunde bis zum Abendbrot bleibt, geht ihr langsam durch die ruhigen Nebenstraßen unter den Kastanien entlang.',
        },
        talkedWest
          ? {
              en: '“Funny thing,” Friedrich says as you step past a bakery shutter. “You’re the only person outside my own kitchen I’ve told about Michael in Wedding. Half the street talks too loudly these days—it wears a man out.”',
              de: '„Seltsam eigentlich“, meint Friedrich vor einer geschlossenen Bäckerei. „Außer meiner Frau bist du der Einzige, dem ich von Michael im Wedding erzählt habe. Die halbe Straße redet dieser Tage viel zu laut.“',
            }
          : {
              en: 'Nothing about the walk touches rumors or borders; instead he points out a cracked courtyard lintel he patched last autumn and asks how your work at Treptow Depot has been holding up.',
              de: 'Kein Wort fällt über Gerüchte oder die Grenze; stattdessen deutet er auf einen Sturz im Hof, den er im Herbst ausgebessert hat, und fragt, wie es im Werk Treptow läuft.',
            },
      ];
    },
    choices: [
      {
        id: 'friedrich_walk_ordinary_anna',
        text: {
          en: 'Talk honestly about Anna, Köpenick summers, and keeping ordinary routines alive',
          de: 'Offen von Anna, den Sommern in Köpenick und dem Wert ruhiger Tage erzählen',
        },
        nextNodeId: 'activity_friedrich_ordinary_reply',
        effects: {
          setFlags: {
            friedrich_last_topic: 'anna',
            friedrich_remembered_family: true,
          },
          incrementFlagCounters: ['friedrich_interactions', 'friedrich_ordinary_hangs'],
          updateCharacterState: {
            characterId: 'friedrich',
            trustDelta: 11,
          },
          addJournalEntries: ['tunnel_friendship_deepened'],
        },
      },
      {
        id: 'friedrich_walk_ask_brother',
        text: {
          en: 'Ask gently how his family—and his brother on the western side—are bearing the separation',
          de: 'Behutsam fragen, wie seine Familie – und sein Bruder im Westen – die Trennung verkraften',
        },
        nextNodeId: 'activity_friedrich_ordinary_reply',
        effects: {
          setFlags: {
            friedrich_last_topic: 'brother',
            friedrich_remembered_michael: true,
          },
          incrementFlagCounters: ['friedrich_interactions', 'friedrich_ordinary_hangs'],
          updateCharacterState: {
            characterId: 'friedrich',
            trustDelta: 12,
          },
          appendCharacterNote: {
            characterId: 'friedrich',
            note: {
              en: 'Shared quietly that his younger brother Michael lives in Wedding, West Berlin, and used to visit the children every second Sunday.',
              de: 'Erzählte still, dass sein jüngerer Bruder Michael im Wedding lebt und früher jeden zweiten Sonntag die Kinder besuchte.',
            },
          },
        },
      },
      {
        id: 'friedrich_walk_press_escape',
        text: {
          en: 'Push him directly—ask if he has heard of any real escape routes or people helping cross',
          de: 'Ihn direkt bedrängen – ob er echte Fluchtwege oder Helfer kennt',
        },
        nextNodeId: 'activity_friedrich_ordinary_reply',
        effects: {
          setFlags: {
            friedrich_last_topic: 'pushed',
            friedrich_guarded: true,
          },
          incrementFlagCounters: ['friedrich_interactions'],
          updateCharacterState: {
            characterId: 'friedrich',
            trustDelta: -10,
          },
        },
      },
    ],
  },

  activity_friedrich_ordinary_reply: {
    id: 'activity_friedrich_ordinary_reply',
    locationId: 'tunnel_walk',
    paragraphs: (state) => {
      const topic = state.storyFlags?.friedrich_last_topic;
      if (topic === 'pushed') {
        return [
          {
            en: 'Friedrich’s stride slows immediately, his jaw setting hard. “Don’t start talking like every nervous clerk down at the tram stop, {{playerName}},” he replies coolly. “I have a six-year-old son and a four-year-old daughter sleeping inside that building. Whoever asks careless questions in the open air won’t walk beside me for long.”',
            de: 'Friedrich wird sofort langsamer, sein Kiefer spannt sich an. „Fang nicht an wie die nervösen Schwätzer an der Haltestelle, {{playerName}}“, entgegnet er kühl. „In diesem Haus schlafen ein sechsjähriger Junge und eine vierjährige Tochter. Wer draußen leichtfertige Fragen stellt, hat bei mir keinen Platz.“',
          },
        ];
      }
      if (topic === 'brother') {
        return [
          {
            en: '“Michael isn’t the sort to sit with his hands folded in his lap,” Friedrich murmurs, glancing down at the cobbles. “When we grew up after ’45 he couldn’t even leave a stuck cellar latch alone until he figured out which pin held it. Knowing he’s four streets west and neither of us can step across… that keeps me awake at three in the morning more than I tell Johanna.”',
            de: '„Michael war noch nie einer, der die Hände in den Schoß legt“, murmelt Friedrich mit Blick aufs Pflaster. „Schon nach 45 hat er keine klemmende Kellertür in Ruhe gelassen, bis er wusste, welcher Bolzen klemmt. Zu wissen, dass er vier Straßen weiter westlich lebt und keiner rüberkommt… das hält mich nachts wach.“',
          },
        ];
      }
      return [
        {
          en: 'Friedrich listens closely without interrupting. “Anna sounds like she has both feet planted on the ground,” he says softly. “Johanna says the exact same thing when nights drag on—don’t let bitterness rot the ordinary hours you still have. Come up for barley coffee next time I’m off early.”',
          de: 'Friedrich hört aufmerksam zu, ohne dich zu unterbrechen. „Anna klingt nach jemandem, der mit beiden Beinen fest im Leben steht“, sagt er warm. „Johanna sagt dasselbe an schweren Abenden: Lass dir nicht jede ruhige Stunde von der Bitterkeit auffressen. Komm beim nächsten Mal ruhig auf einen Malzkaffee mit rauf.“',
        },
      ];
    },
    choices: [
      {
        id: 'friedrich_walk_done',
        text: {
          en: 'Shake his hand warmly and return home',
          de: 'Ihm herzlich die Hand geben und heimkehren',
        },
        nextNodeId: 'daily_hub',
        effects: {
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_friedrich_home_visit: {
    id: 'activity_friedrich_home_visit',
    locationId: 'friedrich_flat',
    time: '19:15',
    timePeriod: 'evening',
    onEnterEffects: {
      markEventTriggered: 'ev_friedrich_home_visit',
    },
    paragraphs: [
      {
        en: 'Friedrich waves you up into his warm second-floor flat, where potato soup steams gently on a coal stove and two tiny pairs of scuffed leather shoes stand lined up neatly beside the coat rack. His wife Johanna smiles from the sink—quiet, watchful, yet unmistakably welcoming toward someone Friedrich chose to bring home.',
        de: 'Friedrich bittet dich hinauf in die warme Wohnung im zweiten Stock. Auf dem Kohleherd dampft Kartoffelsuppe, und am Garderobenständer stehen zwei kleine Paar abgetragene Kinderschuhe ordentlich nebeneinander. Seine Frau Johanna lächelt vom Spülbecken herüber – still, wachsam, aber herzlich gegen jemanden, den Friedrich selbst mitgebracht hat.',
      },
      {
        en: 'Young Lukas shows you a carved wooden locomotive on the rug before Johanna calls him to bed, leaving you and Friedrich sitting by the kitchen lamp over thick mugs of chicory coffee. Nothing about tunnels or borders enters the room—just two ordinary friends sharing quiet shelter.',
        de: 'Der kleine Lukas zeigt dir noch stolz eine hölzerne Lokomotive auf dem Teppich, bevor Johanna ihn ins Bett ruft. Danach sitzt ihr bei gedimmter Küchenlampe vor dicken Tassen Malzkaffee. Kein Wort von Flucht – nur zwei Freunde im ruhigen Licht einer Familie.',
      },
    ],
    choices: [
      {
        id: 'friedrich_home_praise_family',
        text: {
          en: 'Compliment Johanna’s kitchen warmth and recall Lukas’s wooden train with genuine affection',
          de: 'Die Wärme im Haus loben und ehrlich über Lukas’ Holzlokomotive sprechen',
        },
        nextNodeId: 'activity_friedrich_home_reply',
        effects: {
          setFlags: {
            friedrich_remembered_family: true,
            friedrich_met_home: true,
          },
          incrementFlagCounters: ['friedrich_interactions', 'friedrich_ordinary_hangs'],
          updateCharacterState: {
            characterId: 'friedrich',
            trustDelta: 12,
          },
          addJournalEntries: ['tunnel_friendship_deepened'],
        },
      },
      {
        id: 'friedrich_home_quiet_support',
        text: {
          en: 'Talk quietly with Friedrich about holding steady for the people we love across divided streets',
          de: 'Leise darüber sprechen, wie man für die Menschen durchhält, die man liebt',
        },
        nextNodeId: 'activity_friedrich_home_reply',
        effects: {
          setFlags: {
            friedrich_remembered_michael: true,
            friedrich_met_home: true,
          },
          incrementFlagCounters: ['friedrich_interactions', 'friedrich_ordinary_hangs'],
          updateCharacterState: {
            characterId: 'friedrich',
            trustDelta: 12,
          },
          addJournalEntries: ['tunnel_friendship_deepened'],
        },
      },
    ],
  },

  activity_friedrich_home_reply: {
    id: 'activity_friedrich_home_reply',
    locationId: 'friedrich_flat',
    paragraphs: [
      {
        en: 'Friedrich exhales slowly, shoulders dropping an inch in the lamplight. “Johanna isn’t quick to let anyone inside the door these days,” he says softly. “That she poured you from the good pot says more than I ever could. Walk safely down the stairs, {{playerName}}—we’ll talk again soon.”',
        de: 'Friedrich atmet ruhig aus, seine Schultern sinken im Lampenschein ein wenig herab. „Johanna lässt dieser Tage kaum jemanden über die Schwelle“, sagt er leise. „Dass sie dir aus der guten Kanne eingeschenkt hat, sagt mehr als viele Worte. Komm gut nach Hause, {{playerName}}.“',
      },
    ],
    choices: [
      {
        id: 'friedrich_home_leave',
        text: {
          en: 'Thank Johanna and Friedrich and walk back to Dunckerstraße',
          de: 'Johanna und Friedrich danken und heimgehen',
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
  // 4. TWO-STAGE TUNNEL REVEAL (REVEAL 1 -> LATER REVEAL 2 + INVITATION)
  // =========================================================================
  activity_friedrich_reveal1: {
    id: 'activity_friedrich_reveal1',
    locationId: 'tunnel_walk',
    time: '19:20',
    timePeriod: 'evening',
    onEnterEffects: {
      markEventTriggered: 'ev_friedrich_reveal1_west',
    },
    paragraphs: [
      {
        en: 'Tonight Friedrich meets you halfway down the quiet side street near the old cemetery wall rather than outside his entryway. His coat collar is turned up, and before speaking he pauses until a distant tram passes completely out of earshot.',
        de: 'Heute trifft Friedrich dich auf halbem Weg in einer stillen Seitenstraße an der alten Friedhofsmauer statt vor seiner Haustür. Sein Mantelkragen ist hochgeschlagen, und er wartet, bis das ferne Rattern einer Straßenbahn verklungen ist.',
      },
      {
        en: '“Listen carefully to me, {{playerName}}, and keep walking at an ordinary pace,” he murmurs, eyes fixed ahead. “Over the last weeks you’ve never chased gossip, never asked a reckless question near my children, and kept faith with Anna quietly. Yesterday word finally reached me from West Berlin—confirmed, not pub talk. A small group on the other side is actually preparing an underground passage across.”',
        de: '„Hör mir gut zu, {{playerName}}, und geh ganz ruhig weiter“, murmelt er mit Blick geradeaus. „In all den Wochen hast du kein Gerücht gejagt, nie vor meinen Kindern unvorsichtig gefragt und still zu Anna gehalten. Gestern erreichte mich endlich eine sichere Nachricht aus West-Berlin – kein Gerede: Eine kleine Gruppe drüben bereitet tatsächlich einen Weg unter der Erde vor.“',
      },
      {
        en: 'He stops short of naming anyone, and offers no promise or seat. “I shouldn’t say more yet—I don’t even know for certain who all is waiting on this side. I only wanted you, as a friend, to know that not every door in Berlin is brick.”',
        de: 'Einen Namen nennt er nicht, und er macht noch kein Versprechen. „Mehr darf ich jetzt noch nicht sagen – es ist noch nicht alles entschieden. Ich wollte dir als Freund nur sagen, dass nicht jede Tür in dieser Stadt aus Ziegeln besteht.“',
      },
    ],
    choices: [
      {
        id: 'friedrich_reveal1_listen_calmly',
        text: {
          en: 'Keep walking calmly—promise complete silence and ask nothing beyond what he chooses to share',
          de: 'Ruhig weitergehen – völliges Schweigen versprechen und nichts weiter drängen',
        },
        nextNodeId: 'activity_friedrich_reveal1_after',
        effects: {
          setFlags: { friedrich_reveal1_seen: true },
          recordCurrentDayFlags: ['friedrich_reveal1_day'],
          incrementFlagCounters: ['friedrich_interactions'],
          updateCharacterState: {
            characterId: 'friedrich',
            trustDelta: 12,
            addSharedInfo: ['friedrich_west_tunnel_hint'],
          },
          addRumors: ['rumor_cellar_digging'],
          addJournalEntries: ['tunnel_reveal1_west'],
          updateRoute: {
            routeId: 'the_tunnel',
            discovered: true,
            addCharacter: 'friedrich',
            addConversation: 'friedrich_reveal1',
          },
        },
      },
      {
        id: 'friedrich_reveal1_scoff_walk_away',
        text: {
          en: 'Tell him sharply that underground schemes only get families arrested—keep you out of it',
          de: 'Ihm kühl sagen, dass unterirdische Pläne nur Familien ins Gefängnis bringen – halt mich da raus',
        },
        nextNodeId: 'daily_hub',
        effects: {
          setFlags: {
            friedrich_reveal1_seen: true,
            tunnel_declined: true,
            tunnel_closed_permanently: true,
          },
          markMissedOpportunity: 'route_the_tunnel',
          addJournalEntries: ['tunnel_declined_entry'],
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_friedrich_reveal1_after: {
    id: 'activity_friedrich_reveal1_after',
    locationId: 'tunnel_walk',
    paragraphs: [
      {
        en: 'Friedrich nods once without breaking stride. “Good,” he whispers. “Live normally tomorrow. Keep going to Treptow Depot. When I hear clearly from the western side again, I’ll find you.”',
        de: 'Friedrich nickt einmal, ohne den Schritt zu verändern. „Gut“, flüstert er. „Leb morgen ganz normal weiter, geh ruhig ins Werk Treptow. Sobald ich Näheres von drüben weiß, sehen wir weiter.“',
      },
    ],
    choices: [
      {
        id: 'friedrich_reveal1_home',
        text: {
          en: 'Return home calmly and say nothing to anyone',
          de: 'Ruhig heimgehen und gegen niemand ein Wort verlieren',
        },
        nextNodeId: 'daily_hub',
        effects: {
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_friedrich_reveal2: {
    id: 'activity_friedrich_reveal2',
    locationId: 'friedrich_flat',
    time: '19:45',
    timePeriod: 'evening',
    onEnterEffects: {
      markEventTriggered: 'ev_friedrich_reveal2_michael',
    },
    paragraphs: [
      {
        en: 'Days later, once Johanna has put both children safely down in the bedroom and drawn the heavy wool curtain over the door, Friedrich sets his teacup down and looks straight across the oilcloth table at you.',
        de: 'Tage später, als Johanna beide Kinder im Schlafzimmer zu Bett gebracht und den schweren Wollvorhang vor die Tür gezogen hat, stellt Friedrich seine Tasse ab und blickt dich über den Küchentisch hinweg offen an.',
      },
      {
        en: '“I owe you the whole truth now,” he says quietly, Johanna resting one calm hand over his forearm. “The person coordinating that passage from Wedding isn’t a stranger. It is my brother, Michael Weber. He and a handful of friends over there began looking for a way beneath the northern street specifically so Johanna, Lukas, Emma, and I wouldn’t be trapped here for good.”',
        de: '„Jetzt schulde ich dir die ganze Wahrheit“, sagt er leise, während Johanna ruhig ihre Hand auf seinen Unterarm legt. „Derjenige, der den Weg vom Wedding her organisiert, ist kein Fremder. Es ist mein Bruder, Michael Weber. Er und ein paar Freunde drüben haben begonnen, einen Weg unter der nördlichen Straße zu schaffen, damit Johanna, Lukas, Emma und ich nicht für immer hier eingesperrt bleiben.“',
      },
      {
        en: '“Work on their side is moving forward—it could still take two to four quiet weeks before everything holds, with long silent stretches in between. Michael left room for one or two trusted acquaintances besides our own family. After everything you’ve shown us, {{playerName}}, there is a place beside us if you want to reach Anna. Say yes or no freely right now—and know we won’t hold either answer against you.”',
        de: '„Die Arbeit auf seiner Seite geht voran – es kann noch zwei bis vier stille Wochen dauern, bis alles steht, oft lange ohne Nachricht. Michael hat Platz für wenige Vertraute neben unserer Familie gelassen. Nach allem, was wir an dir kennen, {{playerName}}, gibt es einen Platz an unserer Seite, wenn du zu Anna willst. Sag frei Ja oder Nein – beides achten wir.“',
      },
    ],
    dialogue: [
      {
        id: 'friedrich_reveal2_offer_line',
        speaker: { en: 'Friedrich Weber', de: 'Friedrich Weber' },
        text: {
          en: '“Once you agree, we simply live our ordinary lives and wait—no loose talk, no countdowns on calendars, just trust until Michael sends final word. Will you come with us when the night arrives?”',
          de: '„Wenn du zusagst, leben wir ganz normal weiter und warten – ohne Gerede, ohne Zeichen im Kalender, bis Michael das letzte Wort schickt. Gehst du mit uns, wenn die Nacht kommt?“',
        },
      },
    ],
    choices: [
      {
        id: 'tunnel_accept_invitation',
        text: {
          en: 'Accept Friedrich’s invitation — stand quietly with his family and wait for Michael’s word',
          de: 'Friedrichs Einladung annehmen – still zu seiner Familie halten und auf Michaels Wort warten',
        },
        hint: {
          en: 'Joins the tunnel waiting period (2–4 uncertain weeks while ordinary life continues)',
          de: 'Nimmt den Platz in der Wartegruppe an (2–4 ungewisse Wochen im normalen Alltag)',
        },
        nextNodeId: 'activity_friedrich_reveal2_accepted',
        effects: {
          setFlags: {
            tunnel_invited: true,
            tunnel_accepted: true,
          },
          initTunnelWait: true,
          unlockCharacters: ['michael'],
          upgradeRumor: { id: 'rumor_cellar_digging', reliability: 'confirmed' },
          addRumors: ['rumor_tunnel_crew'],
          addJournalEntries: ['tunnel_reveal2_michael'],
          updateCharacterState: {
            characterId: 'friedrich',
            trustDelta: 15,
            addSharedInfo: ['revealed_michael_weber'],
          },
          updateRoute: {
            routeId: 'the_tunnel',
            discovered: true,
            trustEstablished: true,
            addCharacter: 'michael',
            addConversation: 'friedrich_reveal2_invitation',
            addEvent: 'tunnel_invitation_accepted',
          },
        },
      },
      {
        id: 'tunnel_decline_invitation',
        text: {
          en: 'Decline respectfully — you cannot take the risk underground or ask them to wait on you',
          de: 'Respektvoll ablehnen – du kannst das Wagnis unter der Erde nicht auf dich nehmen',
        },
        hint: {
          en: 'Permanently closes the Tunnel opportunity for this playthrough',
          de: 'Schließt die Tunnel-Möglichkeit für diesen Spieldurchgang dauerhaft',
        },
        nextNodeId: 'activity_friedrich_reveal2_declined',
        effects: {
          setFlags: {
            tunnel_invited: true,
            tunnel_declined: true,
            tunnel_closed_permanently: true,
          },
          markMissedOpportunity: 'route_the_tunnel',
          addJournalEntries: ['tunnel_declined_entry'],
        },
      },
    ],
  },

  activity_friedrich_reveal2_accepted: {
    id: 'activity_friedrich_reveal2_accepted',
    locationId: 'friedrich_flat',
    paragraphs: [
      {
        en: 'Johanna lets out a quiet breath and shakes your hand across the table with surprising strength. Friedrich reaches over and squeezes your shoulder once.',
        de: 'Johanna atmet leise aus und drückt dir über den Tisch mit überraschender Kraft die Hand. Friedrich legt dir einmal fest die Hand auf die Schulter.',
      },
      {
        en: '“Good,” Friedrich says softly. “Keep going to Treptow, write to Anna as carefully as ever, and act as though nothing in the world is out of place. Whenever Michael sends word—whether two updates come in three days or a whole week goes silent—I will pass word cleanly. We go together.”',
        de: '„Gut“, sagt Friedrich still. „Geh weiter nach Treptow, schreib Anna wie bisher und leb so, als wäre nichts Besonderes. Ob zwei Nachrichten in drei Tagen kommen oder eine ganze Woche schweigt – ich gebe dir Bescheid, sobald Michael sich meldet. Wir gehen gemeinsam.“',
      },
    ],
    choices: [
      {
        id: 'friedrich_reveal2_acc_leave',
        text: {
          en: 'Walk home into the cool night with a pounding heart',
          de: 'Mit klopfendem Herzen in die kühle Nacht heimgehen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_friedrich_reveal2_declined: {
    id: 'activity_friedrich_reveal2_declined',
    locationId: 'friedrich_flat',
    paragraphs: [
      {
        en: 'For a long moment nobody speaks over the hum of the kettle. Then Friedrich nods slowly—no anger, no bitterness, only quiet respect.',
        de: 'Einen langen Moment lang spricht niemand außer dem leisen Summen des Wasserkessels. Dann nickt Friedrich langsam – ohne Zorn, ohne Vorwurf, nur mit stillem Verständnis.',
      },
      {
        en: '“Only a fool forces someone underground against their gut, {{playerName}},” he answers gently. “Thank you for telling us plainly right now instead of hesitating at the cellar steps. Keep our secret safe, and we will always remain friends—even after we’re gone.”',
        de: '„Nur ein Narr drängt jemanden gegen sein eigenes Gewissen unter die Erde, {{playerName}}“, entgegnet er sanft. „Danke, dass du ehrlich Nein sagst, statt erst an der Kellertreppe zu zögern. Bewahr unser Geheimnis, und wir bleiben Freunde.“',
      },
    ],
    choices: [
      {
        id: 'friedrich_reveal2_dec_leave',
        text: {
          en: 'Wish Friedrich and Johanna safety and walk home',
          de: 'Friedrich und Johanna alles Gute wünschen und heimgehen',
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
  // 5. IRREGULAR 2–4 WEEK WAITING UPDATES & CHECK-INS (NO COUNTDOWN UI)
  // =========================================================================
  event_tunnel_update_1: {
    id: 'event_tunnel_update_1',
    locationId: 'apartment',
    time: '07:05',
    timePeriod: 'morning',
    onEnterEffects: {
      markEventTriggered: 'ev_tunnel_update_1',
      setFlags: { tunnel_update1_seen: true },
      unlockCharacters: ['klara', 'heinrich'],
      addJournalEntries: ['tunnel_wait_progress'],
    },
    paragraphs: [
      {
        en: 'Before seven in the morning, Friedrich intercepts you casually near the Schönhauser Allee tram shelter carrying his lunch tin as though heading to work. Standing shoulder-to-shoulder beneath the drizzle, he speaks without turning his head.',
        de: 'Kurz vor sieben Uhr fängt Friedrich dich beiläufig an der Straßenbahnhaltestelle Schönhauser Allee mit seiner Frühstücksdose ab, als sei er auf dem Weg zur Schicht. Schulter an Schulter im Nieselregen spricht er, ohne den Kopf zu drehen.',
      },
      {
        en: '“First message from Michael came through yesterday,” he murmurs. “Good footing on their side so far—no trouble around the western yard. Also, two quiet acquaintances who know how to keep their mouths shut are in the circle with us: Klara Hoffmann and an engineer named Heinrich Voss, plus a couple of cautious neighbors. Keep your normal week going.”',
        de: '„Erste Nachricht von Michael kam gestern“, murmelt er. „Guter Fortgang drüben – keine Unruhe um den Hof im Wedding. Außerdem gehören zwei ruhige Bekannte aus der Stadt mit zu unserem Kreis: Klara Hoffmann und ein Ingenieur namens Heinrich Voss, dazu ein paar Nachbarn. Leb deinen Alltag normal weiter.“',
      },
    ],
    choices: [
      {
        id: 'tunnel_u1_ack',
        text: {
          en: 'Nod briefly, thank him under your breath, and go on with your morning',
          de: 'Kurz nicken, leise danken und in deinen Morgen gehen',
        },
        nextNodeId: (s) =>
          s.turningPointReached && s.currentEscapeRoute === 'the_tunnel'
            ? 'camp_c_waiting_bridge'
            : 'daily_hub',
      },
    ],
  },

  event_tunnel_update_2: {
    id: 'event_tunnel_update_2',
    locationId: 'apartment',
    time: '07:10',
    timePeriod: 'morning',
    onEnterEffects: {
      markEventTriggered: 'ev_tunnel_update_2',
      setFlags: {
        tunnel_update2_seen: true,
        tunnel_silence_noticed: true,
      },
    },
    paragraphs: [
      {
        en: 'Surprisingly soon after the first word, a folded slip waits inside your hallway coat pocket after Friedrich dropped by your stairwell briefly at dawn—written in tiny pencil strokes with no names signed. Michael cleared an old foundation seam earlier than expected, and Klara Hoffmann passed word through Friedrich that four adults and two children are quietly accounted for in the group.',
        de: 'Überraschend bald nach der ersten Nachricht steckt am frühen Morgen ein winziger gefalteter Zettel in deiner Manteltasche – Friedrich war kurz im Hausflur. Ohne Namen steht darauf, Michael sei auf westlicher Seite besser vorangekommen als gedacht, und Klara Hoffmann bestätigte, dass die kleine Gruppe feststeht.',
      },
      {
        en: 'At the very bottom lies one sober line: “Expect quiet days after this—no couriers until the next stretch clears.” After two bright bursts of news, silence is about to settle down across the city.',
        de: 'Ganz unten steht ein nüchterner Satz: „Danach erstmal Funkstille – keine Boten, bis der nächste Abschnitt steht.“ Nach zwei raschen Lebenszeichen beginnt nun die ruhige Ungewissheit.',
      },
    ],
    choices: [
      {
        id: 'tunnel_u2_ack',
        text: {
          en: 'Burn the paper slip in the stove ash and steady yourself for silent days',
          de: 'Den Zettel in der Ofenasche verbrennen und dich auf stille Tage einstellen',
        },
        nextNodeId: (s) =>
          s.turningPointReached && s.currentEscapeRoute === 'the_tunnel'
            ? 'camp_c_waiting_bridge'
            : 'daily_hub',
      },
    ],
  },

  event_tunnel_update_3: {
    id: 'event_tunnel_update_3',
    locationId: 'apartment',
    time: '07:10',
    timePeriod: 'morning',
    onEnterEffects: {
      markEventTriggered: 'ev_tunnel_update_3',
      setFlags: { tunnel_update3_seen: true },
      addJournalEntries: ['tunnel_wait_silence_delay'],
    },
    paragraphs: [
      {
        en: 'After an agonizing stretch of days without a single word from Wedding, Friedrich catches your elbow briefly at the corner bakery queue with dark circles beneath his eyes.',
        de: 'Nach einer zermürbenden Reihe stiller Tage ohne jedes Lebenszeichen aus dem Wedding streift Friedrich dich kurz vor dem Bäcker mit tiefen Ringen unter den Augen.',
      },
      {
        en: '“Don’t panic,” he whispers while counting bread coins onto the counter. “Michael finally sent word—autumn rain pushed water into the lower cellar and extra patrols sat on the corner in Wedding for three nights. Everything is paused for a few more days until things dry and settle. Tell nobody, and keep steady at work.”',
        de: '„Keine Panik“, flüstert er, während er Kleingeld für Brötchen zählt. „Endlich kam Nachricht von Michael – Herbstregen drückt Wasser nach, und drei Nächte standen zusätzliche Streifen drüben an der Ecke. Es verzögert sich um ein paar Tage, bis alles ruhiger wird. Bleib fest bei deinem Alltag.“',
      },
    ],
    choices: [
      {
        id: 'tunnel_u3_ack',
        text: {
          en: 'Steadily swallow the disappointment and carry on with your day',
          de: 'Die Unruhe ruhig herunterschlucken und in den Tag gehen',
        },
        nextNodeId: (s) =>
          s.turningPointReached && s.currentEscapeRoute === 'the_tunnel'
            ? 'camp_c_waiting_bridge'
            : 'daily_hub',
      },
    ],
  },

  activity_friedrich_wait_checkin: {
    id: 'activity_friedrich_wait_checkin',
    locationId: 'friedrich_flat',
    onEnterEffects: {
      markEventTriggered: 'ev_friedrich_wait_checkin',
    },
    paragraphs: (state) => {
      const waitStatus = getTunnelWaitStatus(state);
      const metKlaraBefore = state.knownCharacters.some((c) => c.id === 'klara');
      if (waitStatus === 'silent_stretch') {
        return [
          {
            en: 'Inside Friedrich’s small kitchen, the silence between ticks of the wall clock feels heavy. Days have passed with zero word from Michael in Wedding—no parish parcel, no tram-stop nod, nothing.',
            de: 'In Friedrichs kleiner Küche wirkt jedes Ticken der Wanduhr schwer. Tagelang kam kein einziges Wort von Michael aus dem Wedding – kein Zettel, kein Zeichen.',
          },
          {
            en: 'Johanna mends Lukas’s wool sleeve quietly while Friedrich rubs his forehead. “Nothing yet,” he answers before you even ask. “Silence doesn’t mean arrest—it just means the street above them is loud. Still, waiting in the dark like this wears at a man’s ribs.”',
            de: 'Johanna stopft still Lukas’ Ärmel, während Friedrich sich über die Stirn streicht. „Noch nichts“, sagt er, noch bevor du fragst. „Schweigen heißt nicht gleich Unglück – manchmal heißt es nur Vorsicht. Trotzdem zehrt dieses Warten an einem.“',
          },
        ];
      }
      if (waitStatus === 'waiting_final') {
        return [
          {
            en: 'Out on the landing outside Friedrich’s flat, you cross paths briefly with a pale young woman carrying an empty milk can—Klara Hoffmann—stepping calmly past an unnamed older neighbor with a quiet nod before slipping down the stairs.',
            de: 'Auf dem Treppenabsatz begegnet dir kurz eine ruhige junge Frau mit leerer Milchkanne – Klara Hoffmann – und ein stiller älterer Nachbar, die mit kaum merklichem Nicken an dir vorübergehen.',
          },
          metKlaraBefore
            ? {
                en: 'Inside, Friedrich brews malt coffee and speaks low: “Heinrich and Klara both checked in quietly through side streets. After the water delay, Michael says it won’t be long now—when final word comes, we’ll only have a single night.”',
                de: 'Drinnen kocht Friedrich Malzkaffee und spricht leise: „Heinrich und Klara haben sich über Umwege gemeldet. Nach der Verzögerung meint Michael, es dauere nicht mehr lange – doch wenn das Zeichen kommt, bleibt nur diese eine Nacht.“',
              }
            : {
                en: 'Inside, Friedrich shuts the door softly. “Those two are part of the circle with us—Klara, Heinrich, and two neighbors who keep completely to themselves. After the delay, Michael says it won’t be long now—when word comes, we have one night only.”',
                de: 'Drinnen schließt Friedrich leise die Tür. „Das sind Vertraute aus unserem Kreis – Klara, Heinrich und zwei ruhige Nachbarn. Michael meint, es dauere nicht mehr lange – wenn das Zeichen kommt, haben wir nur eine Nacht.“',
              },
        ];
      }
      return [
        {
          en: 'You share a quiet pot of chicory coffee with Friedrich and Johanna while the children draw crayons across newspaper margins. Friedrich reports briefly that Michael’s first messages looked hopeful—though nobody pretends the waiting won’t twist your stomach before it’s finished.',
          de: 'Du trinkst in Ruhe eine Tasse Malzkaffee mit Friedrich und Johanna, während die Kinder auf alten Zeitungsrändern malen. Friedrich berichtet leise, Michaels erste Nachrichten klängen zuversichtlich – doch niemand macht sich vor, wie lang die Ungewissheit noch dauert.',
        },
      ];
    },
    choices: [
      {
        id: 'friedrich_wait_share_coffee',
        text: {
          en: 'Stay for twenty quiet minutes—help Friedrich mend a loose stool leg and ask after the children',
          de: 'Zwanzig ruhige Minuten bleiben – einen lockeren Stuhl festleimen und nach den Kindern fragen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          setFlags: { friedrich_remembered_family: true },
          incrementFlagCounters: ['friedrich_ordinary_hangs'],
          updateCharacterState: {
            characterId: 'friedrich',
            trustDelta: 6,
          },
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
      {
        id: 'friedrich_wait_steady_words',
        text: {
          en: 'Reassure Friedrich and Johanna quietly that you’ll be ready whenever Michael gives the sign',
          de: 'Friedrich und Johanna still versichern, dass du bereit stehst, sobald Michael das Zeichen gibt',
        },
        nextNodeId: 'daily_hub',
        effects: {
          updateCharacterState: {
            characterId: 'friedrich',
            trustDelta: 6,
          },
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  // =========================================================================
  // 6. FINAL NIGHT CONFIRMATION — ONE NIGHT ONLY
  // =========================================================================
  event_tunnel_ready_window: {
    id: 'event_tunnel_ready_window',
    locationId: 'apartment',
    time: '07:15',
    timePeriod: 'morning',
    onEnterEffects: {
      markEventTriggered: 'ev_tunnel_ready_window',
      addJournalEntries: ['tunnel_ready_final_night'],
      setFlags: { tunnel_final_ready: true },
    },
    paragraphs: [
      {
        en: 'Before you have even finished lacing your boots in Dunckerstraße, a hurried double tap sounds on your kitchen door—Friedrich Weber stands on the landing in his work cap, pale and breathing fast from climbing three flights without pausing.',
        de: 'Noch bevor du in der Dunckerstraße die Stiefel fertig geschnürt hast, klopft es zweimal hastig an deiner Tür – Friedrich Weber steht in Arbeitsmütze auf dem Flur, blass und außer Atem vom schnellen Hinaufsteigen.',
      },
      {
        en: '“Michael’s word came before dawn,” he whispers inside your kitchen, hand gripping the doorframe. “Everything on the western cellar side is braced and clear—but patrols rotate to a new post schedule along the street tomorrow morning. It opens for tonight only, {{playerName}}. After two in the morning the cellar closes for good.”',
        de: '„Michaels Nachricht kam noch vor Morgengrauen“, flüstert er in deiner Küche und hält den Türrahmen fest. „Auf der westlichen Kellerseite ist alles abgestützt und frei – doch morgen früh stellen sie drüben die Streifen um. Es gilt nur für heute Nacht, {{playerName}}. Nach zwei Uhr morgens wird alles wieder verschlossen.“',
      },
      {
        en: '“Johanna is packing warm coats for Lukas and Emma right now, and Klara, Heinrich, and the others will meet us by dusk. Are you stepping out with us tonight—or staying behind?”',
        de: '„Johanna packt gerade warme Mäntel für Lukas und Emma ein, und Klara, Heinrich und die anderen treffen uns bei Einbruch der Dunkelheit. Gehst du heute Nacht mit uns – oder bleibst du hier?“',
      },
    ],
    choices: [
      {
        id: 'tunnel_go_tonight',
        text: {
          en: 'Commit to tonight — tell Friedrich you will meet the group at dusk and leave East Berlin together',
          de: 'Für heute Nacht zusagen – du triffst die Gruppe in der Dämmerung und gehst mit ihnen',
        },
        hint: {
          en: 'Launches the Der Tunnel final-night campaign',
          de: 'Startet die letzte Nacht der Kampagne „Der Tunnel“',
        },
        nextNodeId: 'camp_c_intro',
        effects: {
          setFlags: {
            tunnel_final_ready: true,
            tunnel_ready_resolved: true,
          },
          setEscapeRoute: 'the_tunnel',
          updateRoute: {
            routeId: 'the_tunnel',
            discovered: true,
            trustEstablished: true,
            available: true,
            outcome: 'selected',
          },
        },
      },
      {
        id: 'tunnel_miss_tonight',
        text: {
          en: 'Hold back — admit you cannot cross tonight and let Friedrich’s family go without you',
          de: 'Zurückbleiben – zugeben, dass du heute Nacht nicht mitgehen kannst',
        },
        hint: {
          en: 'Permanently closes the one-night tunnel opportunity',
          de: 'Schließt diese einmalige Tunnel-Gelegenheit für immer',
        },
        nextNodeId: 'event_tunnel_missed_after',
        effects: {
          setFlags: {
            tunnel_ready_resolved: true,
            tunnel_window_missed: true,
            tunnel_closed_permanently: true,
          },
          markMissedOpportunity: 'route_the_tunnel',
          addJournalEntries: ['tunnel_missed_window'],
        },
      },
    ],
  },

  event_tunnel_missed_after: {
    id: 'event_tunnel_missed_after',
    locationId: 'apartment',
    paragraphs: [
      {
        en: 'Friedrich’s eyes hold yours for one silent second—grieved rather than angry—before he squeezes your hand once. “Then stay safe in Dunckerstraße, {{playerName}}, and may you find Anna some other day.” He slips down the stairs without another sound. By midnight tonight, Friedrich, Johanna, Lukas, Emma, and the others will vanish from East Berlin—and that cellar will never open again.',
        de: 'Friedrich blickt dich eine stille Sekunde lang an – eher traurig als zornig –, drückt dir einmal die Hand und flüstert: „Dann pass in der Dunckerstraße gut auf dich auf, {{playerName}}.“ Lautlos geht er die Treppe hinab. Bis Mitternacht werden er, seine Familie und die Gruppe fort sein – und dieser Keller öffnet sich nie wieder.',
      },
    ],
    choices: [
      {
        id: 'tunnel_missed_return_hub',
        text: {
          en: 'Stand by the cold stove and continue your day alone',
          de: 'Allein am kalten Herd stehen bleiben und den Tag fortsetzen',
        },
        nextNodeId: 'daily_hub',
      },
    ],
  },

  // Bridge node used only if October 27 arrives while the 2–4 week wait is still in progress
  camp_c_waiting_bridge: {
    id: 'camp_c_waiting_bridge',
    locationId: 'apartment',
    paragraphs: (state) => {
      const status = getTunnelWaitStatus(state);
      return [
        status === 'waiting_final'
          ? {
              en: 'You stand by your pact with Friedrich Weber through the late October chill. After the temporary water delay in Wedding, every morning feels poised on a knife’s edge—waiting for Friedrich’s hurried double knock on your door.',
              de: 'Du hältst im späten Oktoberfrost an deinem Wort gegenüber Friedrich Weber fest. Nach der Verzögerung im Wedding zählt jeder Morgen auf Michaels letztes Zeichen.',
            }
          : {
              en: 'Even as tanks face each other along Friedrichstraße, you keep your nerve and continue waiting quietly with Friedrich Weber’s family. Ordinary shifts pass beneath grey skies while you listen for the next message from Michael in Wedding.',
              de: 'Selbst während an der Friedrichstraße Panzer stehen, bewahrst du Ruhe und wartest weiter still mit Friedrich Webers Familie auf die nächste Nachricht von Michael aus dem Wedding.',
            },
      ];
    },
    choices: [
      {
        id: 'camp_c_wait_step',
        text: {
          en: 'Keep living your steady routine day by day until Michael’s signal arrives',
          de: 'Deinen ruhigen Alltag Tag für Tag fortsetzen, bis Michaels Zeichen eintrifft',
        },
        nextNodeId: (s) => {
          const status = getTunnelWaitStatus(s);
          if (status === 'ready_final_night') return 'event_tunnel_ready_window';
          if (status === 'update1_due') return 'event_tunnel_update_1';
          if (status === 'update2_due') return 'event_tunnel_update_2';
          if (status === 'delay_due') return 'event_tunnel_update_3';
          return 'camp_c_waiting_bridge';
        },
        effects: {
          behaviorTags: ['compliantDays'],
          advanceDays: 5,
        },
      },
    ],
  },
};

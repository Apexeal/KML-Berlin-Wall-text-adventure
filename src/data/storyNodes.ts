import { CAMPAIGN_NODES } from './campaigns';
import { STORY_EVENTS } from './storyEvents';
import { selectStoryEvent } from '../engine/eventSystem';
import { formatShortDate, isWeekday } from '../engine/storyEngine';
import { StoryNode } from '../types/game';

export const STORY_NODES: Record<string, StoryNode> = {
  // =========================================================================
  // OPENING SCENE — AUGUST 27, 1961 — 6:30 AM — PRENZLAUER BERG APARTMENT
  // =========================================================================
  opening_wake: {
    id: 'opening_wake',
    locationId: 'apartment',
    time: '06:30',
    timePeriod: 'morning',
    paragraphs: [
      {
        en: 'Grey light filters through the lace curtains and settles across the scuffed floorboards. Somewhere below on Dunckerstraße, a horse-drawn coal cart rattles past, followed by the metallic clang of the Schönhauser Allee tram—a sound that used to carry you all the way to Gesundbrunnen without changing seats.',
        de: 'Graues Morgenlicht fällt durch die Spitzengardinen auf die abgetretenen Dielen. Unten auf der Dunckerstraße rumpelt ein Kohlenwagen vorbei, gefolgt vom metallischen Läuten der Straßenbahn auf der Schönhauser Allee – ein Klang, der einen früher ohne Umsteigen bis nach Gesundbrunnen brachte.',
      },
      {
        en: 'Two weeks have passed since that Sunday morning in August when the S-Bahn stopped short and coils of wire went up across the street crossings. In the stillness of the third-floor room, the ticking of the alarm clock on the chair beside your bed sounds too loud. The porcelain washbasin by the door is dry; the coffee tin on the shelf is nearly empty.',
        de: 'Zwei Wochen sind vergangen seit jenem Augustsonntag, an dem die S-Bahn plötzlich endete und Stacheldrahtrollen über die Kreuzungen gezogen wurden. In der Stille des Zimmers im dritten Stock tickt der Wecker auf dem Stuhl neben dem Bett viel zu laut. Die Waschschüssel an der Tür ist trocken, die Kaffeedose auf dem Regal fast leer.',
      },
      {
        en: 'On the narrow kitchen table lies a pale blue envelope, already opened once and refolded along its creases.',
        de: 'Auf dem schmalen Küchentisch liegt ein blassblauer Briefumschlag, schon einmal geöffnet und sorgfältig wieder in seine Falten gelegt.',
      },
    ],
    choices: [
      {
        id: 'get_out_of_bed',
        text: {
          en: 'Swing your legs out of bed and stand up',
          de: 'Aus dem Bett steigen und aufstehen',
        },
        nextNodeId: 'opening_apartment',
        effects: {
          setTime: '06:35',
          setFlags: { got_out_of_bed: true },
        },
      },
    ],
  },

  opening_apartment: {
    id: 'opening_apartment',
    locationId: 'apartment',
    paragraphs: (state) => {
      const lines = [
        {
          en: 'The floorboards are cold beneath your bare feet. Outside the rear window, wet chestnut leaves hang motionless over the brick courtyard. Down on the ground floor, a radio murmurs faintly behind closed shutters before cutting off.',
          de: 'Die Dielen sind kalt unter den nackten Füßen. Vor dem Hoffenster hängen feuchte Kastanienblätter reglos über dem Ziegelhof. Unten im Erdgeschoss murmelt kurz ein Radio hinter geschlossenen Läden und verstummt dann.',
        },
      ];

      if (state.storyFlags.prepared_for_day) {
        lines.push({
          en: 'You are dressed in your work shirt and wool trousers, your blue Personalausweis tucked into your breast pocket. The depot’s Sunday maintenance roster starts at eight. If you leave within twenty minutes, you can still catch the tram at the corner.',
          de: 'Du trägst Arbeitshemd und Stoffhose, der blaue Personalausweis steckt in der Brusttasche. Die Sonntagsschicht in der Instandhaltung beginnt um acht. Wenn du in zwanzig Minuten aufbrichst, erreichst du noch die Straßenbahn an der Ecke.',
        });
      } else {
        lines.push({
          en: 'Your work trousers hang over the back of a chair beside your canvas satchel. Yesterday Foreman Krause posted the emergency Sunday maintenance roster for the Treptow electrical depot—shift starts at 08:00.',
          de: 'Deine Arbeitshose hängt neben der Segeltuchtasche über dem Stuhl. Gestern hat Werkmeister Krause die außerordentliche Sonntagsliste für das Instandhaltungswerk in Treptow ausgehängt – Schichtbeginn ist um 08:00 Uhr.',
        });
      }

      return lines;
    },
    choices: [
      {
        id: 'look_around_apt',
        text: {
          en: 'Look around the apartment',
          de: 'Sich in der Wohnung umsehen',
        },
        condition: { notFlags: ['looked_around_opening'] },
        nextNodeId: 'opening_look_around',
        effects: {
          setTime: '06:45',
          setFlags: { looked_around_opening: true },
        },
      },
      {
        id: 'read_letters_opening',
        text: {
          en: 'Read the letters on the kitchen table',
          de: 'Die Briefe auf dem Küchentisch lesen',
        },
        condition: { notFlags: ['read_letters_opening'] },
        nextNodeId: 'opening_read_letters',
        effects: {
          setTime: '06:55',
          setFlags: { read_letters_opening: true },
          markLettersRead: ['anna_aug16'],
        },
      },
      {
        id: 'prepare_day_opening',
        text: {
          en: 'Wash up, dress, and prepare for the day',
          de: 'Sich waschen, anziehen und für den Tag fertigmachen',
        },
        condition: { notFlags: ['prepared_for_day'] },
        nextNodeId: 'opening_prepare',
        effects: {
          setTime: '07:10',
          setFlags: { prepared_for_day: true },
        },
      },
      {
        id: 'go_to_work_day1',
        text: {
          en: 'Leave the apartment and go to work in Treptow',
          de: 'Die Wohnung verlassen und zur Arbeit nach Treptow fahren',
        },
        hint: {
          en: 'Consumes Morning & Afternoon · +18.00 DM-Ost wage',
          de: 'Verbraucht Morgen & Nachmittag · +18,00 DM-Ost Lohn',
        },
        nextNodeId: 'work_day1',
        effects: {
          setTime: '07:45',
          setLocation: 'workshop',
          setFlags: { worked_day1: true },
          recordActivity: 'morning_main',
        },
      },
      {
        id: 'stay_home_day1',
        text: {
          en: 'Stay home and skip today’s shift',
          de: 'Zu Hause bleiben und die heutige Schicht ausfallen lassen',
        },
        hint: {
          en: 'Consumes Morning · Remain in the apartment',
          de: 'Verbraucht den Morgen · In der Wohnung bleiben',
        },
        nextNodeId: 'stay_home_day1',
        effects: {
          setTime: '09:15',
          setFlags: { stayed_home_day1: true },
          behaviorTags: ['workAbsences'],
          recordActivity: 'morning_main',
        },
      },
    ],
  },

  opening_look_around: {
    id: 'opening_look_around',
    locationId: 'apartment',
    onEnterEffects: {
      unlockMemories: ['mem_hairpins_mirror'],
      discoverAnnaFact: {
        en: 'Leaves small personal traces around your apartment—tortoise-shell hairpins by the mirror and folded tram tickets tucked inside books.',
        de: 'Hinterlässt kleine Spuren in deiner Wohnung – Schildpatt-Haarnadeln am Spiegel und gefaltete Fahrscheine in Büchern.',
      },
    },
    paragraphs: [
      {
        en: 'The single room and narrow kitchenette take three paces to cross. Above the dresser, a small Stern-Radio sits silent next to two ration stamps for butter and sugar. Everything here is functional, slightly damp around the window sash, and unmistakably yours—except for the small traces Anna left behind.',
        de: 'Das einzelne Zimmer und die schmale Kochnische durchmisst man mit drei Schritten. Auf der Kommode steht schweigend ein kleines Stern-Radio neben zwei Markenheften für Butter und Zucker. Alles hier ist zweckmäßig, am Fensterrahmen leicht klamm und unverkennbar deins – bis auf die kleinen Spuren, die Anna zurückgelassen hat.',
      },
      {
        en: 'Two tortoise-shell hairpins still rest inside a chipped saucer by the mirror. On the bookshelf, a paperback volume of Brecht lies beside a black-and-white photograph taken at Müggelsee last June—Anna squinting against the sun, holding her straw hat against the wind.',
        de: 'Zwei Schildpatt-Haarnadeln liegen noch in einer angeschlagenen Untertasse am Spiegel. Im Bücherregal liegt ein Taschenbuch neben einem Schwarz-Weiß-Foto vom letzten Juni am Müggelsee – Anna blinzelt gegen die Sonne und hält ihren Strohhut im Wind fest.',
      },
      {
        en: 'She had only packed a weekend bag for Charlottenburg. On Tuesday morning she was supposed to catch the 8:14 S-Bahn back across town.',
        de: 'Sie hatte nur eine kleine Reisetasche für Charlottenburg gepackt. Am Dienstagmorgen wollte sie eigentlich die S-Bahn um 8:14 Uhr zurück nehmen.',
      },
    ],
    choices: [
      {
        id: 'back_to_apt_from_look',
        text: {
          en: 'Step back to the table',
          de: 'Zurück zum Tisch treten',
        },
        nextNodeId: 'opening_apartment',
      },
    ],
  },

  opening_read_letters: {
    id: 'opening_read_letters',
    locationId: 'apartment',
    onEnterEffects: {
      unlockMemories: ['mem_plum_cake_aug08'],
      discoverAnnaFact: {
        en: 'Staying in Ursula’s back room in Charlottenburg after going west on August 10 to help paint a kitchen.',
        de: 'Wohnt in Ursulas Hinterzimmer in Charlottenburg, nachdem sie am 10. August zum Küchenstreichen nach Westen fuhr.',
      },
      addPromise: {
        id: 'promise_stay_steady',
        description: {
          en: 'Keep going to the depot, stay low, and keep clear of the barbed wire at Bernauer Straße.',
          de: 'Weiter ins Werk gehen, unauffällig bleiben und den Stacheldraht an der Bernauer Straße meiden.',
        },
      },
    },
    paragraphs: [
      {
        en: 'You unfold the pale blue sheet first. Anna’s handwriting is quick and slanted, written on the kitchen table of her friend Ursula’s flat in West Berlin, then carried out to Potsdam by a neighbor before the outer ring closed.',
        de: 'Du faltest zuerst das blassblaue Blatt auseinander. Annas Handschrift ist rasch und leicht geneigt, geschrieben in der Küche ihrer Freundin Ursula in West-Berlin und von einer Nachbarin noch nach Potsdam gebracht, bevor der äußere Ring geschlossen wurde.',
      },
      {
        en: 'Beneath it sits an older postcard from August 8—a casual note promising to bring plum cake back on Tuesday. You have read both sheets a dozen times, as though one more reading might alter the last line. (Both letters remain saved in your Dossier.)',
        de: 'Darunter liegt eine ältere Postkarte vom 8. August – ein beiläufiger Gruß mit dem Versprechen, am Dienstag Pflaumenkuchen mitzubringen. Du hast beide Blätter schon ein dutzendmal gelesen, als könne ein weiteres Lesen die letzte Zeile verändern. (Beide Briefe bleiben in deiner Akte gespeichert.)',
      },
    ],
    dialogue: [
      {
        id: 'opening_anna_letter_excerpt',
        speaker: { en: 'Anna Müller (Letter, Aug 16)', de: 'Anna Müller (Brief, 16. Aug.)' },
        text: {
          en: '“Promise me you will keep going to the depot and keep your head down. Do not go near the wire at Bernauer Straße. Every evening at eight I look east from the balcony and wait for the day we walk along the Spree again.”',
          de: '„Versprich mir, dass du weiter ins Werk gehst und unauffällig bleibst. Geh nicht in die Nähe des Stacheldrahts an der Bernauer Straße. Jeden Abend um acht schaue ich vom Balkon nach Osten.“',
        },
      },
    ],
    choices: [
      {
        id: 'back_to_apt_from_letters',
        text: {
          en: 'Fold the letter back along its creases',
          de: 'Den Brief wieder zusammenfalten',
        },
        nextNodeId: 'opening_apartment',
      },
    ],
  },

  opening_prepare: {
    id: 'opening_prepare',
    locationId: 'apartment',
    paragraphs: [
      {
        en: 'Cold water from the tap wakes your hands and face. You shave quickly with a dull blade, button your collared work shirt, and check your wallet on the shelf: forty-two Marks and fifty Pfennigs in crisp banknotes and dull aluminum coins.',
        de: 'Kaltes Wasser aus dem Hahn macht Hände und Gesicht wach. Du rasierst dich rasch mit einer stumpfen Klinge, knöpfst das Arbeitshemd zu und zählst das Geld auf dem Regal: zweiundvierzig Mark und fünfzig Pfennig in Scheinen und leichten Aluminiummünzen.',
      },
      {
        en: 'You slip your blue Personalausweis and brass apartment key into your pockets, chew two slices of dry rye bread standing by the sink, and listen to the stairwell outside.',
        de: 'Du steckst den blauen Personalausweis und den Messingschlüssel ein, kaust am Ausguss zwei Scheiben trockenes Roggenbrot und lauschst ins Treppenhaus.',
      },
    ],
    choices: [
      {
        id: 'back_to_apt_from_prepare',
        text: {
          en: 'Pick up your satchel and decide your morning',
          de: 'Die Tasche nehmen und über den Morgen entscheiden',
        },
        nextNodeId: 'opening_apartment',
      },
    ],
  },

  // =========================================================================
  // DAY 1 MORNING BRANCHES: WORK (CONSUMES MORNING+AFTERNOON) VS. STAY HOME
  // =========================================================================
  work_day1: {
    id: 'work_day1',
    locationId: 'workshop',
    time: '08:05',
    timePeriod: 'morning',
    onEnterEffects: {
      unlockCharacters: ['krause', 'dieter'],
      moneyDelta: 18,
      transactionLabel: {
        en: 'Treptow depot shift wages',
        de: 'Schichtlohn Werk Treptow',
      },
      behaviorTags: ['compliantDays'],
      addJournalEntries: ['decision_work_cover'],
    },
    paragraphs: [
      {
        en: 'The tram down to Treptow smells of wet wool and cheap tobacco. Every third passenger sits staring straight ahead with a folded Neues Deutschland or an empty gaze. At the depot gate, a factory militia member glances briefly at your Personalausweis before waving you through.',
        de: 'Die Straßenbahn nach Treptow riecht nach nassem Wollstoff und billigem Tabak. Jeder dritte Fahrgast starrt mit gefaltetem Neuen Deutschland oder leerem Blick geradeaus. Am Werkstor wirft ein Kampfgruppenmann einen kurzen Blick auf deinen Personalausweis und winkt dich durch.',
      },
      {
        en: 'Inside Hall 3, neon tubes hum above long rows of copper windings and relay boxes. Foreman Krause ticks your name off his clipboard with a stub of red pencil, then assigns you and Dieter König to rebuild two transformer switches through the afternoon.',
        de: 'In Halle 3 summen Leuchtstoffröhren über langen Reihen von Kupferspulen und Schaltkästen. Werkmeister Krause hakt deinen Namen mit einem roten Zimmermannsbleistift ab und teilt dich mit Dieter König bis in den Nachmittag zur Überholung zweier Transformatorschalter ein.',
      },
      {
        en: 'During the midday break beside the boiler room, Dieter leans against the brick wall, rolls a thin cigarette, and keeps his voice beneath the clatter of a passing crane.',
        de: 'In der Mittagspause am Kesselhaus lehnt sich Dieter an die Ziegelwand, dreht sich eine dünne Zigarette und senkt die Stimme unter dem Lärm eines Laufkrans.',
      },
    ],
    dialogue: [
      {
        id: 'day1_krause_roster',
        speaker: { en: 'Meister Krause', de: 'Werkmeister Krause' },
        text: {
          en: '“Good, {{playerName}}. Half the apprentices tried calling in with sore throats this morning. Just keep the bench moving and nobody asks questions.”',
          de: '„Gut, {{playerName}}. Die Hälfte der Lehrlinge hat heute früh wegen Halsschmerzen abgesagt. Haltet die Werkbank sauber, dann fragt auch niemand weiter.“',
        },
      },
      {
        id: 'day1_dieter_ask',
        speaker: { en: 'Dieter König', de: 'Dieter König' },
        text: {
          en: '“You look like you haven’t slept since Tuesday. Is Anna still on the other side?”',
          de: '„Du siehst aus, als hättest du seit Dienstag nicht geschlafen. Sitzt Anna immer noch drüben fest?“',
        },
      },
    ],
    choices: [
      {
        id: 'confide_in_dieter',
        text: {
          en: 'Tell Dieter the truth—she’s stuck in Charlottenburg',
          de: 'Dieter die Wahrheit sagen – sie steckt in Charlottenburg fest',
        },
        nextNodeId: 'work_day1_end',
        effects: {
          setFlags: { dieter_confided: true },
          updateCharacterState: {
            characterId: 'dieter',
            trustDelta: 12,
            addSharedInfo: ['anna_stuck_charlottenburg'],
          },
          appendCharacterNote: {
            characterId: 'dieter',
            note: {
              en: 'Knows Anna is trapped in West Berlin. Kept a straight face and told you to drop by Zur Eckkneipe or his room sometime.',
              de: 'Weiß, dass Anna in West-Berlin festsitzt. Blieb ruhig und meinte, du sollst mal in der Eckkneipe oder bei ihm vorbeikommen.',
            },
          },
        },
      },
      {
        id: 'deflect_dieter',
        text: {
          en: 'Keep it vague—“She’s staying with relatives in Potsdam for now”',
          de: 'Ausweichend bleiben – „Sie ist vorerst bei Verwandten in Potsdam“',
        },
        nextNodeId: 'work_day1_end',
        effects: {
          setFlags: { dieter_guarded: true },
          updateCharacterState: {
            characterId: 'dieter',
            trustDelta: -4,
          },
          appendCharacterNote: {
            characterId: 'dieter',
            note: {
              en: 'Did not press when you gave a cautious answer, though his eyes said he did not quite buy it.',
              de: 'Fragte nach deiner vorsichtigen Antwort nicht weiter, aber sein Blick verriet Zweifel.',
            },
          },
        },
      },
    ],
  },

  work_day1_end: {
    id: 'work_day1_end',
    locationId: 'workshop',
    time: '17:30',
    timePeriod: 'afternoon',
    paragraphs: (state) => {
      const response = state.storyFlags.dieter_confided
        ? {
            en: 'Dieter nods once, tapping ash into his palm. “Keep your voice down in Hall 3,” he murmurs. “If you want a beer later without the foremen listening, stop by Zur Eckkneipe on Lychener Straße tonight, or come by my room in Friedrichshain sometime.”',
            de: 'Dieter nickt einmal und klopft die Asche in seine Handfläche. „Rede in Halle 3 nicht so laut“, murmelt er. „Wenn du heute Abend ein Bier trinken willst, ohne dass die Meister zuhören, komm in die Eckkneipe an der Lychener Straße – oder ein andermal zu mir nach Friedrichshain.“',
          }
        : {
            en: 'Dieter shrugs and flicks his match away. “Smart enough,” he says dryly. “Everybody’s got cousins in Potsdam this week. Let’s finish this coil before Krause starts hovering.”',
            de: 'Dieter zuckt die Schultern und schnippt das Streichholz fort. „Schon recht“, sagt er trocken. „Diese Woche hat plötzlich jeder Verwandte in Potsdam. Machen wir die Spule fertig, bevor Krause hier aufkreuzt.“',
          };

      return [
        response,
        {
          en: 'The afternoon wears down to the factory whistle at five-thirty. You wash grease from your wrists in cold basin water, collect your 18.00 DM-Ost pay envelope at the gate, and ride the tram back north as dusk settles over Prenzlauer Berg.',
          de: 'Der Nachmittag endet mit der Werkssirene um halb sechs. Du wäschst das Maschinenfett vom Handgelenk, nimmst am Tor die Lohntüte mit 18,00 DM-Ost entgegen und fährst in der Dämmerung zurück nach Prenzlauer Berg.',
        },
      ];
    },
    choices: [
      {
        id: 'work_day1_to_evening',
        text: {
          en: 'Step off at Schönhauser Allee (Evening)',
          de: 'An der Schönhauser Allee aussteigen (Abend)',
        },
        nextNodeId: 'daily_hub',
        effects: {
          setPeriod: 'evening',
          setTime: '18:15',
          setLocation: 'apartment',
        },
      },
    ],
  },

  stay_home_day1: {
    id: 'stay_home_day1',
    locationId: 'apartment',
    time: '09:20',
    timePeriod: 'morning',
    onEnterEffects: {
      unlockCharacters: ['lindner', 'boettcher'],
      addJournalEntries: ['warden_pattern'],
    },
    paragraphs: [
      {
        en: 'You let the morning tram clang past without you. Alone in the quiet apartment, the silence feels heavier than sleep. At nine-twenty, heavy leather soles climb the wooden stairs, pause on the second-floor landing where Frau Lindner’s door cracks open, and then continue up to yours.',
        de: 'Du lässt die Morgenbahn ohne dich vorbeiläuten. Allein in der stillen Wohnung drückt die Ruhe schwerer als der Schlaf. Um zwanzig nach neun steigen schwere Ledersohlen die Holztreppe herauf, halten kurz im zweiten Stock, wo Frau Lindners Tür einen Spalt aufgeht, und kommen dann bis vor deine Tür.',
      },
      {
        en: 'Three sharp knocks rattle the frosted glass pane. Herr Böttcher, the building warden, stands in the dim hallway holding a damp umbrella and the black clothbound residency ledger.',
        de: 'Drei harte Schläge lassen die Milchglasscheibe klirren. Hausbuchführer Herr Böttcher steht mit tropfendem Schirm und dem schwarzen Hausbuch im dämmrigen Flur.',
      },
    ],
    dialogue: [
      {
        id: 'day1_boettcher_knock',
        speaker: { en: 'Herr Böttcher', de: 'Herr Böttcher' },
        text: {
          en: '“Morning, {{playerName}}. Frau Lindner thought you left at seven, yet your satchel is hanging right behind you. Isn’t Treptow running Sunday maintenance?”',
          de: '„Guten Morgen, {{playerName}}. Frau Lindner meinte, Sie wären um sieben gegangen, aber Ihre Tasche hängt ja noch am Haken. Hat Treptow heute keine Instandhaltung?“',
        },
      },
    ],
    choices: [
      {
        id: 'boettcher_polite_excuse',
        text: {
          en: 'Explain calmly that you woke with a stomach fever and intend to rest today',
          de: 'Ruhig erklären, du hättest Magenkrämpfe und müsstest dich heute ausruhen',
        },
        nextNodeId: 'stay_home_day1_after',
        effects: {
          setFlags: { boettcher_polite_day1: true },
          appendCharacterNote: {
            characterId: 'boettcher',
            note: {
              en: 'Accepted your illness excuse for August 27, though he lingered a moment looking at your kitchen table.',
              de: 'Nahm die Krankmeldung für den 27. August hin, warf aber einen langen Blick auf den Küchentisch.',
            },
          },
        },
      },
      {
        id: 'boettcher_sharp_reply',
        text: {
          en: 'Answer shortly that your shift schedule is between you and the depot',
          de: 'Knapp entgegnen, dein Schichtplan gehe nur dich und das Werk etwas an',
        },
        nextNodeId: 'stay_home_day1_after',
        effects: {
          setFlags: { boettcher_antagonized: true },
          officialAttentionDelta: 5,
          behaviorTags: ['neighborConcerns'],
          appendCharacterNote: {
            characterId: 'boettcher',
            trustDelta: -20,
            note: {
              en: 'Bristled at your sharp tone. Marked a faint pencil line beside your apartment number in his ledger.',
              de: 'Reagierte gereizt auf deinen knappen Ton und machte einen Bleistiftstrich neben deiner Wohnungsnummer.',
            },
          },
        },
      },
    ],
  },

  stay_home_day1_after: {
    id: 'stay_home_day1_after',
    locationId: 'apartment',
    time: '11:15',
    timePeriod: 'morning',
    onEnterEffects: {
      addInventory: ['tram_map'],
    },
    paragraphs: (state) => {
      const openingLine = state.storyFlags.boettcher_antagonized
        ? {
            en: 'Böttcher’s jaw tightens. He taps the ledger shut without another word and descends the stairs. Ten minutes later, Frau Lindner slips a folded newspaper clipping under your door with a whispered “Be careful with that man” through the keyhole.',
            de: 'Böttchers Kiefer spannt sich an. Wortlos klappt er das Buch zu und geht die Treppe hinab. Zehn Minuten später schiebt Frau Lindner einen gefalteten Zeitungszettel unter der Tür durch und flüstert durchs Schlüsselloch: „Nehmen Sie sich vor dem in Acht.“',
          }
        : {
            en: 'Böttcher grunts, counsels you to drink chamomile tea, and heads back downstairs. Once his footsteps reach the ground floor, you exhale slowly and bolt the latch.',
            de: 'Böttcher brummt etwas von Kamillentee und steigt wieder hinab. Sobald seine Schritte das Erdgeschoss erreichen, atmest du langsam aus und legst den Riegel vor.',
          };

      return [
        openingLine,
        {
          en: 'You draw the curtains halfway and turn the Stern-Radio down so low your ear nearly touches the speaker cloth. Between bursts of static, RIAS Berlin reports bricklayers walling up ground-floor windows along Bernauer Straße. Underneath the radio table, inside an old shoebox of receipts, you find your folded 1960 BVG transit map showing streets and rails across both halves of the city.',
          de: 'Du ziehst die Gardinen halb zu und drehst das Stern-Radio so leise, dass dein Ohr fast den Stoff berührt. Zwischen Knacken und Rauschen meldet RIAS Berlin, dass an der Bernauer Straße Erdgeschossfenster zugemauert werden. Unter dem Radiotisch, in einem alten Schuhkarton, findest du deinen gefalteten Nahverkehrsplan von 1960 für beide Stadthälften.',
        },
      ];
    },
    choices: [
      {
        id: 'stay_home_to_afternoon',
        text: {
          en: 'Check your watch as midday passes (Afternoon)',
          de: 'Auf die Uhr sehen, als der Mittag vorüberzieht (Nachmittag)',
        },
        nextNodeId: 'daily_hub',
        effects: {
          advancePeriod: true,
        },
      },
    ],
  },

  // =========================================================================
  // DAILY SCHEDULE HUB (MORNING / AFTERNOON / EVENING / NIGHT)
  // =========================================================================
  daily_hub: {
    id: 'daily_hub',
    isHub: true,
    paragraphs: (state) => {
      const dateShort = formatShortDate(state.currentDate, state.language);
      const lines = [];

      if (state.timePeriod === 'morning') {
        const weekday = isWeekday(state.currentDate);
        lines.push({
          en: weekday
            ? `Morning in Prenzlauer Berg (${dateShort}). Grey daylight touches the opposite brick gable. Neighbors hurry down the wooden stairs toward the tram stop for their morning shifts.`
            : `Weekend morning in Prenzlauer Berg (${dateShort}). The courtyard is quieter than on workdays, though distant hammering from the western edge of the district still carries on the breeze.`,
          de: weekday
            ? `Morgen in Prenzlauer Berg (${dateShort}). Graues Licht streift den gegenüberliegenden Ziegelgiebel. Nachbarn eilen die Holztreppe hinab zur Frühschicht.`
            : `Wochenendmorgen in Prenzlauer Berg (${dateShort}). Im Hof ist es ruhiger als unter der Woche, doch fernes Hämmern aus Richtung Sektorengrenze trägt der Wind herüber.`,
        });
      } else if (state.timePeriod === 'afternoon') {
        lines.push({
          en: 'Afternoon settles over East Berlin. Trams rattle along Schönhauser Allee, short queues form outside bakeries and Konsum groceries, and pairs of Volkspolizei patrolmen walk past major corners.',
          de: 'Nachmittag liegt über Ost-Berlin. Straßenbahnen rattern über die Schönhauser Allee, vor Bäckereien und dem Konsum stehen kurze Schlangen, und Volkspolizisten gehen an den Kreuzungen Streife.',
        });
      } else if (state.timePeriod === 'evening') {
        lines.push({
          en: 'Evening cools the courtyard bricks. Kitchen windows light up across Dunckerstraße, smells of fried onions and boiled potatoes drift from landings, and Zur Eckkneipe on Lychener Straße opens its shutters for workers coming off shift.',
          de: 'Der Abend kühlt die Hofziegel. An der Dunckerstraße erhellen sich die Küchenfenster, Bratkartoffelduft zieht durchs Treppenhaus, und die Eckkneipe an der Lychener Straße öffnet ihre Läden.',
        });
      } else {
        lines.push({
          en: 'Night covers the tenement blocks. Streetlamps cast narrow yellow pools across damp cobblestones, and the neighborhood grows quiet behind bolted doors.',
          de: 'Nacht liegt über den Mietskasernen. Straßenlaternen werfen schmale gelbe Kreise auf das feuchte Pflaster, und das Viertel wird still hinter verriegelten Türen.',
        });
      }

      if (state.storyFlags.unread_mail_arrived) {
        lines.push({
          en: 'A newly delivered letter from Anna waits inside your Dossier.',
          de: 'Ein neu eingetroffener Brief von Anna liegt in deiner Akte bereit.',
        });
      }

      return lines;
    },
    choices: [
      // --- MORNING ACTIVITIES ---
      {
        id: 'morning_go_to_work',
        text: {
          en: 'Go to work at the Treptow electrical depot',
          de: 'Zur Arbeit ins Treptower Elektro-Werk fahren',
        },
        hint: {
          en: 'Consumes Morning & Afternoon · +18.00 DM-Ost wage',
          de: 'Verbraucht Morgen & Nachmittag · +18,00 DM-Ost Lohn',
        },
        condition: {
          timePeriods: ['morning'],
          notActivityToday: 'morning_main',
        },
        nextNodeId: (s) =>
          selectStoryEvent('work', s, STORY_EVENTS, 'work_routine').targetNodeId,
        effects: {
          setLocation: 'workshop',
          setTime: '08:00',
          moneyDelta: 18,
          transactionLabel: {
            en: 'Treptow depot shift wages',
            de: 'Schichtlohn Werk Treptow',
          },
          behaviorTags: ['compliantDays'],
          unlockCharacters: ['krause', 'dieter'],
          recordActivity: 'morning_main',
        },
      },
      {
        id: 'morning_stay_home',
        text: {
          en: 'Stay home in your apartment',
          de: 'Zu Hause in der Wohnung bleiben',
        },
        hint: {
          en: 'Consumes Morning · Missed weekday shifts may eventually be noticed',
          de: 'Verbraucht den Morgen · Fehlschichten können auf Dauer auffallen',
        },
        condition: {
          timePeriods: ['morning'],
          notActivityToday: 'morning_main',
        },
        nextNodeId: 'apartment_stay_home',
        effects: {
          setLocation: 'apartment',
          setTime: '09:00',
          behaviorTags: ['workAbsences'],
          recordActivity: 'morning_main',
        },
      },
      {
        id: 'morning_steady_work_week',
        text: {
          en: 'Maintain a steady five-day work routine at the depot',
          de: 'Eine ruhige Fünf-Tage-Arbeitswoche im Werk einhalten',
        },
        hint: {
          en: 'Advances up to 5 days cleanly (+24.00 DM-Ost net savings); pauses immediately for mail, rent, or historical events',
          de: 'Führt bis zu 5 ruhige Tage fort (+24,00 DM-Ost Ersparnis); hält bei Post, Miete oder Ereignissen sofort an',
        },
        condition: {
          timePeriods: ['morning'],
          minDay: 2,
          maxDay: 61,
          notActivityToday: 'morning_main',
        },
        nextNodeId: (s) =>
          selectStoryEvent('wake', s, STORY_EVENTS, 'daily_hub').targetNodeId,
        effects: {
          setLocation: 'apartment',
          moneyDelta: 24,
          transactionLabel: {
            en: 'Net weekly depot wages after meals',
            de: 'Wochenersparnis nach Lohn und Verpflegung',
          },
          behaviorTags: ['compliantDays'],
          unlockCharacters: ['krause', 'dieter'],
          advanceDays: 5,
        },
      },

      // --- AFTERNOON & EVENING ACTIVITIES ---
      {
        id: 'hub_stay_home_period',
        text: {
          en: 'Spend time at home in your apartment',
          de: 'Zeit zu Hause in der Wohnung verbringen',
        },
        hint: {
          en: 'Read letters, write to Anna, work on projects, or rest',
          de: 'Briefe lesen, an Anna schreiben, basteln oder ausruhen',
        },
        condition: {
          timePeriods: ['afternoon', 'evening'],
        },
        nextNodeId: 'apartment_stay_home',
        effects: {
          setLocation: 'apartment',
        },
      },
      {
        id: 'hub_visit_friends',
        text: {
          en: 'Visit friends or neighbors',
          de: 'Freunde oder Nachbarn besuchen',
        },
        hint: {
          en: 'Consumes 1 period · Dieter, Sabine, or Frau Lindner',
          de: 'Verbraucht 1 Tageszeit · Dieter, Sabine oder Frau Lindner',
        },
        condition: {
          timePeriods: ['afternoon', 'evening'],
        },
        nextNodeId: 'visit_friends_hub',
      },
      {
        id: 'hub_errands',
        text: {
          en: 'Run errands: District Post Office & corner Konsum',
          de: 'Besorgungen: Postamt & Konsum an der Ecke',
        },
        hint: {
          en: 'Consumes Afternoon · Buy stationery, groceries, or coffee',
          de: 'Verbraucht den Nachmittag · Briefpapier, Lebensmittel oder Kaffee',
        },
        condition: {
          timePeriods: ['afternoon'],
          notActivityToday: 'afternoon_post',
        },
        nextNodeId: 'activity_post_office',
        effects: {
          setLocation: 'post_office',
          setTime: '14:15',
          recordActivity: 'afternoon_post',
        },
      },
      {
        id: 'hub_bernauer_walk',
        text: {
          en: 'Walk past the Bernauer Straße district edge',
          de: 'In Richtung Bernauer Straße spazieren',
        },
        hint: {
          en: 'Consumes Afternoon · See how the border streets are changing',
          de: 'Verbraucht den Nachmittag · Sehen, wie sich die Grenzstraßen verändern',
        },
        condition: {
          timePeriods: ['afternoon'],
          notActivityToday: 'afternoon_border',
        },
        nextNodeId: 'activity_bernauer',
        effects: {
          setLocation: 'border_bernauer',
          setTime: '15:30',
          behaviorTags: ['borderInquiries'],
          recordActivity: 'afternoon_border',
        },
      },
      {
        id: 'hub_visit_pub',
        text: {
          en: 'Go to the neighborhood pub “Zur Eckkneipe” (2.50 DM-Ost)',
          de: 'In die Eckkneipe an der Lychener Straße gehen (2,50 DM-Ost)',
        },
        hint: {
          en: 'Consumes Evening · Beer, regulars, and city talk',
          de: 'Verbraucht den Abend · Bier, Stammgäste und Stadtgespräche',
        },
        condition: {
          timePeriods: ['evening'],
          minMoney: 2.5,
          notActivityToday: 'evening_pub',
        },
        nextNodeId: (s) =>
          selectStoryEvent('pub', s, STORY_EVENTS, 'activity_pub_regular').targetNodeId,
        effects: {
          setLocation: 'pub',
          setTime: '19:30',
          moneyDelta: -2.5,
          transactionLabel: {
            en: 'Beer at Zur Eckkneipe',
            de: 'Bier in der Eckkneipe',
          },
          recordActivity: 'evening_pub',
        },
      },
      {
        id: 'hub_gatherings_choice',
        text: {
          en: 'Attend a quiet evening gathering through trusted contacts',
          de: 'Ein stilles Abendtreffen über vertraute Kontakte aufsuchen',
        },
        hint: {
          en: 'Consumes Evening · Friedrichshain back room or Köpenick parish courtyard',
          de: 'Verbraucht den Abend · Hinterzimmer in Friedrichshain oder Gemeindehof in Köpenick',
        },
        condition: {
          timePeriods: ['evening'],
          notActivityToday: 'evening_gathering',
          custom: (s) =>
            Boolean(
              s.storyFlags.met_klara ||
                s.rumors?.some((r) => r.id === 'rumor_church_relay')
            ),
        },
        nextNodeId: 'hub_gatherings',
      },

      // --- NIGHT ACTIVITIES ---
      {
        id: 'night_prepare_tomorrow',
        text: {
          en: 'Pack your satchel and prepare clothes for tomorrow',
          de: 'Tasche packen und Kleidung für morgen bereitlegen',
        },
        condition: {
          timePeriods: ['night'],
          notActivityToday: 'prep_tomorrow',
        },
        nextNodeId: 'apartment_prep_tomorrow',
        effects: {
          recordActivity: 'prep_tomorrow',
          setFlags: { prepared_tomorrow: true },
        },
      },
      {
        id: 'night_canal_recon',
        text: {
          en: 'Walk down toward the Treptow Canal embankment after dark',
          de: 'Nach Einbruch der Dunkelheit am Treptower Kanal entlanggehen',
        },
        hint: {
          en: 'Consumes Night · Risky past curfew hours',
          de: 'Verbraucht die Nacht · Riskant zu später Stunde',
        },
        condition: {
          timePeriods: ['night'],
          minDay: 2,
          notFlags: ['canal_recon_done'],
        },
        nextNodeId: 'activity_night_recon',
        effects: {
          setLocation: 'treptow_park',
          setTime: '22:45',
          behaviorTags: ['lateCurfewCount'],
          setFlags: { canal_recon_done: true },
        },
      },
      {
        id: 'night_sleep',
        text: {
          en: 'Lock the door and go to sleep until morning',
          de: 'Die Tür abschließen und bis zum Morgen schlafen',
        },
        hint: {
          en: 'Advances date to next morning (06:30)',
          de: 'Beendet den Tag (nächster Morgen 06:30 Uhr)',
        },
        condition: {
          timePeriods: ['night'],
        },
        nextNodeId: (s) =>
          selectStoryEvent('wake', s, STORY_EVENTS, 'morning_wake_transition').targetNodeId,
        effects: {
          advanceToNextMorning: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  // =========================================================================
  // STAY HOME SUB-HUB & APARTMENT ACTIVITIES
  // =========================================================================
  apartment_stay_home: {
    id: 'apartment_stay_home',
    locationId: 'apartment',
    paragraphs: (state) => {
      const hasLamp = state.inventory.some((i) => i.id === 'pocket_lamp');
      return [
        {
          en: 'The third-floor room is quiet except for the faint clink of dishes from a neighbor’s kitchen and the tick of the bedside clock. With the door latched, you have time to tend to your own thoughts and belongings.',
          de: 'Im Zimmer im dritten Stock ist es still, abgesehen vom fernen Klappern von Geschirr und dem Ticken des Weckers. Hinter verschlossener Tür hast du Zeit für deine eigenen Gedanken und Dinge.',
        },
        hasLamp
          ? {
              en: 'Your repaired dynamo flashlight sits neatly beside your tools on the windowsill.',
              de: 'Deine reparierte Taschenlampe liegt ordentlich neben dem Werkzeug auf dem Fensterbrett.',
            }
          : {
              en: 'On the dresser sit Anna’s letters, an old box of spare electrical contacts, and a cluttered drawer of ration books and receipts.',
              de: 'Auf der Kommode liegen Annas Briefe, eine alte Schachtel mit Elektroteilen und eine vollgestopfte Schublade mit Lebensmittelmarken und Quittungen.',
            },
      ];
    },
    choices: [
      {
        id: 'home_write_letter',
        text: {
          en: 'Write a letter to Anna at the kitchen table',
          de: 'Am Küchentisch einen Brief an Anna schreiben',
        },
        hint: {
          en: 'Consumes 1 period · Uses air-mail stationery if carried',
          de: 'Verbraucht 1 Tageszeit · Verwendet Briefpapier falls vorhanden',
        },
        condition: {
          notFlags: ['wrote_letter_today'],
        },
        nextNodeId: 'activity_write_letter',
      },
      {
        id: 'home_read_letters',
        text: {
          en: 'Re-read Anna’s letters slowly by the window',
          de: 'Annas Briefe am Fenster noch einmal in Ruhe lesen',
        },
        hint: {
          en: 'Consumes 1 period',
          de: 'Verbraucht 1 Tageszeit',
        },
        condition: {
          notActivityToday: 'home_read_letters',
        },
        nextNodeId: 'apartment_read_letters',
        effects: {
          recordActivity: 'home_read_letters',
          relationshipDelta: 2,
          advancePeriod: true,
        },
      },
      {
        id: 'home_think_memories',
        text: {
          en: 'Sit quietly and reflect on recent events and Anna',
          de: 'Still sitzen und über die letzten Tage und Anna nachdenken',
        },
        hint: {
          en: 'Consumes 1 period',
          de: 'Verbraucht 1 Tageszeit',
        },
        condition: {
          notActivityToday: 'home_reflect',
        },
        nextNodeId: 'apartment_reflect',
        effects: {
          recordActivity: 'home_reflect',
          relationshipDelta: 1,
          advancePeriod: true,
        },
      },
      {
        id: 'home_project_lamp',
        text: {
          en: 'Work on a personal project: rebuild the broken dynamo pocket lamp',
          de: 'Bastelarbeit: Die defekte Dynamotaschenlampe reparieren',
        },
        hint: {
          en: 'Consumes 1 period · Adds Pocket Lamp to Inventory',
          de: 'Verbraucht 1 Tageszeit · Fügt Taschenlampe zum Besitz hinzu',
        },
        condition: {
          notFlags: ['built_pocket_lamp'],
        },
        nextNodeId: 'apartment_project_lamp',
        effects: {
          setFlags: { built_pocket_lamp: true },
          addInventory: ['pocket_lamp'],
          advancePeriod: true,
        },
      },
      {
        id: 'home_project_study',
        text: {
          en: 'Work on notes: study your 1960 Berlin transit map and street routes',
          de: 'Notizen auswerten: Berliner Nahverkehrsplan von 1960 studieren',
        },
        hint: {
          en: 'Consumes 1 period',
          de: 'Verbraucht 1 Tageszeit',
        },
        condition: {
          custom: (s) =>
            Boolean(
              s.currentEscapeRoute ||
                s.inventory.some((i) => i.id === 'tram_map' || i.id === 'conduit_sketch')
            ),
          notActivityToday: 'afternoon_prep',
        },
        nextNodeId: 'activity_study_escape',
        effects: {
          recordActivity: 'afternoon_prep',
        },
      },
      {
        id: 'home_organize_belongings',
        text: {
          en: 'Organize drawers, winter coat pockets, and ration books',
          de: 'Schubladen, Manteltaschen und Lebensmittelkarten ordnen',
        },
        hint: {
          en: 'Consumes 1 period',
          de: 'Verbraucht 1 Tageszeit',
        },
        condition: {
          notFlags: ['organized_belongings'],
        },
        nextNodeId: 'apartment_organize',
        effects: {
          setFlags: { organized_belongings: true },
          moneyDelta: 3.4,
          transactionLabel: {
            en: 'Loose change found in winter coat',
            de: 'Kleingeld in der Manteltasche gefunden',
          },
          advancePeriod: true,
        },
      },
      {
        id: 'home_prep_tomorrow',
        text: {
          en: 'Set out tomorrow’s work clothes and pack bread for the morning',
          de: 'Arbeitskleidung und Brot für den nächsten Morgen bereitlegen',
        },
        condition: {
          timePeriods: ['evening'],
          notActivityToday: 'prep_tomorrow',
        },
        nextNodeId: 'apartment_prep_tomorrow',
        effects: {
          recordActivity: 'prep_tomorrow',
          setFlags: { prepared_tomorrow: true },
        },
      },
      {
        id: 'home_rest',
        text: {
          en: 'Lie down and rest quietly for a couple of hours',
          de: 'Sich für ein paar Stunden ruhig hinlegen',
        },
        hint: {
          en: 'Consumes 1 period',
          de: 'Verbraucht 1 Tageszeit',
        },
        nextNodeId: 'daily_hub',
        effects: {
          advancePeriod: true,
        },
      },
      {
        id: 'home_back_hub',
        text: {
          en: 'Step out and check other options',
          de: 'Zurück zur Tagesübersicht',
        },
        condition: {
          timePeriods: ['afternoon', 'evening'],
        },
        nextNodeId: 'daily_hub',
      },
    ],
  },

  apartment_read_letters: {
    id: 'apartment_read_letters',
    locationId: 'apartment',
    onEnterEffects: {
      unlockMemories: ['mem_plum_cake_aug08'],
      discoverAnnaFact: {
        en: 'Staying in Ursula’s back room in Charlottenburg after going west on August 10 to help paint a kitchen.',
        de: 'Wohnt in Ursulas Hinterzimmer in Charlottenburg, nachdem sie am 10. August zum Küchenstreichen nach Westen fuhr.',
      },
      addPromise: {
        id: 'promise_stay_steady',
        description: {
          en: 'Keep going to the depot, stay low, and keep clear of the barbed wire at Bernauer Straße.',
          de: 'Weiter ins Werk gehen, unauffällig bleiben und den Stacheldraht an der Bernauer Straße meiden.',
        },
      },
    },
    paragraphs: (state) => {
      const hasReply = state.letters.some((l) => l.id === 'anna_aug29_relay');
      return [
        {
          en: 'You lay Anna’s letters out in order across the oilcloth table—first the August 8 postcard written when a Tuesday S-Bahn trip still seemed ordinary, then the pale blue sheet mailed through Potsdam.',
          de: 'Du legst Annas Briefe der Reihe nach auf das Wachstuch – zuerst die Postkarte vom 8. August, geschrieben als eine Heimfahrt am Dienstag noch selbstverständlich war, dann das blassblaue Blatt über Potsdam.',
        },
        hasReply
          ? {
              en: 'Reading her newer note alongside the older ones, you notice how quickly her tone matured: less disbelief, more quiet practicality about finding work at the Charlottenburg bookshop and waiting out the winter.',
              de: 'Als du ihre neuere Nachricht neben die älteren legst, fällt dir auf, wie rasch sich ihr Ton gewandelt hat: weniger Fassungslosigkeit, mehr nüchterne Entschlossenheit in Charlottenburg.',
            }
          : {
              en: 'Tracing the slant of her pencil underlines brings back the sound of her voice clearly enough to steady your hands. You tuck them neatly back into your Dossier.',
              de: 'Der Schwung ihrer Schrift ruft ihre Stimme so deutlich wach, dass sich deine Unruhe legt. Du steckst die Briefe ordentlich zurück in deine Akte.',
            },
      ];
    },
    choices: [
      {
        id: 'after_read_letters',
        text: {
          en: 'Put the letters away as the hour passes',
          de: 'Die Briefe weglegen, während die Zeit voranschreitet',
        },
        nextNodeId: 'daily_hub',
      },
    ],
  },

  apartment_reflect: {
    id: 'apartment_reflect',
    locationId: 'apartment',
    onEnterEffects: {
      setFlags: { reflected_once: true },
    },
    paragraphs: (state) => {
      const hasMem = (id: string) =>
        state.unlockedMemories?.some((m) => m.id === id);

      if (!hasMem('mem_koepenick_ferry')) {
        return [
          {
            en: 'You lean back against the radiator and let yourself remember September 1959, when you first met Anna at the boat landing in Köpenick. She had been sketching weeping willows in a battered notebook while waiting for a delayed excursion ferry, a smudge of charcoal across her cheek.',
            de: 'Du lehnst dich an den Heizkörper und erinnerst dich an den September 1959, als du Anna am Schiffsanleger in Köpenick zum ersten Mal trafst. Sie hatte mit einem Kohlestift Trauerweiden in ein abgegriffenes Heft gezeichnet, während sie auf das verspätete Ausflugsschiff wartete.',
          },
          {
            en: 'When you tore off half your waxed bread paper to keep her sketchbook dry in the squall, she laughed and asked why an electrical apprentice carried so much greaseproof paper.',
            de: 'Als du dein halbes Butterbrotpapier abrissest, um ihr Skizzenbuch im Regen zu schützen, lachte sie und fragte, warum ein Elektrikerlehrling so viel Wachspapier bei sich trage.',
          },
        ];
      }
      if (!hasMem('mem_first_date_babylon')) {
        return [
          {
            en: 'Your thoughts turn to October 1959—your first real date at Kino Babylon, and the sudden autumn rain on Rosa-Luxemburg-Platz afterward. Neither of you had enough pfennigs left for both tram fare and roasted chestnuts, so you shared one warm paper cone all the way up Schönhauser Allee under a leaky umbrella.',
            de: 'Deine Gedanken wandern zum Oktober 1959 – zu eurem ersten richtigen Ausflug ins Kino Babylon und dem plötzlichen Herbstregen am Rosa-Luxemburg-Platz. Das Geld reichte nicht für Bahn und Maroni zugleich, also habt ihr eine Tüte heißer Maroni unter einem undichten Schirm geteilt.',
          },
        ];
      }
      if (!hasMem('mem_mueggelsee_photo')) {
        return [
          {
            en: 'You pick up the worn black-and-white photograph on the bookshelf—June 1960 at Müggelsee, borrowed box camera in hand. Anna insisted on wading knee-deep to rescue a floating pine cone, soaking her blue skirt and laughing until her straw hat tilted sideways.',
            de: 'Du nimmst das abgegriffene Schwarz-Weiß-Foto vom Regal – Juni 1960 am Müggelsee mit Dieters geliehener Klappkamera. Anna watete knietief ins Wasser, um einen Tannenzapfen zu retten, und lachte so sehr, dass ihr Strohhut schief rutschte.',
          },
        ];
      }
      if (!hasMem('mem_last_evening_aug09')) {
        return [
          {
            en: 'Quiet settles heavily as you remember August 9—the last evening before Anna went west, walking her back to the S-Bahn platform with two rolls of masking tape for Ursula’s windows. “Nobody can saw a city in half by Tuesday,” she had promised, squeezing your wrist.',
            de: 'Stille legt sich über das Zimmer, als du an den 9. August denkst – an den letzten Abend vor ihrer Fahrt, als du sie mit zwei Rollen Malerkrepp für Ursulas Fenster zur S-Bahn brachtest. „Bis Dienstag sägt niemand eine Stadt entzwei“, hatte sie versprochen.',
          },
        ];
      }
      return [
        {
          en: 'Outside, the courtyard chestnut drops another yellow leaf onto the cobbles. You go over the week in your head—what people at the depot said, how Herr Böttcher watches the stairwell, and how steadily Anna’s letters keep a thin line open across the city.',
          de: 'Draußen fällt wieder ein gelbes Kastanienblatt auf das Hofpflaster. Du gehst die Woche im Kopf durch – was im Werk gesagt wurde, wie Herr Böttcher das Treppenhaus beobachtet und wie Annas Briefe eine feine Brücke durch die Stadt halten.',
        },
      ];
    },
    choices: [
      {
        id: 'reflect_unlock_koepenick',
        text: {
          en: 'Hold on to that memory of Köpenick and return to the room',
          de: 'Diese Erinnerung an Köpenick festhalten und wieder aufstehen',
        },
        condition: { lacksMemory: 'mem_koepenick_ferry' },
        nextNodeId: 'daily_hub',
        effects: {
          unlockMemories: ['mem_koepenick_ferry'],
          annaClosenessDelta: 2,
          setFlags: { anna_memory_1: true },
        },
      },
      {
        id: 'reflect_unlock_babylon',
        text: {
          en: 'Keep that autumn evening in mind as the hour passes',
          de: 'Diesen Herbstabend im Gedächtnis behalten',
        },
        condition: {
          hasMemory: 'mem_koepenick_ferry',
          lacksMemory: 'mem_first_date_babylon',
        },
        nextNodeId: 'daily_hub',
        effects: {
          unlockMemories: ['mem_first_date_babylon'],
          annaClosenessDelta: 2,
          setFlags: { anna_memory_2: true },
        },
      },
      {
        id: 'reflect_unlock_mueggelsee',
        text: {
          en: 'Set the Müggelsee photograph back beside her books',
          de: 'Das Foto vom Müggelsee wieder neben ihre Bücher stellen',
        },
        condition: {
          hasMemory: 'mem_first_date_babylon',
          lacksMemory: 'mem_mueggelsee_photo',
        },
        nextNodeId: 'daily_hub',
        effects: {
          unlockMemories: ['mem_mueggelsee_photo'],
          annaClosenessDelta: 2,
          discoverAnnaFact: {
            en: 'Hopes to study book illustration once she finishes her apprenticeship; her widowed mother works at a textile cooperative in Köpenick.',
            de: 'Möchte nach der Lehre Buchgrafik studieren; ihre verwitwete Mutter arbeitet in einer Textilgenossenschaft in Köpenick.',
          },
        },
      },
      {
        id: 'reflect_unlock_aug09',
        text: {
          en: 'Steady your breathing and return to the evening',
          de: 'Tief durchatmen und den Abend ordnen',
        },
        condition: {
          hasMemory: 'mem_mueggelsee_photo',
          lacksMemory: 'mem_last_evening_aug09',
        },
        nextNodeId: 'daily_hub',
        effects: {
          unlockMemories: ['mem_last_evening_aug09'],
          annaClosenessDelta: 2,
        },
      },
      {
        id: 'reflect_advance_mem',
        text: {
          en: 'Stand up and return to the room',
          de: 'Aufstehen und sich wieder fassen',
        },
        condition: { hasMemory: 'mem_last_evening_aug09' },
        nextNodeId: 'daily_hub',
      },
    ],
  },

  apartment_project_lamp: {
    id: 'apartment_project_lamp',
    locationId: 'apartment',
    paragraphs: [
      {
        en: 'You clear a corner of the table, lay out your small screwdriver and solder wire, and disassemble a corroded tin dynamo flashlight you picked up at a flea stall months ago. Cleaning the contact spring and rewinding the tiny copper coil keeps your hands usefully occupied.',
        de: 'Du machst eine Ecke des Tisches frei, legst Schraubendreher und Lötdraht bereit und zerlegst eine verrostete Dynamotaschenlampe vom Trödelmarkt. Das Reinigen der Kontaktfeder und das Wickeln der kleinen Spule beschäftigen Hände und Kopf.',
      },
      {
        en: 'After an hour of careful work, a sharp squeeze of the lever produces a steady warm beam across the wall.',
        de: 'Nach einer Stunde konzentrierter Arbeit wirft ein Druck auf den Hebel einen ruhigen, warmen Lichtkegel an die Wand.',
      },
    ],
    choices: [
      {
        id: 'lamp_done',
        text: {
          en: 'Tuck the repaired pocket lamp into your satchel',
          de: 'Die reparierte Taschenlampe in die Tasche stecken',
        },
        nextNodeId: 'daily_hub',
      },
    ],
  },

  apartment_organize: {
    id: 'apartment_organize',
    locationId: 'apartment',
    paragraphs: [
      {
        en: 'You empty the dresser drawer, bundle old rent receipts with twine, check your September ration coupons, and brush dust off your heavy winter wool coat hanging behind the door. Inside the lining pocket, your fingers catch on forgotten coins and a crumpled three-Mark note—3.40 DM-Ost in total.',
        de: 'Du räumst die Kommodenschublade aus, bündelst alte Mietquittungen, prüfst die Lebensmittelmarken für September und bürstest den Wintermantel hinter der Tür ab. In einer Innentasche tastest du nach vergessenen Münzen und einem zerknitterten Dreimarkschein – insgesamt 3,40 DM-Ost.',
      },
    ],
    choices: [
      {
        id: 'organize_done',
        text: {
          en: 'Put the coins into your wallet',
          de: 'Das Geld in die Geldbörse stecken',
        },
        nextNodeId: 'daily_hub',
      },
    ],
  },

  apartment_prep_tomorrow: {
    id: 'apartment_prep_tomorrow',
    locationId: 'apartment',
    paragraphs: [
      {
        en: 'You brush dried mud off your work boots, lay out clean socks and your collared shirt over the chair, wrap two slices of rye bread in wax paper for tomorrow’s satchel, and wind the bedside alarm clock.',
        de: 'Du bürstest trockenen Straßenschmutz von den Arbeitsschuhen, legst saubere Socken und das Hemd über den Stuhl, wickelst zwei Scheiben Roggenbrot in Wachspapier für morgen ein und ziehst den Wecker auf.',
      },
    ],
    choices: [
      {
        id: 'prep_done',
        text: {
          en: 'Finish up for the evening',
          de: 'Für heute abschließen',
        },
        nextNodeId: 'daily_hub',
      },
    ],
  },

  // =========================================================================
  // VISIT FRIENDS SUB-HUB & CHARACTER SCENES
  // =========================================================================
  visit_friends_hub: {
    id: 'visit_friends_hub',
    paragraphs: [
      {
        en: 'You put on your jacket and step down the stairs into the cool street air. Who will you visit?',
        de: 'Du ziehst die Jacke an und gehst die Treppe hinab in die kühle Straßenluft. Wen willst du besuchen?',
      },
    ],
    choices: [
      {
        id: 'visit_sabine_choice',
        text: {
          en: 'Visit Sabine Richter (Anna’s friend, Prenzlauer Allee)',
          de: 'Sabine Richter besuchen (Annas Freundin, Prenzlauer Allee)',
        },
        hint: {
          en: 'Consumes 1 period · Local tram/walk',
          de: 'Verbraucht 1 Tageszeit · Kurzer Weg zu Fuß oder mit der Bahn',
        },
        condition: {
          notActivityToday: 'visit_sabine',
        },
        nextNodeId: (s) =>
          selectStoryEvent('visit_sabine', s, STORY_EVENTS, 'activity_sabine_ordinary')
            .targetNodeId,
        effects: {
          setLocation: 'sabine_flat',
          unlockCharacters: ['sabine'],
          recordActivity: 'visit_sabine',
        },
      },
      {
        id: 'visit_dieter_choice',
        text: {
          en: 'Visit Dieter König in Friedrichshain',
          de: 'Dieter König in Friedrichshain besuchen',
        },
        hint: {
          en: 'Consumes 1 period · 0.40 DM-Ost tram fare',
          de: 'Verbraucht 1 Tageszeit · 0,40 DM-Ost Fahrgeld',
        },
        condition: {
          minMoney: 0.4,
          custom: (s) => s.knownCharacters.some((c) => c.id === 'dieter'),
          notActivityToday: 'afternoon_dieter',
        },
        nextNodeId: (s) =>
          selectStoryEvent('visit_dieter', s, STORY_EVENTS, 'activity_dieter_followup')
            .targetNodeId,
        effects: {
          setLocation: 'dieter_flat',
          moneyDelta: -0.4,
          transactionLabel: {
            en: 'Tram fare to Friedrichshain',
            de: 'Straßenbahnfahrt nach Friedrichshain',
          },
          recordActivity: 'afternoon_dieter',
        },
      },
      {
        id: 'visit_lindner_choice',
        text: {
          en: 'Knock on Frau Lindner’s door downstairs (2nd Floor)',
          de: 'Unten bei Frau Lindner anklopfen (2. Stock)',
        },
        hint: {
          en: 'Consumes 1 period',
          de: 'Verbraucht 1 Tageszeit',
        },
        condition: {
          notActivityToday: 'evening_lindner',
        },
        nextNodeId: (s) =>
          selectStoryEvent('visit_lindner', s, STORY_EVENTS, 'activity_lindner_evening')
            .targetNodeId,
        effects: {
          setLocation: 'courtyard',
          unlockCharacters: ['lindner'],
          recordActivity: 'evening_lindner',
        },
      },
      {
        id: 'visit_hannes_choice',
        text: {
          en: 'Walk out toward the Pankow freight siding to meet Hannes Kroll',
          de: 'Zum alten Gütergleis bei Pankow gehen und Hannes Kroll treffen',
        },
        hint: {
          en: 'Consumes 1 period · Follow up on Dieter’s railway acquaintance',
          de: 'Verbraucht 1 Tageszeit · Dieters Bekannten von der Bahn treffen',
        },
        condition: {
          hasRumor: 'rumor_freight_sidings',
          notFlags: ['hannes_meeting_resolved'],
          notMissed: 'route_over_the_wall',
          maxDay: 58,
        },
        nextNodeId: 'activity_hannes_yard_meeting',
        effects: {
          setLocation: 'freight_yard',
          recordActivity: 'visit_hannes',
        },
      },
      {
        id: 'visit_martin_choice',
        text: {
          en: 'Meet Martin Brandt quietly by the courtyard archway',
          de: 'Martin Brandt still am Torbogen des Hofes treffen',
        },
        hint: {
          en: 'Consumes 1 period · Arranged through Frau Gerda Lindner',
          de: 'Verbraucht 1 Tageszeit · Vermittelt durch Frau Gerda Lindner',
        },
        condition: {
          hasRumor: 'rumor_hospital_van',
          notFlags: ['martin_meeting_resolved'],
          notMissed: 'route_smuggled_out',
        },
        nextNodeId: 'activity_martin_meeting',
        effects: {
          setLocation: 'courtyard',
          recordActivity: 'visit_martin',
        },
      },
      {
        id: 'visit_hannelore_choice',
        text: {
          en: 'Travel to the Köpenick parish courtyard to meet Aunt Hannelore',
          de: 'Zum Gemeindehof nach Köpenick fahren und Tante Hannelore treffen',
        },
        hint: {
          en: 'Consumes 1 period · Sabine passed word of Anna’s aunt',
          de: 'Verbraucht 1 Tageszeit · Hinweis durch Sabine Richter',
        },
        condition: {
          hasRumor: 'rumor_church_relay',
          notFlags: ['met_hannelore'],
          notMissed: 'route_high_wire',
        },
        nextNodeId: 'activity_hannelore_parish_meeting',
        effects: {
          setLocation: 'parish_hall',
          recordActivity: 'visit_hannelore',
        },
      },
      {
        id: 'visit_friends_back',
        text: {
          en: 'Head back upstairs',
          de: 'Doch wieder zurückgehen',
        },
        nextNodeId: 'daily_hub',
      },
    ],
  },

  activity_sabine_first: {
    id: 'activity_sabine_first',
    locationId: 'sabine_flat',
    onEnterEffects: {
      markEventTriggered: 'ev_sabine_first_visit',
    },
    paragraphs: [
      {
        en: 'Sabine opens her door on Prenzlauer Allee with thread pinned to her apron and a kettle whistling behind her. She runs a small sewing machine beside the front window, mending coats for neighbors on the block. Seeing you in the doorway, her shoulders drop in quiet relief.',
        de: 'Sabine öffnet ihre Tür an der Prenzlauer Allee mit Nähfaden an der Schürze; hinter ihr pfeift der Wasserkessel. Am Fenster steht ihre Nähmaschine, auf der sie Mäntel für Nachbarn ausbessert. Als sie dich sieht, sinken ihre Schultern erleichtert.',
      },
      {
        en: 'Over two cups of weak tea, she talks about how Anna stopped by right before leaving for Charlottenburg—laughing about Ursula’s terrible wallpaper—and admits how strange it feels walking past Köpenick station without Anna waiting by the newsstand.',
        de: 'Bei zwei Tassen dünnem Tee erzählt sie, wie Anna noch kurz vor der Fahrt nach Charlottenburg bei ihr vorbeischaute – und gibt zu, wie seltsam es ist, am Bahnhof Köpenick vorbeizugehen, ohne dass Anna am Zeitungskiosk wartet.',
      },
    ],
    dialogue: [
      {
        id: 'sabine_first_talk',
        speaker: { en: 'Sabine Richter', de: 'Sabine Richter' },
        text: {
          en: '“Anna’s mother in Köpenick hasn’t slept properly since the 13th. Write to Anna gently when you can, {{playerName}}. She reads every line you send twice—she always did, even back in trade school.”',
          de: '„Annas Mutter in Köpenick schläft seit dem 13. kaum noch eine Nacht durch. Schreib Anna sanft, wenn du kannst, {{playerName}}. Sie liest jede deiner Zeilen zweimal – das hat sie schon in der Berufsschule getan.“',
        },
      },
    ],
    choices: [
      {
        id: 'sabine_ask_koepenick',
        text: {
          en: 'Ask how Anna’s mother is managing in Köpenick and offer to help',
          de: 'Fragen, wie es Annas Mutter in Köpenick geht, und Hilfe anbieten',
        },
        nextNodeId: 'activity_sabine_first_followup',
        effects: {
          setFlags: { sabine_talked_mother: true },
          updateCharacterState: {
            characterId: 'sabine',
            trustDelta: 10,
            addSharedInfo: ['sabine_family_concern'],
          },
          discoverAnnaFact: {
            en: 'Grew up alongside Sabine in Köpenick; her mother worries quietly at the textile cooperative while Anna stays west.',
            de: 'Wuchs mit Sabine in Köpenick auf; ihre Mutter sorgt sich in der Textilgenossenschaft still um sie.',
          },
          relationshipDelta: 3,
        },
      },
      {
        id: 'sabine_reminisce_bicycle',
        text: {
          en: 'Smile and ask if she remembers that borrowed bicycle out behind Friedrichshagen',
          de: 'Lächeln und nach dem geliehenen Fahrrad hinter Friedrichshagen fragen',
        },
        nextNodeId: 'activity_sabine_first_followup',
        effects: {
          setFlags: { sabine_talked_bicycle: true },
          unlockMemories: ['mem_shared_joke_bicycle'],
          updateCharacterState: {
            characterId: 'sabine',
            trustDelta: 8,
            addSharedInfo: ['sabine_bicycle_memory'],
          },
          relationshipDelta: 4,
        },
      },
    ],
  },

  activity_sabine_first_followup: {
    id: 'activity_sabine_first_followup',
    locationId: 'sabine_flat',
    paragraphs: (state) => {
      if (state.storyFlags.sabine_talked_bicycle) {
        return [
          {
            en: 'Sabine laughs for the first time since you knocked, biting off a blue thread with her teeth. “Two miles through stinging nettles while she ate all the cherries out of the basket! She told me that story three evenings running—that was when I knew she was really fond of you.”',
            de: 'Sabine lacht zum ersten Mal, seit du geklopft hast, und beißt einen blauen Faden ab. „Zwei Kilometer durch Brennnesseln, während sie alle Kirschen aus dem Korb gegessen hat! Das hat sie mir drei Abende hintereinander erzählt.“',
          },
          {
            en: 'Her smile softens as she pours the last of the lukewarm tea. “Don’t let silence grow between you two. Even ordinary words mean everything to her right now.”',
            de: 'Ihr Lächeln wird sanfter, als sie den Rest Tee einschenkt. „Lasst kein langes Schweigen zwischen euch wachsen. Gerade jetzt bedeutet ihr jede alltägliche Zeile alles.“',
          },
        ];
      }
      return [
        {
          en: 'Sabine’s eyes warm slightly. “Her mother pretends she’s calm in front of the neighbors, especially with Herr Böttcher’s kind everywhere, though she keeps Anna’s drawing pad wrapped in oilcloth on the table. Knowing you’re steady and nearby makes it easier for her.”',
          de: 'Sabines Blick wird wärmer. „Ihre Mutter tut vor den Nachbarn gefasst, aber sie bewahrt Annas Zeichenmappe in Wachstuch auf dem Tisch auf. Zu wissen, dass du ruhig bleibst und in der Nähe bist, gibt ihr Halt.“',
        },
      ];
    },
    choices: [
      {
        id: 'sabine_first_finish',
        text: {
          en: 'Thank Sabine and promise to stay in touch',
          de: 'Sabine danken und versprechen, Kontakt zu halten',
        },
        nextNodeId: 'daily_hub',
        effects: {
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_sabine_relay_rumor: {
    id: 'activity_sabine_relay_rumor',
    locationId: 'sabine_flat',
    onEnterEffects: {
      markEventTriggered: 'ev_sabine_church_rumor',
      addJournalEntries: ['rumor_church_parcels'],
      addRumors: ['rumor_church_relay'],
      updateRoute: {
        routeId: 'high_wire',
        discovered: true,
        addCharacter: 'sabine',
        addConversation: 'sabine_relay_whisper',
      },
    },
    paragraphs: [
      {
        en: 'Sabine lets the curtain fall back before lowering her voice over the hum of her sewing iron. An older seamstress from her parish choir whispered something during rehearsal—that church volunteers out in Brandenburg occasionally tuck unsealed family greetings inside supply parcels, though they refuse anyone they do not personally know.',
        de: 'Sabine lässt die Gardine fallen und senkt die Stimme über dem Summen des Bügeleisens. Eine ältere Näherin aus ihrem Kirchenchor habe erzählt, dass Gemeindehelfer draußen in Brandenburg gelegentlich unverschlossene Familiengrüße mit in Päckchen legen – doch Unbekannte würden abgewiesen.',
      },
      {
        en: '“It’s only talk so far,” Sabine cautions, handing you a warm biscuit. “Don’t repeat it on the street.”',
        de: '„Bisher ist es nur Gerede“, warnt Sabine und reicht dir einen Keks. „Erzähl das bloß nicht auf der Straße weiter.“',
      },
    ],
    choices: [
      {
        id: 'sabine_rumor_done',
        text: {
          en: 'Thank Sabine for trusting you and head home',
          de: 'Sabine für ihr Vertrauen danken und heimgehen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          updateCharacterState: {
            characterId: 'sabine',
            trustDelta: 6,
            addSharedInfo: ['parish_relay_rumor'],
          },
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_sabine_ordinary: {
    id: 'activity_sabine_ordinary',
    locationId: 'sabine_flat',
    paragraphs: (state) => {
      const strained = state.officialAttention >= 28 || Boolean(state.storyFlags.authority_visited_home);
      if (strained) {
        return [
          {
            en: 'Sabine welcomes you inside, though she keeps glancing toward the stairwell landing. A neighbor mentioned seeing a patrolman at your building earlier in the week. She pours tea quickly and talks mostly about wool shortages and sewing repairs—careful, ordinary topics.',
            de: 'Sabine bittet dich herein, wirft aber immer wieder einen Blick zur Treppentür. Eine Nachbarin hatte erwähnt, einen Polizisten vor deinem Haus gesehen zu haben. Sie schenkt Tee ein und spricht fast nur über Wollknappheit und Näharbeit.',
          },
        ];
      }
      return [
        {
          en: 'You sit by Sabine’s sewing table for an hour while she hems a winter skirt. You trade ordinary neighborhood news—where fresh apples turned up on Dimitroffstraße, how crowded the morning trams have become—before she pauses with her needle poised above the fabric.',
          de: 'Du sitzt eine Stunde lang an Sabines Nähtisch, während sie einen Winterrock säumt. Ihr tauscht Alltägliches aus dem Viertel aus – wo es an der Dimitroffstraße Äpfel gab, wie voll die Bahnen morgens sind –, bevor sie mit der Nadel innehält.',
        },
      ];
    },
    choices: [
      {
        id: 'sabine_ordinary_ask_anna',
        text: {
          en: 'Share news from Anna’s recent letters and ask about Köpenick',
          de: 'Von Annas letzten Briefen erzählen und nach Köpenick fragen',
        },
        nextNodeId: 'activity_sabine_ordinary_reply',
        effects: {
          setFlags: { sabine_last_topic: 'letters' },
          unlockMemories: ['mem_shared_joke_bicycle'],
          updateCharacterState: {
            characterId: 'sabine',
            trustDelta: 4,
          },
        },
      },
      {
        id: 'sabine_ordinary_keep_light',
        text: {
          en: 'Keep the talk on neighborhood errands and give her space',
          de: 'Beim ruhigen Alltagsgespräch bleiben',
        },
        nextNodeId: 'activity_sabine_ordinary_reply',
        effects: {
          setFlags: { sabine_last_topic: 'ordinary' },
          updateCharacterState: {
            characterId: 'sabine',
            trustDelta: 3,
          },
        },
      },
    ],
  },

  activity_sabine_ordinary_reply: {
    id: 'activity_sabine_ordinary_reply',
    locationId: 'sabine_flat',
    paragraphs: (state) => {
      if (state.storyFlags.sabine_last_topic === 'letters') {
        const hasBookshopFact = state.letters.some((l) => l.id === 'anna_aug29_relay');
        return [
          hasBookshopFact
            ? {
                en: 'Sabine smiles when you mention Anna shelving books near Savignyplatz. “That sounds just like her—even in tenth grade she straightened everyone else’s library shelves. Next time I see her mother in Köpenick, I’ll pass along that Anna has a coat and steady roof.”',
                de: 'Sabine lächelt, als du von Annas Arbeit in der Buchhandlung am Savignyplatz erzählst. „Das passt genau zu ihr. Wenn ich ihre Mutter in Köpenick sehe, richte ich ihr aus, dass Anna ein warmes Zimmer hat.“',
              }
            : {
                en: 'Sabine nods slowly as you recount the last news you received. “Keep writing even if the post runs slow. Her mother says Anna used to re-read postcards at the kitchen table until the ink faded.”',
                de: 'Sabine nickt langsam, während du von deinen letzten Nachrichten berichtest. „Schreib weiter, auch wenn die Post trödelt. Anna hat schon früher jede Postkarte so oft gelesen, bis das Papier weich war.“',
              },
        ];
      }
      return [
        {
          en: 'Sabine finishes the hem, pins the last sleeve, and walks you to the landing. “Look after yourself, {{playerName}}. Don’t carry trouble home if you can avoid it.”',
          de: 'Sabine vollendet den Saum und begleitet dich bis zur Wohnungstür. „Pass auf dich auf, {{playerName}}. Zieh keinen unnötigen Ärger an.“',
        },
      ];
    },
    choices: [
      {
        id: 'sabine_ordinary_done',
        text: {
          en: 'Say goodbye and walk back to Dunckerstraße',
          de: 'Dich verabschieden und zurück zur Dunckerstraße gehen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_lindner_radio_quest: {
    id: 'activity_lindner_radio_quest',
    locationId: 'courtyard',
    onEnterEffects: {
      markEventTriggered: 'ev_lindner_radio_favor',
    },
    paragraphs: [
      {
        en: 'Frau Lindner answers with a relieved smile. Her pre-war table radio has been dead since Tuesday—only a dry hum from the speaker—and she refuses to take it to the state repair counter where the clerk takes two weeks.',
        de: 'Frau Lindner öffnet mit einem erleichterten Lächeln. Ihr altes Tischradio gibt seit Dienstag keinen Ton mehr von sich – nur ein trockenes Brummen –, und sie möchte es nicht wochenlang in die Reparaturannahme geben.',
      },
      {
        en: 'You inspect the back panel on her kitchen table: just a loose rectifier contact and a dusty volume potentiometer. With a penknife and solder from your pocket kit, it takes twenty minutes to bring the warm tube glow back.',
        de: 'Auf ihrem Küchentisch schaust du hinter die Rückwand: nur ein lockerer Kontakt und ein verstaubter Drehregler. Mit Taschenmesser und etwas Arbeitserfahrung dauert es zwanzig Minuten, bis die Röhren wieder warm glimmen.',
      },
    ],
    choices: [
      {
        id: 'lindner_accept_pay',
        text: {
          en: 'Accept her grateful 5.00 DM-Ost for parts and time',
          de: 'Ihre dankbaren 5,00 DM-Ost für Mühe und Teile annehmen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          setFlags: { lindner_radio_fixed: true },
          moneyDelta: 5,
          transactionLabel: {
            en: 'Repaired Frau Lindner’s radio',
            de: 'Reparatur von Frau Lindners Radio',
          },
          updateCharacterState: {
            characterId: 'lindner',
            trustDelta: 12,
            addSharedInfo: ['fixed_lindner_radio'],
          },
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
      {
        id: 'lindner_refuse_pay',
        text: {
          en: 'Refuse the money—neighbors help neighbors',
          de: 'Das Geld ablehnen – Nachbarn helfen einander',
        },
        nextNodeId: 'daily_hub',
        effects: {
          setFlags: { lindner_radio_fixed: true },
          updateCharacterState: {
            characterId: 'lindner',
            trustDelta: 20,
            addSharedInfo: ['fixed_lindner_radio'],
          },
          officialAttentionDelta: -2,
          appendCharacterNote: {
            characterId: 'lindner',
            note: {
              en: 'Refused payment for fixing her radio. She now quietly tips you off whenever Herr Böttcher asks questions in the hallway.',
              de: 'Lehnte Geld für das Radio ab. Warnt dich nun im Stillen, sobald Herr Böttcher im Hausflur Fragen stellt.',
            },
          },
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  // =========================================================================
  // DIETER / WORKPLACE / WAKE EVENTS
  // =========================================================================
  work_day2: {
    id: 'work_day2',
    locationId: 'workshop',
    time: '08:15',
    timePeriod: 'morning',
    onEnterEffects: {
      markEventTriggered: 'ev_work_day2_dieter_klara',
    },
    paragraphs: (state) => {
      const missedYesterday = Boolean(state.storyFlags.stayed_home_day1);
      const intro = missedYesterday
        ? {
            en: 'Foreman Krause looks up sharply from his tea mug when you enter Hall 3. “Back on your feet, then?” he asks, glancing once at the roster before nodding toward the bench. Showing up today smoothed over your earlier absence.',
            de: 'Werkmeister Krause blickt scharf von seiner Teetasse auf, als du Halle 3 betrittst. „Wieder auf den Beinen?“, fragt er mit einem Blick auf die Liste und nickt dann zur Werkbank. Dein Erscheinen heute glättet die Lücke von gestern.',
          }
        : {
            en: 'The hall smells of solder flux and damp concrete. Because you have kept regular hours, Foreman Krause barely glances up from his clipboard before assigning you to rewind stator coils beside Dieter.',
            de: 'Die Halle riecht nach Kolophonium und feuchtem Beton. Da du deine Zeiten einhältst, schaut Werkmeister Krause kaum von seinem Klemmbrett auf und teilt dich neben Dieter zum Wickeln von Statorspulen ein.',
          };

      return [
        intro,
        {
          en: 'During the afternoon break, Dieter taps your forearm with a screwdriver handle. “Klara—an architecture student I know from Humboldt—is looking into old municipal plans around Mitte,” he says very quietly. “Not for slogans. Come by Zur Eckkneipe some evening, or stop by my room in Friedrichshain.”',
          de: 'In der Nachmittagspause tippt Dieter dir mit dem Griff eines Schraubendrehers an den Arm. „Klara – eine Architekturstudentin von der Humboldt-Uni – schaut sich alte Stadtpläne von Mitte an“, sagt er ganz leise. „Komm mal abends in die Eckkneipe oder besuch mich in Friedrichshain.“',
        },
        {
          en: 'When the five-thirty siren blows, you collect your 18.00 DM-Ost pay envelope and catch the tram back into Prenzlauer Berg.',
          de: 'Beim Sirenenzeichen um halb sechs holst du die 18,00 DM-Ost Lohntüte und fährst zurück nach Prenzlauer Berg.',
        },
      ];
    },
    choices: [
      {
        id: 'work_day2_continue',
        text: {
          en: 'Return home in the evening',
          de: 'Am Abend nach Hause zurückkehren',
        },
        nextNodeId: 'daily_hub',
        effects: {
          setPeriod: 'evening',
          setTime: '18:15',
          setLocation: 'apartment',
          setFlags: { dieter_mentioned_klara: true },
          addJournalEntries: ['dieter_utility_lead'],
        },
      },
    ],
  },

  work_event_krause_warning: {
    id: 'work_event_krause_warning',
    locationId: 'workshop',
    time: '08:20',
    timePeriod: 'morning',
    onEnterEffects: {
      markEventTriggered: 'ev_work_krause_warning',
    },
    paragraphs: [
      {
        en: 'Before the morning bell even fades, Foreman Krause beckons you into his glass-walled cubby beside the tool crib and shuts the door behind you. On his desk lies the attendance sheet with your name underlined twice in blue ink.',
        de: 'Noch bevor die Morgenglocke verklingt, winkt Werkmeister Krause dich in seine verglaste Meisterbude am Werkzeuglager und schließt die Tür. Auf dem Tisch liegt die Anwesenheitsliste mit deinem zweimal blau unterstrichenen Namen.',
      },
      {
        en: 'He is not shouting—which somehow makes it worse. “I cover for good mechanics when I can,” he says evenly, “but the factory union steward asked why a twenty-year-old with no doctor’s note missed shifts twice since the border went shut. Don’t make me answer for you a third time.”',
        de: 'Er schreit nicht – was es fast ernster macht. „Ich decke gute Leute, wo ich kann“, sagt er ruhig, „aber der BGL-Mann hat gefragt, warum ein Zwanzigjähriger ohne Krankenschein seit dem 13. zweimal gefehlt hat. Zwing mich nicht, ein drittes Mal für dich einzustehen.“',
      },
    ],
    choices: [
      {
        id: 'krause_warning_ack',
        text: {
          en: 'Nod steadily and put in a full shift at the bench',
          de: 'Ruhig nicken und den ganzen Tag sauber durcharbeiten',
        },
        nextNodeId: 'daily_hub',
        effects: {
          setPeriod: 'evening',
          setTime: '18:00',
          setLocation: 'apartment',
          appendCharacterNote: {
            characterId: 'krause',
            note: {
              en: 'Warned you privately about repeated absences drawing questions from the union steward.',
              de: 'Warnte dich unter vier Augen vor weiteren Fehlschichten wegen Rückfragen der Betriebsgewerkschaftsleitung.',
            },
          },
        },
      },
    ],
  },

  work_event_assembly: {
    id: 'work_event_assembly',
    locationId: 'workshop',
    time: '13:00',
    timePeriod: 'afternoon',
    onEnterEffects: {
      markEventTriggered: 'ev_work_factory_assembly',
    },
    paragraphs: [
      {
        en: 'At noon the machines in Hall 3 are switched off for a compulsory thirty-minute courtyard assembly. A district speaker stands on an overturned crate beneath a red banner praising the “anti-fascist protective barrier” and urging workers to sign a pledge against listening to Western radio.',
        de: 'Mittags werden die Maschinen in Halle 3 für eine halbstündige Betriebsversammlung im Hof abgeschaltet. Ein Bezirksredner steht auf einer Kiste unter einem roten Spruchband, lobt den „antifaschistischen Schutzwall“ und fordert die Belegschaft auf, keinen Westsender mehr zu hören.',
      },
      {
        en: 'Around you, fifty men stare silently at their boots, nodding only when the foreman claps. Afterward, work resumes as if nothing were said—save for the bitterness lingering in the air through five o’clock.',
        de: 'Ringsum starren fünfzig Männer schweigend auf ihre Arbeitsschuhe und klatschen erst, als der Meister beginnt. Danach läuft die Schicht weiter bis fünf Uhr, als wäre nichts gewesen.',
      },
    ],
    choices: [
      {
        id: 'assembly_done',
        text: {
          en: 'Finish the afternoon shift and head home (Evening)',
          de: 'Die Nachmittagsschicht beenden und heimfahren (Abend)',
        },
        nextNodeId: 'daily_hub',
        effects: {
          setPeriod: 'evening',
          setTime: '18:15',
          setLocation: 'apartment',
        },
      },
    ],
  },

  work_routine: {
    id: 'work_routine',
    locationId: 'workshop',
    time: '17:30',
    timePeriod: 'afternoon',
    onEnterEffects: {
      markEventTriggered: 'ev_work_routine_a',
    },
    paragraphs: [
      {
        en: 'Morning and afternoon pass in steady mechanical rhythm: stripping copper lacquer, testing voltage leads, signing off repair slips in Hall 3. Nobody speaks openly about the border anymore, though eyes lift briefly whenever a loudspeaker crackles overhead.',
        de: 'Morgen und Nachmittag vergehen in gleichmäßigem Handgriff: Kupferlack abziehen, Leitungen prüfen, Laufzettel abzeichnen in Halle 3. Niemand spricht mehr offen über die Grenze, doch bei jedem Knacken der Lautsprecher heben sich kurz die Blicke.',
      },
      {
        en: 'At five-thirty you wash up, collect your 18.00 DM-Ost pay envelope, and catch the tram north as evening settles over the rooftops.',
        de: 'Um halb sechs wäschst du dir die Hände, nimmst die Lohntüte mit 18,00 DM-Ost und fährst bei Einbruch der Dämmerung nach Norden.',
      },
    ],
    choices: [
      {
        id: 'work_routine_done',
        text: {
          en: 'Step off in Prenzlauer Berg (Evening)',
          de: 'In Prenzlauer Berg aussteigen (Abend)',
        },
        nextNodeId: 'daily_hub',
        effects: {
          setPeriod: 'evening',
          setTime: '18:15',
          setLocation: 'apartment',
        },
      },
    ],
  },

  work_routine_yard: {
    id: 'work_routine_yard',
    locationId: 'workshop',
    time: '17:30',
    timePeriod: 'afternoon',
    onEnterEffects: {
      markEventTriggered: 'ev_work_routine_b',
    },
    paragraphs: [
      {
        en: 'Today Krause sends you and two older fitters out to inspect junction boxes along the depot rail siding. The late-summer sun is warm on your shoulders, and for a few hours talking about copper shortages and football results feels almost like any ordinary August.',
        de: 'Heute schickt Krause dich mit zwei älteren Monteuren zur Prüfung der Schaltkästen am Anschlussgleis. Die Spätsommersonne wärmt den Rücken, und für ein paar Stunden fühlt sich das Gerede über Kupfermangel und Fußball fast wie ein ganz gewöhnlicher August an.',
      },
      {
        en: 'By dusk you sign off the depot log, pocket your 18.00 DM-Ost wage, and take the crowded tram home.',
        de: 'Bei Dämmerung zeichnest du das Schichtbuch ab, steckst die 18,00 DM-Ost Lohn ein und fährst mit der vollen Bahn heim.',
      },
    ],
    choices: [
      {
        id: 'work_yard_done',
        text: {
          en: 'Arrive back at Dunckerstraße (Evening)',
          de: 'Zurück in der Dunckerstraße ankommen (Abend)',
        },
        nextNodeId: 'daily_hub',
        effects: {
          setPeriod: 'evening',
          setTime: '18:15',
          setLocation: 'apartment',
        },
      },
    ],
  },

  // =========================================================================
  // WAKE / OVERNIGHT HISTORICAL & CONSEQUENCE EVENTS
  // =========================================================================
  event_sept1_rent: {
    id: 'event_sept1_rent',
    locationId: 'apartment',
    time: '07:15',
    timePeriod: 'morning',
    onEnterEffects: {
      markEventTriggered: 'ev_sept1_rent_due',
    },
    paragraphs: (state) => {
      const canAfford = state.money >= 32;
      return [
        {
          en: 'The first morning of September arrives cool and damp. At seven-fifteen, the caretaker’s wife knocks briskly to collect the monthly room rent—32.00 DM-Ost—holding the stamped green receipt book.',
          de: 'Der erste Septembermorgen ist kühl und feucht. Um Viertel nach sieben klopft die Hauswartsfrau für die Monatsmiete – 32,00 DM-Ost – mit dem grünen Quittungsbuch in der Hand.',
        },
        canAfford
          ? {
              en: 'You count out thirty-two Marks cleanly from your wallet. Keeping your rent current keeps your name out of neighborhood trouble.',
              de: 'Du zählst zweiunddreißig Mark ordentlich aus deiner Geldbörse ab. Pünktliche Miete erspart Ärger im Haus.',
            }
          : {
              en: 'Your wallet falls short of the full thirty-two Marks. Embarrassed, you hand over what you have and promise the rest after your next depot shifts—she mutters about overdue accounts and scribbles a reminder.',
              de: 'Deine Geldbörse reicht nicht ganz für die zweiunddreißig Mark. Verlegen gibst du, was du hast, und versprichst den Rest nach den nächsten Schichten.',
            },
      ];
    },
    choices: [
      {
        id: 'pay_sept_rent_full',
        text: {
          en: 'Pay the 32.00 DM-Ost September rent and take your stamped receipt',
          de: 'Die 32,00 DM-Ost Septembermiete bezahlen und die Quittung nehmen',
        },
        condition: { minMoney: 32 },
        nextNodeId: 'daily_hub',
        effects: {
          moneyDelta: -32,
          transactionLabel: {
            en: 'September apartment rent',
            de: 'Septembermiete Wohnung',
          },
          addJournalEntries: ['event_rent_paid'],
        },
      },
      {
        id: 'pay_sept_rent_partial',
        text: {
          en: 'Promise to settle the balance after your next work shifts',
          de: 'Versprechen, den Rest nach den nächsten Arbeitsschichten zu zahlen',
        },
        condition: { maxMoney: 31.99 },
        nextNodeId: 'daily_hub',
        effects: {
          behaviorTags: ['neighborConcerns'],
          setFlags: { rent_overdue: true },
        },
      },
    ],
  },

  event_authority_doorstep: {
    id: 'event_authority_doorstep',
    locationId: 'courtyard',
    time: '07:40',
    timePeriod: 'morning',
    onEnterEffects: {
      markEventTriggered: 'ev_authority_home_visit',
      unlockCharacters: ['boettcher'],
      addJournalEntries: ['warden_pattern', 'event_authority_visit'],
    },
    paragraphs: [
      {
        en: 'Before you have even finished lacing your boots, heavy footsteps stop outside your landing. Herr Böttcher stands in the corridor beside a uniformed Volkspolizei district officer holding a clipboard.',
        de: 'Noch bevor du die Schuhe zugebunden hast, halten schwere Schritte vor deiner Wohnungstür. Im Flur steht Herr Böttcher neben einem uniformierten Abschnittsbevollmächtigten der Volkspolizei.',
      },
      {
        en: '“Good morning, citizen {{playerName}},” the officer says briskly, checking your Personalausweis against the residency sheet. Repeated missed shifts and irregular hours have finally reached the district desk. Nothing is pinned on you yet—but your name is now written down in earnest.',
        de: '„Guten Morgen, Bürger {{playerName}}“, sagt der Beamte knapp und vergleicht deinen Personalausweis mit der Meldeliste. Wiederholte Fehlschichten und unregelmäßige Zeiten sind bis zum Revier gelangt. Noch liegt nichts gegen dich vor – aber dein Name steht nun ernsthaft auf dem Papier.',
      },
    ],
    dialogue: [
      {
        id: 'authority_doorstep_line',
        speaker: { en: 'Volkspolizei District Officer', de: 'Abschnittsbevollmächtigter' },
        text: {
          en: '“Your block warden reports irregular attendance since the border measures took effect. Keep your employment record clean, and report any visitors in the housebook.”',
          de: '„Ihr Hausbuchführer meldet unregelmäßige Arbeitszeiten seit Beginn der Sicherungsmaßnahmen. Halten Sie Ihren Arbeitsnachweis sauber und melden Sie jeden Besuch im Hausbuch.“',
        },
      },
    ],
    choices: [
      {
        id: 'authority_comply',
        text: {
          en: 'Keep your voice steady, thank them politely, and wait until they descend',
          de: 'Ruhig antworten, den Ausweis zurücknehmen und warten, bis sie gehen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          officialAttentionDelta: 4,
          setFlags: { authority_visited_home: true },
        },
      },
    ],
  },

  event_aug30_radio: {
    id: 'event_aug30_radio',
    locationId: 'apartment',
    time: '06:45',
    timePeriod: 'morning',
    onEnterEffects: {
      markEventTriggered: 'ev_aug30_radio_border',
      addJournalEntries: ['september_border_order'],
    },
    paragraphs: [
      {
        en: 'While heating water on the stove, the morning news bulletin from Berlin radio reads out tightened municipal ordinances: unauthorized loitering near sector boundary streets and bridges now carries severe administrative penalties.',
        de: 'Während du auf dem Herd Wasser erwärmst, verliest der Morgennachrichtendienst verschärfte städtische Anordnungen: Unbefugtes Aufhalten in unmittelbarer Nähe der Sektorengrenze und der Brücken wird ab sofort streng geahndet.',
      },
      {
        en: 'Even through the wall, the kitchen feels a little smaller than it did three days ago.',
        de: 'Die Küche wirkt an diesem Morgen ein wenig enger als noch vor drei Tagen.',
      },
    ],
    choices: [
      {
        id: 'aug30_radio_continue',
        text: {
          en: 'Turn down the radio and plan your morning',
          de: 'Das Radio leiser drehen und den Morgen beginnen',
        },
        nextNodeId: 'daily_hub',
      },
    ],
  },

  event_morning_letter_arrival: {
    id: 'event_morning_letter_arrival',
    locationId: 'apartment',
    time: '07:05',
    timePeriod: 'morning',
    onEnterEffects: {
      setFlags: { unread_mail_arrived: false },
    },
    paragraphs: [
      {
        en: 'Downstairs by the wooden letterboxes, an unstamped slip or relayed parcel from Potsdam sits waiting for you with Anna’s familiar slanted handwriting inside. You slip it into your coat pocket before Herr Böttcher steps out into the corridor and read it once you are back behind your own locked door.',
        de: 'Unten bei den Briefkästen liegt ein über Potsdam weitergereichter Brief mit Annas vertrauter schräger Handschrift. Du steckst ihn rasch ein, bevor Herr Böttcher in den Flur tritt, und liest ihn erst hinter deiner eigenen verschlossenen Tür.',
      },
      {
        en: 'The full letter is now archived in your Dossier under Correspondence.',
        de: 'Der vollständige Brief liegt nun in deiner Akte unter „Briefwechsel“.',
      },
    ],
    choices: [
      {
        id: 'morning_letter_ok',
        text: {
          en: 'Tuck the letter safely away and start the morning',
          de: 'Den Brief sicher verwahren und den Morgen beginnen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          relationshipDelta: 4,
        },
      },
    ],
  },

  event_delayed_mail_misunderstanding: {
    id: 'event_delayed_mail_misunderstanding',
    locationId: 'apartment',
    time: '07:10',
    timePeriod: 'morning',
    onEnterEffects: {
      markEventTriggered: 'ev_delayed_mail_misunderstanding',
      unlockLetters: ['anna_misunderstanding_delay'],
      addJournalEntries: ['correspondence_delay'],
      setFlags: { received_delay_misunderstanding: true },
      annaClosenessDelta: -3,
    },
    paragraphs: [
      {
        en: 'In the stairwell letterbox rests a folded envelope from Charlottenburg with a smudged Potsdam postmark—dated days earlier. When you tear it open upstairs, you see Anna has been worrying through days of postal silence, wondering whether you fell ill or whether the East Berlin post stopped personal letters altogether.',
        de: 'Im Briefkasten liegt ein gefalteter Umschlag aus Charlottenburg mit verwischtem Potsdamer Stempel von vor mehreren Tagen. Oben liest du, dass Anna sich wegen des tagelangen Schweigens gesorgt hat – ob du krank geworden seist oder gar keine Briefe mehr durchkämen.',
      },
      {
        en: 'The silence was only a sorting delay—yet it reminds you how quickly distance magnifies small silences.',
        de: 'Das Schweigen lag nur an der langsamen Post – doch du spürst, wie rasch die Trennung jede Verzögerung schwerer macht.',
      },
    ],
    choices: [
      {
        id: 'delay_promise_write',
        text: {
          en: 'Make a mental note to write back as soon as you have an hour at home',
          de: 'Dir fest vornehmen, noch heute zu antworten, sobald du zu Hause bist',
        },
        nextNodeId: 'daily_hub',
        effects: {
          setFlags: { promised_reassuring_reply: true },
        },
      },
    ],
  },

  event_anniversary_sept: {
    id: 'event_anniversary_sept',
    locationId: 'apartment',
    time: '06:40',
    timePeriod: 'morning',
    onEnterEffects: {
      markEventTriggered: 'ev_anniversary_sept_memory',
      unlockMemories: ['mem_anniversary_sept'],
      annaClosenessDelta: 4,
    },
    paragraphs: (state) => {
      const strongBond = state.annaProfile.closeness >= 80;
      return [
        {
          en: 'Waking to the cool September air, it strikes you suddenly that two full years have passed since that rainy afternoon on the timber pier in Köpenick—two years of shared trams, books marked with tickets, and ordinary Sundays.',
          de: 'Beim Aufwachen in der kühlen Septemberluft fällt dir plötzlich ein, dass nun genau zwei Jahre vergangen sind seit jenem verregneten Nachmittag am Steg in Köpenick – zwei Jahre gemeinsamer Wege und Sonntage.',
        },
        strongBond
          ? {
              en: 'Despite the wire and checkpoints dividing the city, the letters and memories between you feel unbroken—a quiet certainty you carry into the day.',
              de: 'Trotz Stacheldraht und Kontrollen durch die Stadt fühlt sich das Band zwischen euch durch Briefe und Erinnerungen ungebrochen fest an.',
            }
          : {
              en: 'The distance hurts sharper on an anniversary morning, yet remembering where it began steadies your resolve not to let the separation become permanent.',
              de: 'An einem Jahrestag schmerzt die Trennung besonders, doch die Erinnerung an den Anfang stärkt deinen Entschluss, nicht nachzulassen.',
            },
      ];
    },
    choices: [
      {
        id: 'anniversary_continue',
        text: {
          en: 'Dress for the morning and begin the day',
          de: 'Dich anziehen und den Tag beginnen',
        },
        nextNodeId: 'daily_hub',
      },
    ],
  },

  morning_wake_transition: {
    id: 'morning_wake_transition',
    locationId: 'apartment',
    time: '06:30',
    timePeriod: 'morning',
    paragraphs: (state) => {
      const dateShort = formatShortDate(state.currentDate, state.language);
      return [
        {
          en: `The alarm rings in the grey stillness of ${dateShort}. Your eyes open before the bell finishes its second rattle. For a fraction of a second you glance toward the bedside chair where Anna used to drape her cardigan, before memory catches up with the morning.`,
          de: `Der Wecker läutet in der grauen Stille des ${dateShort}. Deine Augen öffnen sich, noch bevor das zweite Rasseln verstummt. Für einen Augenblick blickst du zum Stuhl neben dem Bett, auf dem sonst Annas Strickjacke lag, ehe die Erinnerung den Morgen einholt.`,
        },
      ];
    },
    choices: [
      {
        id: 'wake_to_hub',
        text: {
          en: 'Get dressed and begin the morning',
          de: 'Anziehen und den Morgen beginnen',
        },
        nextNodeId: 'daily_hub',
      },
    ],
  },

  // =========================================================================
  // AFTERNOON ERRANDS & BORDER WALK
  // =========================================================================
  activity_post_office: {
    id: 'activity_post_office',
    locationId: 'post_office',
    time: '14:25',
    timePeriod: 'afternoon',
    onEnterEffects: {
      addJournalEntries: ['postal_scrutiny'],
    },
    paragraphs: [
      {
        en: 'The post office counter hall smells of damp glue and wet wool coats. A sign beside the West-sector mail slot warns of “unavoidable sorting delays due to protective security measures.” Next door at the state Konsum grocery, fresh rye loaves and a small shelf of roast coffee are stacked behind the clerk.',
        de: 'Die Schalterhalle des Postamts riecht nach feuchtem Briefmarkenkleber und nassen Mänteln. Neben dem Kasten für Westsendungen hängt ein Schild über „unvermeidliche Laufzeitverzögerungen“. Nebenan im Konsum liegen frische Roggenbrote und einige Päckchen Bohnenkaffee im Regal.',
      },
    ],
    choices: [
      {
        id: 'buy_stationery',
        text: {
          en: 'Buy air-mail paper and stamps (3.50 DM-Ost)',
          de: 'Briefpapier und Marken kaufen (3,50 DM-Ost)',
        },
        condition: { minMoney: 3.5, lacksInventory: ['stationery'] },
        nextNodeId: 'daily_hub',
        effects: {
          moneyDelta: -3.5,
          transactionLabel: {
            en: 'Post office stationery & stamps',
            de: 'Briefpapier & Briefmarken',
          },
          addInventory: ['stationery'],
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
      {
        id: 'buy_groceries',
        text: {
          en: 'Buy bread and sausage for the week (4.20 DM-Ost)',
          de: 'Brot und Wurst für die Woche kaufen (4,20 DM-Ost)',
        },
        condition: { minMoney: 4.2, lacksInventory: ['groceries_parcel'] },
        nextNodeId: 'daily_hub',
        effects: {
          moneyDelta: -4.2,
          transactionLabel: {
            en: 'Konsum groceries (rye loaf & sausage)',
            de: 'Konsum Einkauf (Roggenbrot & Wurst)',
          },
          addInventory: ['groceries_parcel'],
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
      {
        id: 'buy_coffee',
        text: {
          en: 'Buy a quarter-pound of real roast coffee (6.00 DM-Ost)',
          de: 'Ein Viertelpfund echten Bohnenkaffee kaufen (6,00 DM-Ost)',
        },
        condition: { minMoney: 6, lacksInventory: ['kaffee_pack'] },
        nextNodeId: 'daily_hub',
        effects: {
          moneyDelta: -6,
          transactionLabel: {
            en: 'Quarter-pound roast coffee',
            de: 'Viertelpfund Röstkaffee',
          },
          addInventory: ['kaffee_pack'],
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
      {
        id: 'leave_post_empty',
        text: {
          en: 'Pick up nothing today and walk back home',
          de: 'Heute nichts kaufen und zurückgehen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_bernauer: {
    id: 'activity_bernauer',
    locationId: 'border_bernauer',
    time: '15:40',
    timePeriod: 'afternoon',
    onEnterEffects: {
      addJournalEntries: ['bernauer_walling'],
    },
    paragraphs: [
      {
        en: 'Two blocks before Bernauer Straße, pedestrian traffic thins out and uniform caps appear at every corner. Down the street, masons in grey overalls are laying fresh cinderblocks across ground-floor shopfronts and tenement doorways while border police stand with slung carbines.',
        de: 'Zwei Querstraßen vor der Bernauer Straße lichten sich die Passanten, und an jeder Ecke stehen Dienstmützen. Weiter vorn setzen Maurer in grauen Overalls frische Hohlblocksteine vor Schaufenster und Hauseingänge, bewacht von Grenzpolizisten mit geschulterten Karabinern.',
      },
      {
        en: 'Across the narrow strip of pavement—already West Berlin—a small crowd stands silently by a parked West German police van, staring up at upper-story curtains. You realize why Anna begged you not to come here.',
        de: 'Auf dem schmalen Gehweg gegenüber – bereits West-Berlin – steht eine kleine Menschenmenge schweigend neben einem West-Berliner Polizeiwagen und blickt hinauf zu den Gardinen der oberen Stockwerke. Du begreifst, warum Anna dich bat, nicht hierherzukommen.',
      },
    ],
    choices: [
      {
        id: 'bernauer_turn_back',
        text: {
          en: 'Memorize what you saw and turn calmly into a side street',
          de: 'Das Gesehene einprägen und ruhig in eine Seitenstraße abbiegen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          advancePeriod: true,
          setLocation: 'apartment',
          setFlags: { walked_near_bernauer: true },
          resolvePromise: { id: 'promise_stay_steady', status: 'broken' },
          annaTrustDelta: -2,
          escapePrepDelta: 8,
          setEscapeRoute: 'border_gap',
        },
      },
    ],
  },

  // =========================================================================
  // VISITING DIETER & KLARA
  // =========================================================================
  activity_visit_dieter: {
    id: 'activity_visit_dieter',
    locationId: 'dieter_flat',
    time: '15:15',
    timePeriod: 'afternoon',
    onEnterEffects: {
      markEventTriggered: 'ev_dieter_first_visit',
      unlockCharacters: ['klara'],
      addJournalEntries: ['dieter_utility_lead', 'klara_forged_lead'],
    },
    paragraphs: [
      {
        en: 'Dieter’s narrow third-floor room in Friedrichshain is cluttered with radio tubes, coiled copper wire, and two steaming enamel mugs of malt coffee. Sitting on his radiator is Klara Hoffmann, a slender architecture student with ink-stained fingers and a rolled blueprint tube across her knees.',
        de: 'Dieters schmales Zimmer im dritten Stock in Friedrichshain ist voller Radioröhren, Kupferdrahtrollen und zweier dampfender Emailletassen mit Malzkaffee. Auf der Heizung sitzt Klara Hoffmann, eine schlanke Architekturstudentin mit tintenfleckigen Fingern und einer Zeichenrolle auf den Knien.',
      },
      {
        en: 'When Dieter shuts the door and turns a folk record onto the turntable to blur voices through the wall, Klara unrolls an old municipal utility blueprint—and next to it, places a torn matchbook.',
        de: 'Als Dieter die Tür schließt und eine Schallplatte auflegt, um die Stimmen durch die Wand zu überdecken, rollt Klara einen alten städtischen Versorgungsplan aus – und legt daneben ein abgerissenes Streichholzbriefchen.',
      },
    ],
    dialogue: [
      {
        id: 'dieter_klara_intro',
        speaker: { en: 'Klara Hoffmann', de: 'Klara Hoffmann' },
        text: {
          en: '“Dieter says you don’t talk carelessly. Right now there are only two real paths worth studying: beneath the street through old drainage conduits, or through borrowed transit papers. Neither is safe. Which are you willing to look into?”',
          de: '„Dieter sagt, du redest nicht leichtfertig. Im Moment gibt es nur zwei ernsthafte Spuren: unter der Straße durch alte Versorgungsschächte – oder über Transitpapiere. Keines davon ist sicher. Was willst du dir genauer ansehen?“',
        },
      },
    ],
    choices: [
      {
        id: 'choose_conduit_lead',
        text: {
          en: 'Study the drainage conduit blueprints with Dieter and Klara',
          de: 'Die Pläne der Entwässerungsschächte mit Dieter und Klara studieren',
        },
        nextNodeId: 'daily_hub',
        effects: {
          setFlags: { met_klara: true },
          setEscapeRoute: 'sewer_conduit',
          escapePrepDelta: 22,
          addInventory: ['conduit_sketch'],
          behaviorTags: ['suspiciousContacts'],
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
      {
        id: 'choose_papers_lead',
        text: {
          en: 'Take the bookbinder’s matchbook address for transit documents',
          de: 'Die Adresse des Buchbinders für Transitpapiere entgegennehmen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          setFlags: { met_klara: true },
          setEscapeRoute: 'forged_papers',
          escapePrepDelta: 22,
          addInventory: ['courier_address'],
          behaviorTags: ['suspiciousContacts'],
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_dieter_cautious: {
    id: 'activity_dieter_cautious',
    locationId: 'dieter_flat',
    time: '15:15',
    timePeriod: 'afternoon',
    onEnterEffects: {
      markEventTriggered: 'ev_dieter_cautious_visit',
    },
    paragraphs: [
      {
        en: 'Dieter opens his door quickly and pulls you inside, glancing down the staircase before latching it. He pours two mugs of chicory coffee, yet he sits alone—nobody else is in the room today.',
        de: 'Dieter öffnet die Tür rasch, zieht dich herein und wirft einen Blick ins Treppenhaus, bevor er verriegelt. Er schenkt zwei Tassen Malzkaffee ein, doch heute ist sonst niemand im Zimmer.',
      },
      {
        en: '“Someone at the depot heard your block warden has been asking questions,” Dieter murmurs, keeping his voice flat. “I told Klara to stay away for a few days. Keep your shifts regular until things cool down.”',
        de: '„Im Werk hieß es, dein Hausbuchführer hätte neulich Fragen gestellt“, murmelt Dieter leise. „Ich habe Klara gesagt, sie soll ein paar Tage wegbleiben. Halt deine Schichten sauber, bis Gras darüber wächst.“',
      },
    ],
    choices: [
      {
        id: 'dieter_cautious_leave',
        text: {
          en: 'Finish your coffee quietly and head home',
          de: 'Den Kaffee still austrinken und heimfahren',
        },
        nextNodeId: 'daily_hub',
        effects: {
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_dieter_followup: {
    id: 'activity_dieter_followup',
    locationId: 'dieter_flat',
    time: '15:20',
    timePeriod: 'afternoon',
    paragraphs: (state) => {
      const visitedByPolice = Boolean(state.storyFlags.authority_visited_home);
      return [
        visitedByPolice
          ? {
              en: 'Dieter checks the hallway twice before letting you in, though he still pours two mugs of hot malt coffee. “Heard the police stopped by Dunckerstraße,” he says quietly. “Sit down a minute—let’s keep our voices low.”',
              de: 'Dieter schaut zweimal in den Flur, bevor er dich einlässt, schenkt aber zwei Tassen heißen Malzkaffee ein. „Ich habe gehört, in der Dunckerstraße war Besuch vom Revier“, sagt er leise. „Setz dich kurz.“',
            }
          : {
              en: 'Dieter clears his workbench of radio tubes and brews malt coffee while you sit on the edge of the narrow sofa. Outside, an empty S-Bahn train clatters past the Friedrichshain viaduct.',
              de: 'Dieter räumt Radioröhren von der Werkbank und kocht Malzkaffee, während du auf der schmalen Couch sitzt. Draußen rattert ein leerer S-Bahn-Zug über das Viadukt.',
            },
      ];
    },
    choices: [
      {
        id: 'dieter_ask_anna_opinion',
        text: {
          en: 'Ask Dieter whether he thinks the border might reopen before winter',
          de: 'Dieter fragen, ob er glaubt, dass die Grenze vor dem Winter wieder aufgeht',
        },
        nextNodeId: 'activity_dieter_followup_reply',
        effects: {
          setFlags: { dieter_last_topic: 'border' },
          updateCharacterState: {
            characterId: 'dieter',
            trustDelta: 3,
          },
        },
      },
      {
        id: 'dieter_ask_klara_notes',
        text: {
          en: 'Ask quietly about Klara’s street observations around Mitte',
          de: 'Leise nach Klaras Beobachtungen rund um Mitte fragen',
        },
        condition: { hasFlags: { met_klara: true } },
        nextNodeId: 'activity_dieter_followup_reply',
        effects: {
          setFlags: { dieter_last_topic: 'klara' },
          escapePrepDelta: 8,
          updateCharacterState: {
            characterId: 'dieter',
            trustDelta: 3,
          },
        },
      },
      {
        id: 'dieter_ask_depot_talk',
        text: {
          en: 'Talk about foreman Krause and how things look at the Treptow depot',
          de: 'Über Meister Krause und die Stimmung im Werk Treptow sprechen',
        },
        nextNodeId: 'activity_dieter_followup_reply',
        effects: {
          setFlags: { dieter_last_topic: 'depot' },
          updateCharacterState: {
            characterId: 'dieter',
            trustDelta: 3,
          },
        },
      },
    ],
  },

  activity_dieter_followup_reply: {
    id: 'activity_dieter_followup_reply',
    locationId: 'dieter_flat',
    paragraphs: (state) => {
      if (state.storyFlags.dieter_last_topic === 'border') {
        return [
          {
            en: 'Dieter stares into his coffee mug for a long moment before answering. “In ’53 people thought things would change in a week too. Now they’re pouring mortar between bricks, {{playerName}}. Write to Anna, keep your papers in order, and don’t wait passively for Bonn or Moscow to hand your life back.”',
            de: 'Dieter starrt lange in seine Tasse. „53 dachten auch alle, es dauert nur eine Woche. Jetzt mischen sie Zement für die Steine, {{playerName}}. Schreib Anna, halt deine Papiere sauber, und verlass dich nicht darauf, dass andere die Straße wieder aufmachen.“',
          },
        ];
      }
      if (state.storyFlags.dieter_last_topic === 'klara') {
        return [
          {
            en: 'Dieter lowers his voice to a murmur. “Street crews are welding down manhole covers near Friedrichstraße, so Klara says anyone counting on old plans has to check things in person first—and never carry sketches through Alexanderplatz.”',
            de: 'Dieter senkt die Stimme fast zum Flüstern. „An der Friedrichstraße schweißen Trupps Schachtdeckel zu. Klara meint, wer alten Plänen traut, muss zuerst selbst nachsehen – und nie Skizzen über den Alexanderplatz tragen.“',
          },
        ];
      }
      return [
        {
          en: '“Krause barked at two apprentices this morning, then went back to his tea,” Dieter says with a dry shrug. “As long as our switchboard quota is finished by Friday, he leaves our bench alone. Just don’t give him an excuse.”',
          de: '„Krause hat heute früh zwei Lehrlinge angefahren und danach seinen Tee getrunken“, sagt Dieter achselzuckend. „Solange unsere Schaltkästen am Freitag fertig sind, lässt er uns in Ruhe. Gib ihm nur keinen Anlass.“',
        },
      ];
    },
    choices: [
      {
        id: 'dieter_followup_done',
        text: {
          en: 'Thank Dieter and head back to Prenzlauer Berg',
          de: 'Dieter danken und nach Prenzlauer Berg zurückkehren',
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
  // WRITING LETTERS TO ANNA (DELAYED REPLIES + RELATIONSHIP)
  // =========================================================================
  activity_write_letter: {
    id: 'activity_write_letter',
    locationId: 'apartment',
    paragraphs: (state) => [
      {
        en: 'You clear the corner of the kitchen table, uncap your fountain pen, and smooth a thin sheet of paper. Anna is less than five kilometers away across the rooftops, yet every word must survive postal scrutiny and days in sorting sacks.',
        de: 'Du räumst eine Ecke des Küchentischs frei, schraubst den Füllfederhalter auf und streichst ein dünnes Blatt glatt. Anna ist über die Dächer hinweg keine fünf Kilometer entfernt, doch jedes Wort muss Kontrolle und tagelange Postwege überstehen.',
      },
      state.pendingLetters.length > 0
        ? {
            en: 'You are still waiting for an earlier reply to make its way back through the post—letters across Berlin take days.',
            de: 'Du wartest noch auf Antwort auf einen früheren Brief – Briefe durch die geteilte Stadt brauchen mehrere Tage.',
          }
        : {
            en: 'What will you write to Anna today?',
            de: 'Worüber möchtest du Anna heute schreiben?',
          },
    ],
    choices: [
      {
        id: 'write_careful_letter',
        text: {
          en: 'Tell Anna gently about daily life, weather, and work (unremarkable to inspectors)',
          de: 'Behutsam über Alltag, Wetter und Arbeit schreiben (unverdächtig)',
        },
        condition: {
          notFlags: ['letter_written_careful'],
        },
        nextNodeId: 'daily_hub',
        effects: {
          setFlags: { wrote_letter_today: true, letter_written_careful: true },
          annaClosenessDelta: 5,
          annaTrustDelta: 3,
          unlockLetters: ['player_draft_careful'],
          scheduleLetter: {
            letterId: 'anna_aug29_relay',
            delayDays: 2,
          },
          removeInventory: ['stationery'],
          advancePeriod: true,
        },
      },
      {
        id: 'write_ask_west_letter',
        text: {
          en: 'Ask how Anna is managing in Charlottenburg and whether she has warm things',
          de: 'Fragen, wie Anna in Charlottenburg zurechtkommt und ob sie warme Sachen hat',
        },
        condition: {
          notFlags: ['letter_written_ask_west'],
        },
        nextNodeId: 'daily_hub',
        effects: {
          setFlags: { wrote_letter_today: true, letter_written_ask_west: true },
          annaClosenessDelta: 5,
          annaTrustDelta: 4,
          unlockLetters: ['player_letter_ask_west'],
          scheduleLetter: {
            letterId: 'anna_sep_charlottenburg',
            delayDays: 3,
          },
          removeInventory: ['stationery'],
          advancePeriod: true,
        },
      },
      {
        id: 'write_memories_letter',
        text: {
          en: 'Remember Köpenick, Müggelsee cherries, and pass along news from Sabine',
          de: 'An Köpenick und Müggelsee erinnern und Grüße von Sabine ausrichten',
        },
        condition: {
          notFlags: ['letter_written_memories'],
        },
        nextNodeId: 'daily_hub',
        effects: {
          setFlags: { wrote_letter_today: true, letter_written_memories: true },
          annaClosenessDelta: 6,
          annaTrustDelta: 3,
          unlockMemories: ['mem_mueggelsee_photo'],
          unlockLetters: ['player_letter_memories'],
          scheduleLetter: {
            letterId: 'anna_sep_charlottenburg',
            delayDays: 3,
          },
          removeInventory: ['stationery'],
          advancePeriod: true,
        },
      },
      {
        id: 'write_honest_letter',
        text: {
          en: 'Write honestly about the quiet evenings, Böttcher, and keeping your head clear',
          de: 'Ehrlich über die stillen Abende, Böttcher und deine Vorsicht schreiben',
        },
        condition: {
          notFlags: ['letter_written_honest'],
        },
        nextNodeId: 'daily_hub',
        effects: {
          setFlags: { wrote_letter_today: true, letter_written_honest: true },
          setAnnaFlags: { told_anna_honestly: true },
          annaClosenessDelta: 5,
          annaTrustDelta: 6,
          resolvePromise: { id: 'promise_stay_steady', status: 'kept' },
          unlockLetters: ['player_letter_honest'],
          scheduleLetter: {
            letterId: 'anna_worried_bernauer',
            delayDays: 2,
          },
          removeInventory: ['stationery'],
          advancePeriod: true,
        },
      },
      {
        id: 'write_hopes_letter',
        text: {
          en: 'Share hopes for the future—holding on to your summer plans together',
          de: 'Über Hoffnungen für die Zukunft schreiben – eure alten Sommerpläne festhalten',
        },
        condition: {
          notFlags: ['letter_written_hopes'],
        },
        nextNodeId: 'daily_hub',
        effects: {
          setFlags: { wrote_letter_today: true, letter_written_hopes: true },
          annaClosenessDelta: 6,
          annaTrustDelta: 4,
          unlockLetters: ['player_letter_hopes'],
          scheduleLetter: {
            letterId: 'anna_hopes_future',
            delayDays: 3,
          },
          removeInventory: ['stationery'],
          advancePeriod: true,
        },
      },
      {
        id: 'write_direct_letter',
        text: {
          en: 'Write urgently about the wall and promise you are searching for a way through',
          de: 'Dringlich über die Mauer schreiben und versprechen, dass du einen Weg suchst',
        },
        condition: {
          notFlags: ['letter_written_direct'],
        },
        nextNodeId: 'daily_hub',
        effects: {
          setFlags: { wrote_letter_today: true, letter_written_direct: true },
          annaClosenessDelta: 5,
          annaTrustDelta: -2,
          behaviorTags: ['unusualMailCount'],
          unlockLetters: ['player_draft_direct'],
          scheduleLetter: {
            letterId: 'anna_aug29_relay',
            delayDays: 2,
          },
          removeInventory: ['stationery'],
          advancePeriod: true,
        },
      },
      {
        id: 'write_short_note_back',
        text: {
          en: 'Send a brief reassuring postcard with everyday news',
          de: 'Eine kurze beruhigende Postkarte mit Alltagsgrüßen schicken',
        },
        condition: {
          custom: (s) =>
            Boolean(
              s.storyFlags.promised_reassuring_reply ||
                (s.storyFlags.letter_written_careful &&
                  s.storyFlags.letter_written_memories)
            ),
        },
        nextNodeId: 'daily_hub',
        effects: {
          setFlags: { wrote_letter_today: true, promised_reassuring_reply: false },
          annaClosenessDelta: 3,
          annaTrustDelta: 2,
          unlockLetters: ['player_postcard_reassure'],
          removeInventory: ['stationery'],
          advancePeriod: true,
        },
      },
      {
        id: 'write_high_wire_letter',
        text: {
          en: 'Write directly via Aunt Hannelore asking Anna honestly about the High Wire',
          de: 'Offen über Tante Hannelore schreiben und Anna zum Drahtseilakt befragen',
        },
        hint: {
          en: 'Hand-carried relay · Only moves forward if Anna herself agrees',
          de: 'Vertrauensbote · Kommt nur zustande, wenn Anna selbst zustimmt',
        },
        condition: {
          hasFlags: { met_hannelore: true },
          notFlags: ['letter_written_high_wire'],
          minAnnaTrust: 82,
        },
        nextNodeId: 'daily_hub',
        effects: {
          setFlags: { wrote_letter_today: true, letter_written_high_wire: true },
          unlockLetters: ['player_letter_high_wire'],
          scheduleLetter: {
            letterId: 'anna_high_wire_reply',
            delayDays: 3,
          },
          updateRoute: {
            routeId: 'high_wire',
            discovered: true,
            addEvent: 'wrote_anna_high_wire',
          },
          advancePeriod: true,
        },
      },
      {
        id: 'write_cancel',
        text: {
          en: 'Cap the pen for now',
          de: 'Den Füller wieder zuschrauben',
        },
        nextNodeId: 'apartment_stay_home',
      },
    ],
  },

  activity_study_escape: {
    id: 'activity_study_escape',
    locationId: 'apartment',
    paragraphs: [
      {
        en: 'With the kitchen door bolted, you spread out the 1960 transit map and whatever notes you have gathered, studying street distances and patrol schedules until dusk.',
        de: 'Bei verriegelter Küchentür breitest du den Nahverkehrsplan von 1960 und deine Notizen aus und prägst dir Straßenabstände und Zeiten bis zur Dämmerung ein.',
      },
    ],
    choices: [
      {
        id: 'study_done',
        text: {
          en: 'Put the papers safely away',
          de: 'Die Papiere wieder sicher weglegen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          escapePrepDelta: 10,
          advancePeriod: true,
        },
      },
    ],
  },

  // =========================================================================
  // PUB SCENES (ORDINARY SOCIAL INTERACTIONS + DISCOVERIES)
  // =========================================================================
  activity_pub_otto: {
    id: 'activity_pub_otto',
    locationId: 'pub',
    time: '19:40',
    timePeriod: 'evening',
    onEnterEffects: {
      markEventTriggered: 'ev_pub_otto_stories',
      unlockCharacters: ['otto'],
      setFlags: { met_otto: true },
    },
    paragraphs: [
      {
        en: 'By the fogged front window of Zur Eckkneipe sits an older man in a buttoned cardigan with silver tramways pins on his lapel—Otto Wendt, retired after nearly four decades driving Berlin streetcars. He taps the empty bench across from his beer glass.',
        de: 'Am beschlagenen Vorderfenster der Eckkneipe sitzt ein älterer Mann in einer geknöpften Strickjacke mit alten BVG-Ansteckern am Revers – Otto Wendt, seit zwei Jahren im Ruhestand nach fast vierzig Jahren als Straßenbahnfahrer. Er klopft auf die leere Bank gegenüber.',
      },
    ],
    dialogue: [
      {
        id: 'pub_otto_greet',
        speaker: { en: 'Otto Wendt', de: 'Otto Wendt' },
        text: {
          en: '“Sit down, lad. Every young face in here tonight looks like they’re carrying the whole district on their shoulders. Order a beer or deal a hand—I’m not letting anyone drink alone at my table.”',
          de: '„Setz dich, Junge. Jedes junge Gesicht sieht heute Abend aus, als trüge es den ganzen Bezirk auf den Schultern. Bestell ein Bier oder gib Karten – an meinem Tisch trinkt niemand allein.“',
        },
      },
    ],
    choices: [
      {
        id: 'otto_ask_trams',
        text: {
          en: 'Ask Otto about the old tram lines that used to run straight across Mitte',
          de: 'Otto nach den alten Straßenbahnlinien quer durch Mitte fragen',
        },
        nextNodeId: 'activity_pub_otto_reply',
        effects: {
          setFlags: { otto_topic: 'trams' },
          updateCharacterState: {
            characterId: 'otto',
            trustDelta: 8,
            addSharedInfo: ['otto_tram_memories'],
          },
          appendCharacterNote: {
            characterId: 'otto',
            note: {
              en: 'Remembers every pre-war tram junction from Prenzlauer Berg through Mitte before the lines were severed.',
              de: 'Erinnert sich an jede alte Straßenbahnkreuzung von Prenzlauer Berg bis Mitte vor der Teilung.',
            },
          },
        },
      },
      {
        id: 'otto_ask_berlin',
        text: {
          en: 'Ask how older Berliners are taking the new border measures',
          de: 'Fragen, wie ältere Berliner die neuen Absperrungen aufnehmen',
        },
        nextNodeId: 'activity_pub_otto_reply',
        effects: {
          setFlags: { otto_topic: 'berlin' },
          updateCharacterState: {
            characterId: 'otto',
            trustDelta: 6,
            addSharedInfo: ['otto_wartime_perspective'],
          },
        },
      },
      {
        id: 'otto_play_skat',
        text: {
          en: 'Just ask him to deal a quiet game of Skat and forget the week for an hour',
          de: 'Ihn bitten, einfach eine ruhige Runde Skat zu geben',
        },
        nextNodeId: 'activity_pub_otto_reply',
        effects: {
          setFlags: { otto_topic: 'skat' },
          updateCharacterState: {
            characterId: 'otto',
            trustDelta: 10,
          },
          appendCharacterNote: {
            characterId: 'otto',
            note: {
              en: 'Enjoys your company at Skat. Keeps conversation light and has no connection to anyone at the depot.',
              de: 'Schätzt deine Gesellschaft beim Skat. Weiß nichts von deinem Werk oder privaten Sorgen.',
            },
          },
        },
      },
    ],
  },

  activity_pub_otto_reply: {
    id: 'activity_pub_otto_reply',
    locationId: 'pub',
    paragraphs: (state) => {
      if (state.storyFlags.otto_topic === 'trams') {
        return [
          {
            en: 'Otto leans in cheerfully, tracing invisible rails across the scarred tabletop with one thick finger. “Line 4 down Schönhauser, straight through Weinmeisterstraße and out toward Wedding—we knew every curve by the rattle in the floorboards. Now they turn the cars around three streets short and sweep the switches clean.”',
            de: 'Otto beugt sich vergnügt vor und zeichnet mit dem Finger unsichtbare Gleise auf den Tisch. „Linie 4 die Schönhauser hinab, durch die Weinmeisterstraße Richtung Wedding – jede Kurve kannte man am Klappern der Dielen. Jetzt wenden sie drei Straßen vorher.“',
          },
        ];
      }
      if (state.storyFlags.otto_topic === 'berlin') {
        return [
          {
            en: 'Otto takes a slow sip of beer and shakes his head. “I drove through ’45 when half the streets were rubble and nobody thought a tram would ring again. Don’t rush into walls with your bare forehead, son. Watch, listen, and wait for sense—or at least keep your boots dry.”',
            de: 'Otto nimmt einen ruhigen Schluck und schüttelt den Kopf. „Ich bin noch 45 durch Trümmer gefahren, als niemand mehr an eine Bahn glaubte. Renn nicht mit dem Kopf durch Mauern, Junge. Schau zu, hör hin und bewahr einen klaren Kopf.“',
          },
        ];
      }
      return [
        {
          en: 'Otto snaps the worn deck onto the felt mat with a practiced grin. For ninety minutes the jukebox hums, beer coasters soak up condensation, and old Otto cheerfully takes thirty Pfennigs off you with a grand without jacks before clapping your shoulder.',
          de: 'Otto schnippt das abgegriffene Skatblatt über die Filzdecke. Neunzig Minuten lang summt die Musikbox, Bierdeckel saugen Tropfen auf, und Otto knöpft dir lachend dreißig Pfennig ab, bevor er dir freundschaftlich auf die Schulter klopft.',
        },
      ];
    },
    choices: [
      {
        id: 'pub_otto_home',
        text: {
          en: 'Say goodnight to Otto and head back to Dunckerstraße',
          de: 'Otto gute Nacht wünschen und zur Dunckerstraße heimgehen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_pub_ordinary_skat: {
    id: 'activity_pub_ordinary_skat',
    locationId: 'pub',
    time: '19:45',
    timePeriod: 'evening',
    onEnterEffects: {
      markEventTriggered: 'ev_pub_ordinary_skat',
    },
    paragraphs: [
      {
        en: 'Zur Eckkneipe is warm with stove heat and tobacco smoke. At the window table, retired tram driver Otto and two plumbers from Kastanienallee are short a third hand for Skat and wave you onto the wooden bench.',
        de: 'In der Eckkneipe ist es warm von Ofenhitze und Tabakrauch. Am Fenstertisch fehlt dem pensionierten Straßenbahnfahrer Otto und zwei Klempnern aus der Kastanienallee der dritte Mann zum Skat; sie winken dich auf die Holzbank.',
      },
      {
        en: 'For two hours nobody mentions politics or crossings. You argue good-naturedly over jack bids, trade complaints about watery beer, and lose forty Pfennigs cleanly to Otto’s clubs before calling it a night.',
        de: 'Zwei Stunden lang spricht niemand über Politik oder Übergänge. Ihr streitet gutmütig über Buben-Reizen, klagt über dünnes Bier und du verlierst sauber vierzig Pfennig an Ottos Kreuz-Solo, bevor du aufbrichst.',
      },
    ],
    choices: [
      {
        id: 'pub_skat_home',
        text: {
          en: 'Settle your forty-Pfennig card loss and walk home',
          de: 'Die vierzig Pfennig Spielschuld begleichen und heimgehen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          moneyDelta: -0.4,
          transactionLabel: {
            en: 'Skat card game at Zur Eckkneipe',
            de: 'Skatrunde in der Eckkneipe',
          },
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_pub_regular: {
    id: 'activity_pub_regular',
    locationId: 'pub',
    time: '19:45',
    timePeriod: 'evening',
    onEnterEffects: {
      markEventTriggered: 'ev_pub_ordinary_quiet',
    },
    paragraphs: [
      {
        en: 'You take a stool at the zinc counter over a single glass of pale beer. An elderly bricklayer complains about mortar shortages; two railway men compare weekend fishing spots along the Müggelsee. Nothing unusual happens—just the ordinary hum of a neighborhood trying to pretend August never changed.',
        de: 'Du setzt dich mit einem einzigen Glas Hellem an den Zinktresen. Ein älterer Maurer schimpft über fehlenden Mörtel; zwei Eisenbahner vergleichen Angelplätze am Müggelsee. Nichts Ungewöhnliches geschieht – nur das alltägliche Gemurmel eines Viertels, das versucht, Normalität zu wahren.',
      },
    ],
    choices: [
      {
        id: 'pub_regular_home',
        text: {
          en: 'Finish your beer and walk back to Dunckerstraße',
          de: 'Das Bier austrinken und zur Dunckerstraße zurückgehen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_pub_klara: {
    id: 'activity_pub_klara',
    locationId: 'pub',
    time: '19:45',
    timePeriod: 'evening',
    onEnterEffects: {
      markEventTriggered: 'ev_pub_klara_intro',
      unlockCharacters: ['dieter', 'klara'],
      addJournalEntries: ['dieter_utility_lead', 'klara_forged_lead'],
    },
    paragraphs: [
      {
        en: 'Zur Eckkneipe is hazy with cigarette smoke. At the back booth beneath a brass beer sign, Dieter waves you over with a quick tilt of his chin. Beside him sits a quiet dark-haired woman in a belted raincoat—Klara Hoffmann.',
        de: 'In der Eckkneipe hängt blauer Zigarettenrauch. In der hinteren Nische winkt Dieter dir kaum merklich mit dem Kinn zu. Neben ihm sitzt eine ruhige dunkelhaarige Frau im gegürteten Regenmantel – Klara Hoffmann.',
      },
      {
        en: 'They wait until the jukebox covers the corner before speaking above a whisper.',
        de: 'Sie warten, bis die Musikbox die Ecke übertönt, bevor sie leise sprechen.',
      },
    ],
    dialogue: [
      {
        id: 'pub_klara_offer',
        speaker: { en: 'Klara Hoffmann', de: 'Klara Hoffmann' },
        text: {
          en: '“If you want to reach your Anna before winter freezes the river, you’ll need solid information, not pub talk. Choose carefully what you investigate—under the streets, or through papers.”',
          de: '„Wenn du deine Anna noch vor dem Winter erreichen willst, brauchst du handfeste Angaben, kein Kneipengerede. Überleg dir gut, welche Spur du verfolgst – unter der Straße oder über Papiere.“',
        },
      },
    ],
    choices: [
      {
        id: 'pub_take_conduit',
        text: {
          en: 'Ask Klara for the drainage conduit sketches',
          de: 'Klara um die Skizzen der Entwässerungsschächte bitten',
        },
        nextNodeId: 'daily_hub',
        effects: {
          setFlags: { met_klara: true },
          setEscapeRoute: 'sewer_conduit',
          escapePrepDelta: 20,
          addInventory: ['conduit_sketch'],
          behaviorTags: ['suspiciousContacts'],
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
      {
        id: 'pub_take_papers',
        text: {
          en: 'Ask for the bookbinder’s address near Alexanderplatz',
          de: 'Um die Adresse des Buchbinders am Alexanderplatz bitten',
        },
        nextNodeId: 'daily_hub',
        effects: {
          setFlags: { met_klara: true },
          setEscapeRoute: 'forged_papers',
          escapePrepDelta: 20,
          addInventory: ['courier_address'],
          behaviorTags: ['suspiciousContacts'],
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_pub_barge_rumor: {
    id: 'activity_pub_barge_rumor',
    locationId: 'pub',
    time: '19:50',
    timePeriod: 'evening',
    onEnterEffects: {
      markEventTriggered: 'ev_pub_barge_rumor',
      addJournalEntries: ['rumor_teltow_barges'],
      addRumors: ['rumor_barge_coal'],
    },
    paragraphs: [
      {
        en: 'Halfway through your glass at the corner table, two river barge deckhands sit down shaking rain from their caps. Between rounds of schnapps, one lowers his voice to complain about long waits at the Osthafen river lock—claiming coal barges still cross between sectors if the cargo manifest is stamped, though inspectors probe the holds with iron rods.',
        de: 'Auf halbem Weg durch dein Glas setzen sich zwei Binnenschiffer an den Eckplatz und schütteln den Regen aus ihren Mützen. Zwischen zwei Korn beklagt sich einer leise über lange Kontrollen an der Osthafen-Schleuse – Kohlenkähne würden zwar noch passieren, doch Grenzposten stächen mit Eisenstangen in die Ladung.',
      },
      {
        en: 'When you glance up, both men change the subject at once to football scores. Still, you file the rumor away in your memory.',
        de: 'Als du aufblickst, wechseln beide Männer sofort das Thema zu den Fußballergebnissen. Dennoch merkst du dir das Gerücht.',
      },
    ],
    choices: [
      {
        id: 'pub_barge_home',
        text: {
          en: 'Finish your drink and walk home',
          de: 'Austrinken und heimgehen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_lindner_evening: {
    id: 'activity_lindner_evening',
    locationId: 'courtyard',
    time: '19:20',
    timePeriod: 'evening',
    paragraphs: (state) => {
      const hasCoffee = state.inventory.some((i) => i.id === 'kaffee_pack');
      const radioFixed = Boolean(state.storyFlags.lindner_radio_fixed);
      if (hasCoffee) {
        return [
          {
            en: 'Frau Lindner opens the door on the chain first, then unhooks it at once when she sees you holding the small paper packet of roast coffee. Her eyes soften.',
            de: 'Frau Lindner öffnet die Tür zunächst nur mit Sicherheitskette, hakt sie aber sofort aus, als sie das kleine Papierpäckchen Röstkaffee sieht. Ihr Blick wird weich.',
          },
          {
            en: '“Good Lord, real coffee,” she whispers, pulling you inside for two minutes. “Listen to me: Böttcher has been asking the baker’s wife whether you’ve been receiving West parcels. Keep your routine clean for a few days, boy.”',
            de: '„Um Himmels willen, echter Bohnenkaffee“, flüstert sie und zieht dich für zwei Minuten in den Flur. „Hör auf mich: Böttcher hat bei der Bäckersfrau herumgefragt, ob du Westpakete bekommst. Halt deine Zeiten ein paar Tage lang sauber, Junge.“',
          },
        ];
      }

      return [
        {
          en: 'Frau Lindner stands in her doorway with a shawl around her shoulders, glancing over the banister to make sure the ground floor is quiet. Inside her parlor, the repaired table radio—if you fixed it earlier—or a softly boiling kettle hums gently.',
          de: 'Frau Lindner steht mit einem Wolltuch um die Schultern in der Tür und blickt kurz über das Geländer hinab ins Erdgeschoss.',
        },
        radioFixed
          ? {
              en: '“The radio plays clear as a bell now,” she says fondly. “Anna used to carry my coal bucket up on Wednesdays without ever waiting to be asked. How is the poor girl holding up over there?”',
              de: '„Das Radio spielt wieder glasklar“, sagt sie warmherzig. „Anna hat mir mittwochs immer den Kohleneimer heraufgetragen. Wie hält sich das Mädchen drüben?“',
            }
          : {
              en: '“Anna used to carry my coal bucket up on Wednesdays,” she says softly. “Keep your curtains drawn when the radio is on, and don’t give Böttcher any excuse to write your name twice.”',
              de: '„Anna hat mir mittwochs immer den Kohleneimer heraufgetragen“, sagt sie leise. „Zieh die Gardinen zu, wenn das Radio läuft, und gib Böttcher keinen Grund, deinen Namen zweimal aufzuschreiben.“',
            },
      ];
    },
    choices: [
      {
        id: 'lindner_give_coffee',
        text: {
          en: 'Leave the quarter-pound of coffee with Frau Lindner and thank her',
          de: 'Frau Lindner das Viertelpfund Kaffee überlassen und danken',
        },
        condition: { hasInventory: ['kaffee_pack'] },
        nextNodeId: 'daily_hub',
        effects: {
          removeInventory: ['kaffee_pack'],
          officialAttentionDelta: -4,
          updateCharacterState: {
            characterId: 'lindner',
            trustDelta: 20,
          },
          appendCharacterNote: {
            characterId: 'lindner',
            note: {
              en: 'Deeply grateful for the real coffee. Quietly watches the stairwell for you when Herr Böttcher comes upstairs.',
              de: 'Tief dankbar für den Bohnenkaffee. Achtet im Stillen auf das Treppenhaus, wenn Herr Böttcher heraufkommt.',
            },
          },
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
      {
        id: 'lindner_talk_anna',
        text: {
          en: 'Tell her Anna is holding up bravely and ask if Böttcher said anything today',
          de: 'Erzählen, dass Anna tapfer bleibt, und fragen, ob Böttcher heute etwas sagte',
        },
        nextNodeId: 'activity_lindner_followup',
        effects: {
          updateCharacterState: {
            characterId: 'lindner',
            trustDelta: 4,
          },
        },
      },
      {
        id: 'lindner_thank_only',
        text: {
          en: 'Thank her quietly and climb back to your room',
          de: 'Ihr leise danken und wieder hinaufgehen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_lindner_followup: {
    id: 'activity_lindner_followup',
    locationId: 'courtyard',
    paragraphs: (state) => {
      const antagonized = Boolean(state.storyFlags.boettcher_antagonized);
      return [
        antagonized
          ? {
              en: 'Frau Lindner drops her voice almost completely. “Böttcher hasn’t forgotten that sharp answer you gave him. Keep your shifts regular and your door quiet after ten—I’ll knock twice on the radiator pipe if I ever hear him coming up with strangers.”',
              de: 'Frau Lindner flüstert beinahe. „Böttcher hat Ihre knappe Antwort nicht vergessen. Halten Sie Ihre Schichten ein und seien Sie nach zehn ruhig – ich klopfe zweimal ans Heizungsrohr, falls er mit Fremden heraufkommt.“',
            }
          : {
              en: 'Frau Lindner pats your sleeve gently. “Tell Anna in your next letter that old Gerda on the second floor still saves her best plum jam for when she comes back. Now go on upstairs before the draft catches you.”',
              de: 'Frau Lindner klopft dir sanft auf den Ärmel. „Schreiben Sie Anna im nächsten Brief, dass die alte Gerda im zweiten Stock noch immer ihr bestes Pflaumenmus für ihre Rückkehr aufhebt.“',
            },
      ];
    },
    choices: [
      {
        id: 'lindner_followup_done',
        text: {
          en: 'Climb back up to the third floor',
          de: 'Wieder hinauf in den dritten Stock steigen',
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
  // NIGHT RECONNAISSANCE
  // =========================================================================
  activity_night_recon: {
    id: 'activity_night_recon',
    locationId: 'treptow_park',
    time: '23:00',
    timePeriod: 'night',
    onEnterEffects: {
      addJournalEntries: ['canal_patrol_timing'],
    },
    paragraphs: (state) => {
      const highScrutiny = state.officialAttention >= 26;
      const lines = [
        {
          en: 'Beneath the chestnut trees along the Treptow canal embankment, darkness holds near the reeds while arc lamps bleach the bridge concrete white. Keeping twenty yards back in the shadow of a boat shed, you time two-man border patrols on your wristwatch: twenty-five minutes between passes.',
          de: 'Unter den Kastanien am Ufer des Treptower Kanals hält sich die Dunkelheit im Schilf, während Bogenlampen den Beton der Brücke grellweiß färben. Zwanzig Meter zurück im Schatten eines Bootsschuppens stoppst du die zweiköpfigen Streifen mit der Armbanduhr: alle fünfundzwanzig Minuten.',
        },
      ];

      if (highScrutiny) {
        lines.push({
          en: 'On your walk back toward the S-Bahn underpass, a flashlight beam catches your shoes. A patrol checks your Personalausweis and asks why you are out at eleven without a night-shift pass. You talk your way clear, though your name goes into their pocket notebook.',
          de: 'Auf dem Rückweg zur Unterführung erfasst ein Taschenlampenkegel deine Schuhe. Eine Streife prüft deinen Personalausweis und fragt, warum du um elf Uhr ohne Nachtschichtpass unterwegs bist. Du redest dich heraus, doch dein Name landet im Notizbuch.',
        });
      }

      return lines;
    },
    choices: [
      {
        id: 'night_recon_return',
        text: {
          en: 'Slip back to Prenzlauer Berg before midnight',
          de: 'Vor Mitternacht nach Prenzlauer Berg zurückkehren',
        },
        nextNodeId: 'daily_hub',
        effects: {
          escapePrepDelta: 18,
          setLocation: 'apartment',
          setTime: '23:45',
        },
      },
    ],
  },

  // =========================================================================
  // PHASE 4: HISTORICAL TIMELINE & MID-OCTOBER LETTER EVENTS
  // =========================================================================
  event_hist_sept5_evictions: {
    id: 'event_hist_sept5_evictions',
    locationId: 'apartment',
    time: '06:45',
    timePeriod: 'morning',
    onEnterEffects: {
      markEventTriggered: 'ev_historical_sept5_evictions',
      addJournalEntries: ['hist_sept5_evictions'],
    },
    paragraphs: [
      {
        en: 'At dawn, rumors race ahead of the morning tram: along Bernauer Straße and Harzer Straße, teams of factory militia and border police have begun emptying frontier tenement flats room by room, forcing families out with half-packed suitcases before bricklayers wall up the upper windows.',
        de: 'Im Morgengrauen eilen die Gerüchte der ersten Straßenbahn voraus: An der Bernauer Straße und der Harzer Straße räumen Einsatztrupps ganze Grenzwohnhäuser Wohnung für Wohnung und mauern anschließend auch die oberen Fenster zu.',
      },
      {
        en: 'Historical event (September 1961): Watching grey plaster dust settle over the district’s western edge, nobody in Prenzlauer Berg pretends anymore that the barrier will come down on its own next week.',
        de: 'Zeitgeschichte (September 1961): Niemand in Prenzlauer Berg glaubt noch ernsthaft, die Absperrungen würden sich nächste Woche von selbst auflösen.',
      },
    ],
    choices: [
      {
        id: 'hist_sept5_ack',
        text: {
          en: 'Steady yourself and start the morning',
          de: 'Dich sammeln und den Morgen beginnen',
        },
        nextNodeId: 'daily_hub',
      },
    ],
  },

  event_hist_sept20_defense_law: {
    id: 'event_hist_sept20_defense_law',
    locationId: 'apartment',
    time: '06:50',
    timePeriod: 'morning',
    onEnterEffects: {
      markEventTriggered: 'ev_historical_sept20_defense_law',
      addJournalEntries: ['hist_sept20_defense_law'],
    },
    paragraphs: [
      {
        en: 'Morning loudspeakers announce that the Volkskammer has enacted the GDR Defense Law, placing railways, factories, and border districts under strict security mobilization directives.',
        de: 'Morgendliche Nachrichten melden die Verabschiedung des Verteidigungsgesetzes der DDR. Bahnanlagen, Betriebe und grenznahe Bezirke unterliegen ab sofort verschärfter Kontrolle.',
      },
      {
        en: 'Historical event (September 20, 1961): At the tram stop, young men in work jackets glance nervously at the mobilization notices posted beside the bakery window. Even ordinary evening errands now carry sharper ID checks.',
        de: 'Zeitgeschichte (20. September 1961): An der Haltestelle blicken junge Männer schweigend auf die neuen Aushänge neben dem Bäckerladen. Selbst gewöhnliche Wege am Abend bringen häufiger Ausweiskontrollen mit sich.',
      },
    ],
    choices: [
      {
        id: 'hist_sept20_ack',
        text: {
          en: 'Tuck your Personalausweis inside your coat and begin the day',
          de: 'Den Personalausweis sorgfältig einstecken und den Tag beginnen',
        },
        nextNodeId: 'daily_hub',
      },
    ],
  },

  event_hist_oct03_hardening: {
    id: 'event_hist_oct03_hardening',
    locationId: 'apartment',
    time: '06:45',
    timePeriod: 'morning',
    onEnterEffects: {
      markEventTriggered: 'ev_historical_oct03_hardening',
      addJournalEntries: ['hist_oct03_hardening'],
    },
    paragraphs: [
      {
        en: 'October opens wet and grey. Along major crossing streets, cranes have lowered heavy hollow-concrete wall slabs and welded steel tank barriers where flimsy barbed wire stood in August; river locks at Osthafen now undergo double inspections before dawn.',
        de: 'Der Oktober beginnt nass und grau. An den großen Übergängen haben Kräne schwere Betonplatten und geschweißte Sperren gesetzt, wo im August noch einfacher Stacheldraht lag; an den Schleusen am Osthafen wird doppelt kontrolliert.',
      },
      {
        en: 'Historical event (October 1961): Whatever gaps still exist around Berlin are narrowing day by day.',
        de: 'Zeitgeschichte (Oktober 1961): Jede verbliebene Lücke rund um Berlin schließt sich von Woche zu Woche enger.',
      },
    ],
    choices: [
      {
        id: 'hist_oct03_ack',
        text: {
          en: 'Note the changing streets and step into the morning',
          de: 'Die Veränderungen festhalten und in den Tag gehen',
        },
        nextNodeId: 'daily_hub',
      },
    ],
  },

  event_oct_anna_letter: {
    id: 'event_oct_anna_letter',
    locationId: 'apartment',
    time: '07:05',
    timePeriod: 'morning',
    onEnterEffects: {
      markEventTriggered: 'ev_oct_anna_letter',
      unlockLetters: ['anna_oct_autumn_news'],
      discoverAnnaFact: {
        en: 'Spent October evenings learning to darn wool socks with Ursula’s mother while worrying as winter drew closer.',
        de: 'Lernte im Oktober bei Ursulas Mutter Wollsocken zu stopfen, während der Winter näher rückte.',
      },
    },
    paragraphs: [
      {
        en: 'In the stairwell letterbox, damp autumn post brings a folded note relayed quietly from Charlottenburg. Two months of separation have crept into Anna’s handwriting—tender, steadier than August, yet unmistakable in its quiet ache as fog settles over Berlin.',
        de: 'Im Treppenhaus-Briefkasten liegt ein feuchter Herbstumschlag aus Charlottenburg. Zwei Monate Trennung klingen in Annas Schrift mit – zärtlich und gefasst, doch voller Sehnsucht, während Oktobernebel über der Stadt liegt.',
      },
      {
        en: 'The letter has been added to Correspondence inside your Dossier.',
        de: 'Der Brief liegt nun unter „Briefwechsel“ in deiner Akte.',
      },
    ],
    choices: [
      {
        id: 'oct_letter_ack',
        text: {
          en: 'Keep the letter close and return to the room',
          de: 'Den Brief sicher verwahren und den Morgen beginnen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          annaClosenessDelta: 4,
          markLettersRead: ['anna_oct_autumn_news'],
        },
      },
    ],
  },

  // =========================================================================
  // PHASE 4: ATMOSPHERIC / FALSE RUMORS
  // =========================================================================
  work_sewer_welding_rumor: {
    id: 'work_sewer_welding_rumor',
    locationId: 'workshop',
    time: '12:45',
    timePeriod: 'afternoon',
    onEnterEffects: {
      markEventTriggered: 'ev_work_sewer_welding_rumor',
      addRumors: ['rumor_sewer_welding'],
    },
    paragraphs: [
      {
        en: 'During lunch beside the Treptow transformer racks, two older municipal fitters sit scraping lard onto rye bread and trading quiet news from their former street-maintenance brigade.',
        de: 'In der Mittagspause an den Werkbänken berichten zwei ältere Monteure halblaut von ihrer früheren Straßenmeisterei in Mitte.',
      },
      {
        en: 'One taps his thermos cap shut. “My brother-in-law spent all week hauling welding generators into storm drains under Chausseestraße. They’re putting inch-thick iron grates across every culvert linking East to West.” Another piece of Berlin sealing shut beneath the cobblestones.',
        de: '„Mein Schwager hat die ganze Woche Schweißgeräte in die Schächte unter der Chausseestraße geschleppt. Jeder Durchlass nach drüben bekommt zolldicke Eisengitter.“ Ein weiteres Stück der Stadt wird unter dem Pflaster verschlossen.',
      },
    ],
    choices: [
      {
        id: 'sewer_rumor_ack',
        text: {
          en: 'Finish the afternoon shift and ride back to Prenzlauer Berg',
          de: 'Die Schicht zu Ende bringen und nach Prenzlauer Berg heimfahren',
        },
        nextNodeId: 'daily_hub',
        effects: {
          setPeriod: 'evening',
          setTime: '18:15',
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_pub_diplomatic_rumor: {
    id: 'activity_pub_diplomatic_rumor',
    locationId: 'pub',
    time: '19:50',
    timePeriod: 'evening',
    onEnterEffects: {
      markEventTriggered: 'ev_pub_diplomatic_rumor',
      addRumors: ['rumor_diplomatic_plates'],
    },
    paragraphs: [
      {
        en: 'A flushed stranger near the dartboard at Zur Eckkneipe leans too loudly over his beer glass, boasting that a cousin of his saw Western sedan trunks left unlatched outside Friedrichstraße Station so East Berliners could climb straight inside.',
        de: 'Ein angetrunkener Gast am Dartbrett prahlt halblaut, sein Vetter habe nahe dem Bahnhof Friedrichstraße westliche Limousinen mit unverschlossenem Kofferraum gesehen.',
      },
      {
        en: 'Across the room, old Otto catches your eye and gives a tiny, unmistakable shake of his head: pure pub nonsense—or bait meant for desperate ears.',
        de: 'Am Fenstertisch fängt Otto kurz deinen Blick auf und schüttelt kaum merklich den Kopf: reines Kneipengerede – oder eine Falle für Verzweifelte.',
      },
    ],
    choices: [
      {
        id: 'diplomatic_rumor_leave',
        text: {
          en: 'Finish your beer quietly without joining his table',
          de: 'Das Bier still austrinken und dich nicht zu ihm setzen',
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
  // PHASE 4: ROUTE A — ÜBER DIE MAUER (DIETER -> HANNES KROLL)
  // =========================================================================
  work_hannes_intro: {
    id: 'work_hannes_intro',
    locationId: 'workshop',
    time: '17:20',
    timePeriod: 'afternoon',
    onEnterEffects: {
      markEventTriggered: 'ev_work_hannes_intro',
      unlockCharacters: ['hannes'],
      addRumors: ['rumor_freight_sidings'],
      updateRoute: {
        routeId: 'over_the_wall',
        discovered: true,
        addCharacter: 'dieter',
        addConversation: 'dieter_hannes_referral',
      },
    },
    paragraphs: [
      {
        en: 'As the five-thirty factory whistle clears Hall 3, Dieter stays behind wiping grease from his wrenches until the foremen step outside. Satisfied you have kept your head clear and proved reliable, he lowers his voice beside the locker rack.',
        de: 'Als die Werkssirene um halb sechs Halle 3 leert, wartet Dieter am Werkzeugschrank, bis die Meister gegangen sind. Weil du ruhig geblieben bist und ihm verlässlich schienst, senkt er die Stimme.',
      },
      {
        en: '“Listen—Hannes Kroll works shunting switches up on an overgrown freight siding beyond Pankow,” Dieter whispers. “Masonry crews haven’t finished sealing that bank yet. He’s no plotter, just an angry railwayman who remembers me from trade school. If you want to hear where the wire still dips, I told him you might walk out there.”',
        de: '„Hör zu – Hannes Kroll rangiert oben an einem verwilderten Gütergleis hinter Pankow“, flüstert Dieter. „Die Maurer sind an dem Damm noch nicht fertig. Wenn du wissen willst, wo der Draht noch niedrig liegt, kannst du ihn sprechen.“',
      },
    ],
    dialogue: [
      {
        id: 'dieter_hannes_line',
        speaker: { en: 'Dieter König', de: 'Dieter König' },
        text: {
          en: '“Be straight with Hannes if you go. He hates nervous talkers—and don’t wait until winter, because concrete teams move fast.”',
          de: '„Sei offen zu Hannes, wenn du hingehst. Er hasst nervöse Schwätzer – und warte nicht bis zum Winter, die Bautrupps sind schnell.“',
        },
      },
    ],
    choices: [
      {
        id: 'hannes_accept_meeting',
        text: {
          en: 'Walk straight out to the Pankow siding after work to meet Hannes Kroll',
          de: 'Direkt nach Schichtende zum Pankower Gütergleis hinausgehen und Hannes Kroll treffen',
        },
        nextNodeId: 'activity_hannes_yard_meeting',
        effects: {
          setLocation: 'freight_yard',
          setPeriod: 'evening',
          setTime: '18:30',
        },
      },
      {
        id: 'hannes_consider_later',
        text: {
          en: 'Thank Dieter and note it down—you can seek out Hannes when you’re ready',
          de: 'Dieter danken und es dir merken – du kannst Hannes später aufsuchen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          setPeriod: 'evening',
          setTime: '18:15',
          setLocation: 'apartment',
        },
      },
      {
        id: 'hannes_decline_wall',
        text: {
          en: 'Tell Dieter honestly you will not risk climbing over open wire and guards',
          de: 'Dieter ehrlich sagen, dass du keinen Sprung über offenen Stacheldraht wagst',
        },
        nextNodeId: 'daily_hub',
        effects: {
          setFlags: { declined_hannes: true, hannes_meeting_resolved: true },
          markMissedOpportunity: 'route_over_the_wall',
          setPeriod: 'evening',
          setTime: '18:15',
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_hannes_yard_meeting: {
    id: 'activity_hannes_yard_meeting',
    locationId: 'freight_yard',
    paragraphs: [
      {
        en: 'At the edge of an abandoned coal spur north of Pankow, dry weeds rattle between rusted sleepers. Hannes Kroll—broad-shouldered in a stained railwayman’s cap—steps out from behind a signal shed, hands shoved deep in his jacket.',
        de: 'Am Rand eines verlassenen Kohlengleises nördlich von Pankow raschelt trockenes Unkraut zwischen rostigen Schwellen. Hannes Kroll in einer öligen Eisenbahnermütze tritt hinter einem Signalhäuschen hervor.',
      },
      {
        en: 'He sizes you up in silence before pointing down the embankment where temporary wire sags between crooked concrete posts, sixty yards clear of the nearest arc light.',
        de: 'Er mustert dich schweigend und deutet den Damm hinab, wo zwischen schiefen Betonpfählen noch provisorischer Draht hängt – sechzig Meter abseits des nächsten Scheinwerfers.',
      },
    ],
    dialogue: [
      {
        id: 'hannes_test_line',
        speaker: { en: 'Hannes Kroll', de: 'Hannes Kroll' },
        text: {
          en: '“Dieter vouched for your hands, not your nerve. Crossing over the top isn’t clever—it’s twenty seconds of sprint in the dark while patrols switch shifts. If you break halfway, you drag both of us down. Are you serious enough to keep this lane open between us?”',
          de: '„Dieter bürgt für deinen Kopf, nicht für deine Nerven. Über die Mauer gehen ist kein Kunststück – das sind zwanzig Sekunden im Dunkeln beim Schichtwechsel. Bist du entschlossen genug, diese Spur ernst zu nehmen?“',
        },
      },
    ],
    choices: [
      {
        id: 'hannes_commit_route',
        text: {
          en: 'Look him in the eye, inspect the sightlines carefully, and hold his trust',
          de: 'Ihm ruhig in die Augen sehen, die Sichtlinien einprägen und sein Vertrauen gewinnen',
        },
        nextNodeId: 'activity_hannes_yard_confirm',
        effects: {
          setFlags: { hannes_meeting_resolved: true },
          upgradeRumor: { id: 'rumor_freight_sidings', reliability: 'confirmed' },
          addRumors: ['rumor_wall_patrol_gap'],
          updateCharacterState: {
            characterId: 'hannes',
            trustDelta: 22,
            addSharedInfo: ['hannes_embankment_window'],
          },
          appendCharacterNote: {
            characterId: 'hannes',
            note: {
              en: 'Walked the northern rail embankment with you and marked the patrol-shift blind spot (Über die Mauer).',
              de: 'Zeigte dir die unbeleuchtete Lücke am nördlichen Güterdamm (Über die Mauer).',
            },
          },
          updateRoute: {
            routeId: 'over_the_wall',
            discovered: true,
            available: true,
            trustEstablished: true,
            addCharacter: 'hannes',
            addConversation: 'hannes_yard_talk',
            addEvent: 'hannes_yard_checked',
          },
        },
      },
      {
        id: 'hannes_back_out',
        text: {
          en: 'Admit the open embankment is too exposed and ask him to forget you came',
          de: 'Zugeben, dass dir der offene Bahndamm zu gewagt ist, und um Entschuldigung bitten',
        },
        nextNodeId: 'daily_hub',
        effects: {
          setFlags: { declined_hannes: true, hannes_meeting_resolved: true },
          markMissedOpportunity: 'route_over_the_wall',
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_hannes_yard_confirm: {
    id: 'activity_hannes_yard_confirm',
    locationId: 'freight_yard',
    paragraphs: [
      {
        en: 'Hannes spits once into the gravel and nods—satisfied by your steady breathing. He shows you the broken willow stump marking where the watchtower’s sweeping beam dips below the ridge at two minutes past midnight.',
        de: 'Hannes nickt knapp – zufrieden mit deiner ruhigen Art. Er zeigt dir den gespaltenen Weidenstumpf, an dem der Lichtkegel des Wachturms kurz nach Mitternacht unter die Böschung fällt.',
      },
      {
        en: '“Wait until you’ve settled your affairs and know you truly mean to cross,” he mutters, walking back toward the signal box. “If they bring concrete slabs out here next month, the window shuts for good.”',
        de: '„Warte, bis du dir völlig sicher bist“, murmelt er im Weggehen. „Sobald sie hier Betonplatten hinstellen, ist das Tor für immer zu.“',
      },
    ],
    choices: [
      {
        id: 'hannes_confirm_leave',
        text: {
          en: 'Memorize the landmarks and walk back toward Prenzlauer Berg',
          de: 'Die Orientierungspunkte einprägen und nach Prenzlauer Berg zurückgehen',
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
  // PHASE 4: ROUTE B — IM KOFFERRAUM (FRAU LINDNER -> MARTIN BRANDT)
  // =========================================================================
  activity_lindner_martin_intro: {
    id: 'activity_lindner_martin_intro',
    locationId: 'courtyard',
    onEnterEffects: {
      markEventTriggered: 'ev_lindner_martin_intro',
      unlockCharacters: ['martin'],
      addRumors: ['rumor_hospital_van'],
      updateRoute: {
        routeId: 'smuggled_out',
        discovered: true,
        addCharacter: 'lindner',
        addConversation: 'lindner_martin_whisper',
      },
    },
    paragraphs: [
      {
        en: 'Frau Lindner beckons you inside her parlor and shuts both doors carefully before turning up the radio you repaired to mask your voices. Because you proved kind, discreet, and kept clear of official trouble, she opens a wooden biscuit tin and lifts out a crumpled slip.',
        de: 'Frau Lindner winkt dich in ihre Stube, schließt beide Türen sorgfältig und dreht das reparierte Radio etwas lauter. Weil du verlässlich geblieben bist und ihr geholfen hast, greift sie leise in eine Keksdose.',
      },
      {
        en: '“My nephew in Spandau knows a medical-supply courier—Martin Brandt,” she whispers, fingers trembling slightly on your sleeve. “He still drives sterile crates past the checkpoints on special hospital permits. If Herr Böttcher never catches a hint of it, Martin agreed to size you up.”',
        de: '„Ein Bekannter meines Neffen – Martin Brandt – fährt noch mit Sondergenehmigung Arzneikisten durch die Kontrollpunkte“, flüstert sie. „Wenn Herr Böttcher niemals Verdacht schöpft, will Martin einmal mit dir reden.“',
      },
    ],
    choices: [
      {
        id: 'lindner_meet_martin_now',
        text: {
          en: 'Step down to the quiet rear courtyard archway where Martin is waiting',
          de: 'Hinab zum stillen hinteren Torbogen gehen, wo Martin wartet',
        },
        nextNodeId: 'activity_martin_meeting',
        effects: {
          setLocation: 'courtyard',
        },
      },
      {
        id: 'lindner_meet_martin_later',
        text: {
          en: 'Thank Frau Lindner softly—meet Martin another time when the stairwell is clear',
          de: 'Frau Lindner leise danken – Martin ein andermal treffen, wenn das Haus ruhig ist',
        },
        nextNodeId: 'daily_hub',
        effects: {
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_martin_meeting: {
    id: 'activity_martin_meeting',
    locationId: 'courtyard',
    paragraphs: [
      {
        en: 'Beside a parked Barkas delivery van in the side lane stands Martin Brandt, thirty-eight, wearing a clean grey driver’s coat and leather gloves. He checks the street mirror twice before turning his cool, deliberate gaze on you.',
        de: 'Neben einem grauen Lieferwagen in der Seitenstraße steht Martin Brandt, achtunddreißig, in sauberem Fahrermantel. Zweimal blickt er in den Seitenspiegel, bevor er dich ruhig mustert.',
      },
    ],
    dialogue: [
      {
        id: 'martin_vetting_line',
        speaker: { en: 'Martin Brandt', de: 'Martin Brandt' },
        text: {
          en: '“Frau Lindner treats you like her own son. Still—a false-bottomed compartment beneath hospital crates carries ten years in prison for me and leaves my wife alone. Tell me plainly: why should I trust you not to panic at a barrier, and have you drawn any warden’s eye to Dunckerstraße?”',
          de: '„Frau Lindner spricht gut von Ihnen. Trotzdem bedeutet ein Versteck unter Arzneikisten für mich Zuchthaus und für meine Familie das Ende. Warum soll ich darauf vertrauen, dass Sie bei einer Kontrolle still bleiben und niemand auf Sie achtet?“',
        },
      },
    ],
    choices: [
      {
        id: 'martin_calm_answer',
        text: {
          en: 'Answer evenly, explain Anna’s situation quietly, and promise absolute silence',
          de: 'Gefasst antworten, von Anna erzählen und unbedingtes Stillschweigen zusichern',
        },
        nextNodeId: 'activity_martin_meeting_confirm',
        effects: {
          setFlags: { martin_meeting_resolved: true },
          upgradeRumor: { id: 'rumor_hospital_van', reliability: 'confirmed' },
          addRumors: ['rumor_brandt_trunk'],
          updateCharacterState: {
            characterId: 'martin',
            trustDelta: 22,
            addSharedInfo: ['martin_compartment_vetted'],
          },
          appendCharacterNote: {
            characterId: 'martin',
            note: {
              en: 'Satisfied by your calm manner and clean reputation. Prepared to consider hiding you inside the medical transport.',
              de: 'Von deiner ruhigen Art und deinem unauffälligen Lebenswandel überzeugt.',
            },
          },
          updateRoute: {
            routeId: 'smuggled_out',
            discovered: true,
            available: true,
            trustEstablished: true,
            addCharacter: 'martin',
            addConversation: 'martin_compartment_talk',
            addEvent: 'martin_trusted',
          },
        },
      },
      {
        id: 'martin_push_too_hard',
        text: {
          en: 'Press him impatiently for exact departure times and how soon he can drive',
          de: 'Ihn ungeduldig nach genauen Abfahrtszeiten und dem nächsten Termin drängen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          setFlags: { martin_rejected: true, martin_meeting_resolved: true },
          markMissedOpportunity: 'route_smuggled_out',
          updateCharacterState: {
            characterId: 'martin',
            trustDelta: -25,
          },
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_martin_meeting_confirm: {
    id: 'activity_martin_meeting_confirm',
    locationId: 'courtyard',
    paragraphs: [
      {
        en: 'Martin studies your hands and posture for a long five seconds before inclining his head once. “Good. Keep your shifts clean, avoid street arguments, and keep Böttcher smiling in the hallway. If you decide this is the road you want, Frau Lindner will know how to pass word.”',
        de: 'Martin prüft deinen Blick fünf lange Sekunden lang und nickt dann einmal. „Gut. Bleiben Sie unauffällig, halten Sie Böttcher ruhig, und geben Sie über Frau Lindner Bescheid, falls Sie diesen Weg gehen.“',
      },
    ],
    choices: [
      {
        id: 'martin_confirm_done',
        text: {
          en: 'Nod once and head back upstairs without lingering',
          de: 'Einmal nicken und unauffällig wieder ins Haus gehen',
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
  // PHASE 4: SOCIAL GATHERINGS + ROUTE C (THE TUNNEL) & ROUTE D (HANNELORE)
  // =========================================================================
  hub_gatherings: {
    id: 'hub_gatherings',
    paragraphs: [
      {
        en: 'Evening drops quietly across the eastern rooftops. Through your friends, two discreet circles meet behind drawn curtains tonight. Where will you go?',
        de: 'Der Abend senkt sich still über die östlichen Dächer. Über deine Bekannten kommen heute hinter zugezogenen Vorhängen Menschen zusammen. Wohin gehst du?',
      },
    ],
    choices: [
      {
        id: 'gathering_friedrichshain',
        text: {
          en: 'Join Klara Hoffmann’s quiet gathering in the Friedrichshain back room',
          de: 'Klara Hoffmanns stilles Treffen im Friedrichshainer Hinterzimmer besuchen',
        },
        condition: {
          hasFlags: { met_klara: true },
          notActivityToday: 'evening_gathering',
        },
        nextNodeId: (s) =>
          selectStoryEvent('gathering', s, STORY_EVENTS, 'activity_gathering_ordinary')
            .targetNodeId,
        effects: {
          setLocation: 'backroom_friedrichshain',
          setTime: '19:45',
          recordActivity: 'evening_gathering',
        },
      },
      {
        id: 'gathering_koepenick_parish',
        text: {
          en: 'Accompany Sabine to the Köpenick parish courtyard evening (meet Aunt Hannelore)',
          de: 'Mit Sabine zum Abend im Gemeindehof in Köpenick fahren (Tante Hannelore treffen)',
        },
        condition: {
          hasRumor: 'rumor_church_relay',
          notFlags: ['met_hannelore'],
          notMissed: 'route_high_wire',
          notActivityToday: 'evening_gathering',
        },
        nextNodeId: 'activity_hannelore_parish_meeting',
        effects: {
          setLocation: 'parish_hall',
          setTime: '19:45',
          recordActivity: 'evening_gathering',
        },
      },
      {
        id: 'gathering_back',
        text: {
          en: 'Stay in Prenzlauer Berg tonight',
          de: 'Heute doch in Prenzlauer Berg bleiben',
        },
        nextNodeId: 'daily_hub',
      },
    ],
  },

  activity_gathering_ordinary: {
    id: 'activity_gathering_ordinary',
    locationId: 'backroom_friedrichshain',
    onEnterEffects: {
      markEventTriggered: 'ev_gathering_ordinary',
    },
    paragraphs: [
      {
        en: 'Behind a shoemaker’s workshop off Warschauer Straße, five students and young tradesmen sit around a kerosene lamp reading smuggled western paperbacks, trading dry jokes about the morning paper, and listening softly to jazz before slipping home one by one at ten.',
        de: 'Hinter einer Schuhmacherwerkstatt an der Warschauer Straße sitzen fünf Studenten und junge Handwerker bei gedimmtem Licht, tauschen Bücher aus und hören leise Jazz, bevor alle einzeln vor zehn nach Hause gehen.',
      },
    ],
    choices: [
      {
        id: 'gathering_ordinary_home',
        text: {
          en: 'Slip out quietly before curfew and head home',
          de: 'Vor der Sperrstunde still aufbrechen und heimgehen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_gathering_tunnel: {
    id: 'activity_gathering_tunnel',
    locationId: 'backroom_friedrichshain',
    onEnterEffects: {
      markEventTriggered: 'ev_gathering_tunnel_intro',
      unlockCharacters: ['heinrich'],
      addRumors: ['rumor_cellar_digging'],
      updateRoute: {
        routeId: 'the_tunnel',
        discovered: true,
        addCharacter: 'klara',
        addConversation: 'klara_gathering_intro',
      },
    },
    paragraphs: [
      {
        en: 'Tonight the Friedrichshain back room is smaller and far quieter. Klara checks the street blinds before gesturing toward a hollow-eyed engineering graduate with clay dried beneath his fingernails—Heinrich Voss.',
        de: 'Heute ist die Runde im Friedrichshainer Hinterzimmer kleiner und merklich ernster. Klara prüft die Straßenläden und deutet auf einen übernächtigten Bauingenieur mit getrocknetem Lehm unter den Fingernägeln – Heinrich Voss.',
      },
      {
        en: 'Around the table, whispers pass of cellars beneath northern Mitte where half a dozen friends are shoring sand timber inch by inch toward West Berlin.',
        de: 'Am Tisch wird leise über Keller im Norden von Mitte gesprochen, wo eine kleine Gruppe Nacht für Nacht einen Stollen Richtung Westen abstützt.',
      },
    ],
    dialogue: [
      {
        id: 'heinrich_tunnel_ask',
        speaker: { en: 'Heinrich Voss', de: 'Heinrich Voss' },
        text: {
          en: '“Klara says you have steady hands with wiring and lamps, and Dieter trusts you. Down in clay twenty feet under border guards, panic kills everybody in the shaft. Will you stand with our circle—keep total silence and do your share if we break through?”',
          de: '„Klara sagt, Sie verstehen etwas von Lichtleitungen, und Dieter hält große Stücke auf Sie. Sechs Meter unter Grenzposten bringt Panik alle in Gefahr. Stehen Sie zu unserer Gruppe – mit völligem Schweigen und Verlässlichkeit?“',
        },
      },
    ],
    choices: [
      {
        id: 'heinrich_join_tunnel',
        text: {
          en: 'Agree steadily—offer your electrical skills and absolute group discretion',
          de: 'Ruhig zusagen – deine Kenntnisse und unbedingte Verschwiegenheit anbieten',
        },
        nextNodeId: 'activity_gathering_tunnel_confirm',
        effects: {
          setFlags: { heinrich_meeting_resolved: true },
          upgradeRumor: { id: 'rumor_cellar_digging', reliability: 'confirmed' },
          addRumors: ['rumor_tunnel_crew'],
          updateCharacterState: {
            characterId: 'heinrich',
            trustDelta: 22,
            addSharedInfo: ['heinrich_tunnel_invited'],
          },
          appendCharacterNote: {
            characterId: 'heinrich',
            note: {
              en: 'Accepted you into the vetted tunnel circle beneath northern Mitte after Klara’s introduction.',
              de: 'Nahm dich nach Klaras Fürsprache in den Kreis für das Tunnelprojekt unter Mitte auf.',
            },
          },
          updateRoute: {
            routeId: 'the_tunnel',
            discovered: true,
            available: true,
            trustEstablished: true,
            addCharacter: 'heinrich',
            addConversation: 'heinrich_tunnel_vetting',
            addEvent: 'tunnel_circle_joined',
          },
        },
      },
      {
        id: 'heinrich_decline_tunnel',
        text: {
          en: 'Express doubt that an underground tunnel can stay hidden from street patrols',
          de: 'Zweifel äußern, dass ein Tunnel unter den Streifen verborgen bleiben kann',
        },
        nextNodeId: 'daily_hub',
        effects: {
          setFlags: { heinrich_rejected: true, heinrich_meeting_resolved: true },
          markMissedOpportunity: 'route_the_tunnel',
          updateCharacterState: {
            characterId: 'heinrich',
            trustDelta: -18,
          },
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_gathering_tunnel_confirm: {
    id: 'activity_gathering_tunnel_confirm',
    locationId: 'backroom_friedrichshain',
    paragraphs: [
      {
        en: 'Heinrich exhales slowly and shakes your hand once—grip calloused and cold. Klara folds away her blueprints. “Wait until you are ready,” she murmurs. “Nobody steps into that cellar until the last timber brace holds.”',
        de: 'Heinrich atmet langsam aus und schüttelt dir einmal fest die Hand. Klara faltet die Pläne zusammen. „Warte, bis du dir völlig im Klaren bist“, flüstert sie. „Niemand steigt hinab, bevor der letzte Stützrahmen hält.“',
      },
    ],
    choices: [
      {
        id: 'tunnel_confirm_leave',
        text: {
          en: 'Walk home separately through side streets',
          de: 'Getrennt durch Seitenstraßen heimgehen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  activity_hannelore_parish_meeting: {
    id: 'activity_hannelore_parish_meeting',
    locationId: 'parish_hall',
    onEnterEffects: {
      unlockCharacters: ['hannelore'],
      setFlags: { met_hannelore: true },
      addRumors: ['rumor_high_wire_span'],
      updateRoute: {
        routeId: 'high_wire',
        discovered: true,
        addCharacter: 'hannelore',
        addConversation: 'hannelore_parish_talk',
      },
    },
    paragraphs: [
      {
        en: 'In the quiet vestry courtyard behind Köpenick’s brick church, Sabine introduces you to Anna’s aunt, Hannelore Weber—a calm, silver-haired woman packing knit woollens beside a kerosene stove.',
        de: 'Im stillen Gemeindehof hinter der Köpenicker Backsteinkirche stellt Sabine dich Annas Tante Hannelore Weber vor – einer ruhigen Frau mit grauem Haar, die Wollsachen verpackt.',
      },
      {
        en: 'When Sabine steps outside to watch the gate, Aunt Hannelore slides an unsealed slip from inside her prayer book. Anna mentions that Ursula’s uncle, a retired Varieté stage rigger in Charlottenburg, has talked quietly of old canal warehouse gables facing across the border.',
        de: 'Als Sabine hinausgeht, um nach dem Tor zu sehen, zieht Tante Hannelore einen unfrankierten Zettel aus ihrem Gesangbuch: Anna erwähnt darin Ursulas Onkel, einen alten Bühnenarbeiter in Charlottenburg, und hohe Speicher-Giebel am Kanal.',
      },
    ],
    dialogue: [
      {
        id: 'hannelore_parish_line',
        speaker: { en: 'Tante Hannelore', de: 'Tante Hannelore' },
        text: {
          en: '“It sounds half mad—a stage rigger’s dream over open rooftops. I will not pass a single rope or signal unless you write to Anna personally through my hands and my niece agrees with her own eyes open.”',
          de: '„Es klingt fast verwegen. Ich gebe keinen einzigen Schritt weiter, solange du nicht persönlich über meine Hände an Anna schreibst und sie selbst einverstanden ist.“',
        },
      },
    ],
    choices: [
      {
        id: 'hannelore_promise_write',
        text: {
          en: 'Promise to write directly to Anna via her relay before deciding anything',
          de: 'Versprechen, zuerst über ihren Botenweg direkt an Anna zu schreiben',
        },
        nextNodeId: 'daily_hub',
        effects: {
          updateCharacterState: {
            characterId: 'hannelore',
            trustDelta: 12,
            addSharedInfo: ['hannelore_high_wire_rule'],
          },
          appendCharacterNote: {
            characterId: 'hannelore',
            note: {
              en: 'Entrusted you with Anna’s hint about the warehouse roofs—strictly requires Anna’s direct letter agreement before proceeding.',
              de: 'Vertraute dir Annas Hinweis auf die Speicher an – besteht jedoch auf Annas persönlicher Zusage per Brief.',
            },
          },
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
      {
        id: 'hannelore_decline_wire',
        text: {
          en: 'Tell Aunt Hannelore you would never pull Anna onto a dark warehouse roof',
          de: 'Tante Hannelore sagen, du würdest Anna niemals auf ein dunkles Speicherdach ziehen',
        },
        nextNodeId: 'daily_hub',
        effects: {
          setFlags: { anna_high_wire_declined: true },
          markMissedOpportunity: 'route_high_wire',
          advancePeriod: true,
          setLocation: 'apartment',
        },
      },
    ],
  },

  // =========================================================================
  // PHASE 4: OCTOBER 27, 1961 — TWO-MONTH TURNING POINT & ROUTE E (PATIENCE)
  // =========================================================================
  event_turning_point_oct27: {
    id: 'event_turning_point_oct27',
    locationId: 'apartment',
    time: '07:15',
    timePeriod: 'morning',
    onEnterEffects: {
      setTurningPointReached: true,
      markEventTriggered: 'ev_turning_point_oct27',
      addJournalEntries: ['hist_oct27_standoff'],
    },
    paragraphs: (state) => {
      const hasOverWall = state.routes?.over_the_wall?.available;
      const hasSmuggled = state.routes?.smuggled_out?.available;
      const hasTunnel = state.routes?.the_tunnel?.available;
      const hasHighWire = state.routes?.high_wire?.available;
      const activeCount = [hasOverWall, hasSmuggled, hasTunnel, hasHighWire].filter(
        Boolean
      ).length;

      return [
        {
          en: 'October 27, 1961. Exactly two months since the Sunday morning you woke expecting the S-Bahn to run again by Tuesday. Cold mist hangs over Dunckerstraße, and by nine o’clock every whisper in the courtyard carries the same stunned rumor from Friedrichstraße: American and Soviet tanks are facing one another barrel-to-barrel at Checkpoint Charlie.',
          de: '27. Oktober 1961. Auf den Tag genau zwei Monate nach jenem Sonntagmorgen, an dem du noch glaubtest, bis Dienstag führe die S-Bahn wieder. Über der Dunckerstraße liegt kalter Nebel, und im Hof flüstern die Nachbarn von der Friedrichstraße: Amerikanische und sowjetische Panzer stehen sich am Checkpoint Charlie Rohr an Rohr gegenüber.',
        },
        {
          en: 'Standing beside the cold stove with Anna’s letters in your palm, the truth settles beyond doubt: this city is not reopening next month. Winter is coming, concrete slabs are hardening along every crossing, and the two of you remain divided by steel and brick.',
          de: 'Am kalten Ofen, mit Annas Briefen in der Hand, legt sich die Gewissheit schwer aufs Herz: Diese Stadt öffnet sich nächsten Monat nicht wieder. Der Winter naht, und Beton trennt euch weiter.',
        },
        activeCount > 0
          ? {
              en: `Over the past two months, your friendships, discretion, and persistence have opened ${activeCount} concrete escape possibilit${activeCount === 1 ? 'y' : 'ies'}. Yet stepping toward the border carries mortal risk—while choosing patience means accepting years of separation on faith.`,
              de: `Durch deine Begegnungen, Vorsicht und Ausdauer haben sich dir ${activeCount} konkrete Fluchtwege eröffnet. Doch jeder Gang an die Grenze birgt Lebensgefahr – während Geduld bedeutet, lange Trennung auf ungewisse Zeit zu tragen.`,
            }
          : {
              en: 'No viable escape route has opened through your contacts before the concrete tightened around Berlin—leaving only the heavy, deliberate choice to endure and wait.',
              de: 'Vor dem Festwerden der Sperren hat sich dir über deine Kontakte kein gesicherter Fluchtweg eröffnet – so bleibt nur die bewusste Entscheidung auszuharren und zu warten.',
            },
      ];
    },
    choices: [
      {
        id: 'tp_choose_over_the_wall',
        text: {
          en: 'Commit to Route A: Über die Mauer — Hannes Kroll’s Pankow freight siding',
          de: 'Weg A wählen: Über die Mauer – Hannes Krolls Gütergleis bei Pankow',
        },
        hint: {
          en: 'Direct, dangerous nocturnal crossing learned through Dieter and Hannes',
          de: 'Direkter, gefährlicher Nachtübergang über Dieter und Hannes',
        },
        condition: { routeAvailable: 'over_the_wall' },
        nextNodeId: 'camp_a_intro',
        effects: {
          setEscapeRoute: 'over_the_wall',
          updateRoute: { routeId: 'over_the_wall', outcome: 'selected' },
        },
      },
      {
        id: 'tp_choose_smuggled_out',
        text: {
          en: 'Commit to Route B: Im Kofferraum — Martin Brandt’s medical transport',
          de: 'Weg B wählen: Im Kofferraum – Martin Brandts Arzneitransport',
        },
        hint: {
          en: 'Concealed vehicle crossing vouched for by Frau Lindner',
          de: 'Versteckte Fahrt über den Kontrollpunkt durch Frau Lindner und Martin Brandt',
        },
        condition: { routeAvailable: 'smuggled_out' },
        nextNodeId: 'camp_b_intro',
        effects: {
          setEscapeRoute: 'smuggled_out',
          updateRoute: { routeId: 'smuggled_out', outcome: 'selected' },
        },
      },
      {
        id: 'tp_choose_the_tunnel',
        text: {
          en: 'Commit to Route C: Der Tunnel — Heinrich Voss’s Friedrichshain circle',
          de: 'Weg C wählen: Der Tunnel – Heinrich Voss’ Grabungsgruppe',
        },
        hint: {
          en: 'Underground passage coordinated with Klara and Heinrich',
          de: 'Unterirdischer Weg gemeinsam mit Klara und Heinrich',
        },
        condition: { routeAvailable: 'the_tunnel' },
        nextNodeId: 'camp_c_intro',
        effects: {
          setEscapeRoute: 'the_tunnel',
          updateRoute: { routeId: 'the_tunnel', outcome: 'selected' },
        },
      },
      {
        id: 'tp_choose_high_wire',
        text: {
          en: 'Commit to Route D: Der Drahtseilakt — With Anna waiting on the western roof',
          de: 'Weg D wählen: Der Drahtseilakt – Gemeinsam mit Anna über Tante Hannelores Verbindung',
        },
        hint: {
          en: 'Joint rooftop crossing agreed to directly by Anna',
          de: 'Gemeinsames Wagnis mit Annas ausdrücklicher Zusage',
        },
        condition: { routeAvailable: 'high_wire' },
        nextNodeId: 'camp_d_intro',
        effects: {
          setEscapeRoute: 'high_wire',
          updateRoute: { routeId: 'high_wire', outcome: 'selected' },
        },
      },
      {
        id: 'tp_choose_patience',
        text: {
          en: 'Choose Route E: Die Geduld — Do not risk the border; endure and wait for history to change',
          de: 'Weg E wählen: Die Geduld – Kein tödliches Risiko wagen; ausharren und warten',
        },
        hint: {
          en: 'Intentional commitment to survival, faithfulness, and waiting toward the future',
          de: 'Bewusste Entscheidung für Ausdauer und Treue über Jahre hinweg',
        },
        nextNodeId: 'camp_e_intro',
        effects: {
          setEscapeRoute: 'patience',
          updateRoute: { routeId: 'patience', discovered: true, outcome: 'selected' },
          addJournalEntries: ['route_e_patience_chosen'],
        },
      },
    ],
  },

  turning_point_route_selected: {
    id: 'turning_point_route_selected',
    locationId: 'apartment',
    paragraphs: (state) => {
      if (state.currentEscapeRoute === 'patience') {
        return [
          {
            en: 'You exhale slowly and fold Anna’s letters back inside your breast pocket. You will not throw either of your lives beneath a searchlight or into a cellar cave-in. Whatever years lie ahead—whether months, decades, or until November 1989—you have chosen Die Geduld.',
            de: 'Du atmest langsam aus und faltest Annas Briefe zurück in die Brusttasche. Du wirst euer beider Leben weder im Scheinwerferlicht noch unter einstürzender Erde aufs Spiel setzen. Wie lange die Trennung auch währt – du hast Die Geduld gewählt.',
          },
        ];
      }
      return [
        {
          en: 'Your jaw tightens as you make up your mind once and for all. You lace your boots, check your Personalausweis, and silently commit to the path your contacts trusted you with.',
          de: 'Dein Entschluss steht fest. Du schnürst die Schuhe, prüfst den Ausweis und verpflichtest dich still dem Weg, den dir deine Vertrauten eröffnet haben.',
        },
      ];
    },
    choices: [
      {
        id: 'tp_continue_daily_life',
        text: {
          en: 'Proceed to your chosen path',
          de: 'Deinen gewählten Weg antreten',
        },
        nextNodeId: (s) => {
          if (s.currentEscapeRoute === 'over_the_wall') return 'camp_a_intro';
          if (s.currentEscapeRoute === 'smuggled_out') return 'camp_b_intro';
          if (s.currentEscapeRoute === 'the_tunnel') return 'camp_c_intro';
          if (s.currentEscapeRoute === 'high_wire') return 'camp_d_intro';
          return 'camp_e_intro';
        },
      },
    ],
  },

  ...CAMPAIGN_NODES,
};

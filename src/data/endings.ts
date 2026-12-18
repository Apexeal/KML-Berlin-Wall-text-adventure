import { EndingDefinition, EndingId, GameState } from '../types/game';

function hasStrongAnnaBond(state: GameState): boolean {
  const trust = state.annaProfile?.trust ?? 80;
  const closeness =
    state.annaProfile?.closeness ?? state.relationshipWithAnna ?? 80;
  return trust >= 78 && closeness >= 75;
}

function hasKeptPromise(state: GameState, id: string): boolean {
  return Boolean(
    state.annaProfile?.promises.some((p) => p.id === id && p.status === 'kept')
  );
}

function hasBrokenPromise(state: GameState, id: string): boolean {
  return Boolean(
    state.annaProfile?.promises.some((p) => p.id === id && p.status === 'broken')
  );
}

export const ENDINGS: Record<EndingId, EndingDefinition> = {
  A1: {
    id: 'A1',
    routeId: 'over_the_wall',
    outcome: 'escape',
    title: {
      en: 'Beyond the Pankow Wire',
      de: 'Hinter dem Pankower Draht',
    },
    subtitle: {
      en: 'Campaign A · Über die Mauer — Successful Escape',
      de: 'Kampagne A · Über die Mauer – Gelungene Flucht',
    },
    paragraphs: (state) => {
      const strong = hasStrongAnnaBond(state);
      const dieterWarned = Boolean(state.storyFlags.camp_a_dieter_farewell);
      const aloneFromKlaus = Boolean(state.storyFlags.chose_continue_alone);
      const secondParagraph = aloneFromKlaus
        ? {
            en: 'In a small West Berlin police precinct you empty your pockets onto scarred oak: your blue Personalausweis, three East marks, and Anna’s worn photograph. You think silently of Klaus Richter walking back through the Prenzlauer Berg fog—hoping he made it home unseen before morning shift.',
            de: 'In einem kleinen West-Berliner Polizeirevier legst du deinen blauen Personalausweis, drei Ostmark und Annas abgegriffenes Foto auf den Tisch. Still denkst du an Klaus Richter, der im Nebel nach Prenzlauer Berg zurückging – und hoffst, er hat seine Wohnung rechtzeitig erreicht.',
          }
        : {
            en: dieterWarned
              ? 'In a small West Berlin police precinct you empty your pockets onto scarred oak: your blue Personalausweis, three East marks, and Anna’s worn photograph. You think briefly of Dieter König sitting at the Treptow bench tomorrow morning, pretending to know nothing.'
              : 'In a warm West Berlin reception station, a clerk pushes a tin cup of hot tea across the desk while verifying your Personalausweis and Anna’s Charlottenburg address.',
            de: dieterWarned
              ? 'In einem kleinen West-Berliner Polizeirevier legst du deinen blauen Personalausweis, drei Ostmark und Annas abgegriffenes Foto auf den Tisch. Kurz denkst du an Dieter König, der morgen früh im Werk Treptow sitzen und schweigen wird.'
              : 'In einer warmen Aufnahmestelle schiebt dir ein Beamter eine Tasse heißen Tee über den Tisch, während er deinen Ausweis und Annas Adresse in Charlottenburg prüft.',
          };

      return [
        {
          en: 'You hit wet cinder ballast on the western side with both palms scraped raw, rolling into elderbrush beneath an unlit railway embankment as the distant patrol’s footsteps recede behind the brick boundary wall. Seconds later, Hannes Kroll’s boots drop beside you—breathing raggedly, grinning once in the dark before waving you toward a lit Reinickendorf streetlamp.',
          de: 'Du landest mit aufgeschürften Handflächen im feuchten Schlackenschotter auf der westlichen Seite, rollst unter Holunderbüsche am dunklen Bahndamm, während die Schritte der Streife hinter der Mauer verklingen. Sekunden später landet Hannes Kroll neben dir, atmet schwer und winkt dich schweigend in Richtung einer beleuchteten Straßenlaterne in Reinickendorf.',
        },
        secondParagraph,
        strong
          ? {
              en: 'Before dawn, Anna arrives breathless at the reception stairs in Ursula’s borrowed coat, hair damp from fog. When she sees your scraped hands, she does not ask how you crossed—she simply presses her forehead against your shoulder until your heartbeat slows.',
              de: 'Noch vor Tagesanbruch steht Anna atemlos im geliehenen Mantel an der Treppe, das Haar feucht vom Nebel. Als sie deine aufgeschürften Hände sieht, fragt sie nichts – sie lehnt nur die Stirn an deine Schulter, bis dein Herz ruhiger schlägt.',
            }
          : {
              en: 'When Anna arrives in Charlottenburg later that morning, relief fills her eyes alongside a quiet tremor of distance from the worried weeks in between. You are on the same side of the concrete at last, with months of quiet healing ahead.',
              de: 'Als Anna am späten Vormittag erscheint, liegt Erleichterung in ihren Augen, gemischt mit der stillen Erschöpfung der vergangenen Wochen. Ihr steht endlich auf derselben Seite der Mauer, und die Zeit wird heilen müssen, was der Herbst erschwert hat.',
            },
      ];
    },
    voiceLines: () => [
      {
        id: 'ending_a1_line_1',
        speaker: { en: 'Anna Müller', de: 'Anna Müller' },
        audio: {
          en: '/audio/endings/ending_A1_en_1.mp3',
          de: '/audio/endings/ending_A1_de_1.mp3',
        },
        text: {
          en: '“Your coat is torn at the elbow and your hands are freezing. Let’s walk slowly, {{playerName}}. We don’t have to run anymore.”',
          de: '„Dein Mantel ist am Ärmel zerrissen und deine Hände sind eiskalt. Geh langsam, {{playerName}}. Wir müssen nicht mehr rennen.“',
        },
      },
      {
        id: 'ending_a1_line_2',
        speaker: { en: 'Hannes Kroll', de: 'Hannes Kroll' },
        audio: {
          en: '/audio/endings/ending_A1_en_2.mp3',
          de: '/audio/endings/ending_A1_de_2.mp3',
        },
        text: {
          en: '“Look after her, electrical man. Tell nobody back east which siding we took—they’ll have concrete poured there by noon.”',
          de: '„Pass auf sie auf, Elektromann. Und verlier kein Wort darüber, welches Gleis es war – bis Mittag gießen sie dort Beton.“',
        },
      },
    ],
    historicalContext: {
      en: 'Historical Note (Autumn 1961): Before concrete slabs sealed every suburban rail spur around Berlin in late 1961, dozens of Berliners—including railway workers familiar with overgrown sidings—crossed at night through incomplete wire sections in Pankow, Treptow, and Reinickendorf. The narrative characters here are fictional.',
      de: 'Historischer Hintergrund (Herbst 1961): Bevor Ende 1961 auch die äußeren Bahnanlagen vollständig mit Beton geschlossen wurden, gelang einigen Berlinern – darunter ortskundigen Eisenbahnern – nachts die Flucht durch unfertige Sperrabschnitte. Alle Figuren sind fiktiv.',
    },
    journalEntryId: 'ending_journal_A1',
  },

  A2: {
    id: 'A2',
    routeId: 'over_the_wall',
    outcome: 'caught',
    title: {
      en: 'Caught Beneath the Flare',
      de: 'Im Schein der Leuchtrakete',
    },
    subtitle: {
      en: 'Campaign A · Über die Mauer — Captured',
      de: 'Kampagne A · Über die Mauer – Gefasst',
    },
    paragraphs: (state) => [
      {
        en: 'A trip-wire hiss breaks the darkness above the coal spur. Seconds later, a magnesium flare pops white over the railway ties, turning every weed and rail bolt stark as noon. Voices shout from behind the signal box; boots crunch fast across the gravel from two directions.',
        de: 'Ein Zischen durchbricht die Dunkelheit über dem Kohlengleis. Augenblicke später zerreißt eine weiße Leuchtrakete die Nacht über den Schwellen. Rufe hallen vom Stellwerk her, Stiefel knirschen von zwei Seiten über den Schotter.',
      },
      {
        en: 'You drop flat beside the embankment rather than risk gunfire, raising empty hands as three border policemen surround the sleepers. They confiscate your pocket watch, Personalausweis, and Anna’s photograph from your inner coat pocket without raising a hand beyond handcuffs and stern orders.',
        de: 'Du drückst dich flach an die Böschung, hebst die leeren Hände, als drei Grenzpolizisten die Gleise umstellen. Sie nehmen dir Taschenuhr, Personalausweis und Annas Foto aus der Innentasche und führen dich unter knappen Befehlen ab.',
      },
      {
        en: state.storyFlags.chose_continue_alone
          ? 'In the grey interrogation room, you mention no names—neither Klaus Richter’s nor anyone else’s—insisting you walked the Pankow tracks entirely alone. Weeks later, through Aunt Hannelore’s hushed word to Charlottenburg, Anna learns why your letters stopped—and refuses to leave Berlin while you remain behind prison walls.'
          : state.storyFlags.camp_a_protected_hannes
            ? 'In the grey interrogation room, you insist you walked the Pankow tracks alone from memory. Weeks later, through Aunt Hannelore’s hushed word to Charlottenburg, Anna learns why your letters stopped—and refuses to move away from Berlin while you remain behind prison walls.'
            : 'In the grey interrogation room, fluorescent tubes hum until morning while a stenographer records every shift and address you ever kept. Months of imprisonment follow before Aunt Hannelore finally manages to send Anna word of your sentence.',
        de: state.storyFlags.chose_continue_alone
          ? 'Im grauen Verhörraum nennst du keinen einzigen Namen – weder Klaus Richter noch sonst jemanden – und bleibst dabei, allein zu den Gleisen gegangen zu sein. Wochen später erfährt Anna über Tante Hannelore, warum keine Briefe mehr kamen – und weigert sich, Berlin zu verlassen, solange du in Haft sitzt.'
          : state.storyFlags.camp_a_protected_hannes
            ? 'Im grauen Verhörraum bleibst du dabei, das Gleis allein aufgesucht zu haben. Wochen später erfährt Anna über Tante Hannelore, warum keine Briefe mehr kamen – und weigert sich, Berlin zu verlassen, solange du in Haft sitzt.'
            : 'Im grauen Verhörraum surren die Leuchtstoffröhren bis zum Morgen, während jede Adresse protokolliert wird. Lange Monate Haft folgen, bis Tante Hannelore Anna endlich Nachricht schicken kann.',
      },
    ],
    voiceLines: () => [
      {
        id: 'ending_a2_line_1',
        speaker: { en: 'Anna Müller (Weeks Later)', de: 'Anna Müller (Wochen später)' },
        audio: {
          en: '/audio/endings/ending_A2_en_1.mp3',
          de: '/audio/endings/ending_A2_de_1.mp3',
        },
        text: {
          en: '“Hannelore told me this morning what happened at Pankow. Listen to me wherever they have taken you, {{playerName}}: I am keeping your place at the window, and I am not letting go.”',
          de: '„Hannelore hat mir heute früh berichtet, was in Pankow geschehen ist. Hör mir zu, wo immer du bist, {{playerName}}: Ich halte deinen Platz frei und gebe dich nicht auf.“',
        },
      },
    ],
    historicalContext: {
      en: 'Historical Note (Autumn 1961): Under GDR law and the September 1961 Defense Directives, attempted unauthorized border crossing (“Republikflucht”) carried harsh interrogation and multi-year prison sentences under Paragraph 8 of the Passport Act.',
      de: 'Historischer Hintergrund (Herbst 1961): Versuchte „Republikflucht“ wurde nach dem Passgesetz und den verschärften Sicherheitsrichtlinien vom Herbst 1961 mit Verhören und mehrjährigen Freiheitsstrafen geahndet.',
    },
    journalEntryId: 'ending_journal_A2',
  },

  B1: {
    id: 'B1',
    routeId: 'smuggled_out',
    outcome: 'escape',
    title: {
      en: 'Through the Barrier in Silence',
      de: 'Schweigend durch den Schlagbaum',
    },
    subtitle: {
      en: 'Campaign B · Im Kofferraum — Successful Escape',
      de: 'Kampagne B · Im Kofferraum – Gelungene Flucht',
    },
    paragraphs: (state) => {
      const strong = hasStrongAnnaBond(state);
      return [
        {
          en: 'For twelve endless minutes at the checkpoint, the van smells of ether, damp wool, and cold steel. Through the partition board you hear Martin Brandt’s calm, unhurried voice joking mildly about hospital laundry schedules while an inspector’s boot steps onto the rear bumper—and steps back down.',
          de: 'Zwölf endlose Minuten lang riecht der Laderaum nach Äther, feuchter Wolle und kaltem Blech. Durch die Trennwand hörst du Martin Brandts ruhige, gelassene Stimme über Krankenhauswäsche plaudern, während ein Posten kurz auf die Stoßstange tritt – und wieder absteigt.',
        },
        {
          en: 'Five blocks past the crossing barrier, the van turns into a quiet Kreuzberg cobble courtyard. Martin unlocks the rear latches with steady hands, lets out a long breath you didn’t realize he was holding, and clasps your shoulder once before turning his empty crates back toward the eastern checkpoint.',
          de: 'Fünf Querstraßen hinter dem Übergang biegt der Wagen in einen stillen Kreuzberger Hof. Martin öffnet die Riegel mit ruhiger Hand, atmet tief aus und drückt dir einmal fest die Schulter, bevor er mit den leeren Kisten zurück Richtung Ost-Berlin fährt.',
        },
        strong
          ? {
              en: 'From a coin telephone beside the corner pharmacy you dial the Savignyplatz bookshop. When Frau Kröger hands over the receiver, Anna’s voice breaks mid-sentence—and twenty minutes later you see her running up the steps of Savignyplatz S-Bahn without even remembering her scarf.',
              de: 'Von einer Telefonzelle neben der Apotheke wählst du die Nummer der Buchhandlung am Savignyplatz. Als Anna den Hörer übernimmt, bricht ihre Stimme mitten im Satz – zwanzig Minuten später läuft sie dir ohne Schal über den Bahnhofsvorplatz entgegen.',
            }
          : {
              en: 'You reach the bookshop near Savignyplatz before dusk. Anna steps out from behind the wooden counter pale with disbelief; standing together beneath the streetlights, you both realize how gently you will need to rebuild what distance bruised.',
              de: 'Vor Einbruch der Dämmerung erreichst du den kleinen Buchladen am Savignyplatz. Anna tritt blass vor Unglauben hinter dem Ladentisch hervor – gemeinsam unter den Straßenlaternen spürt ihr, wie behutsam ihr das Vertrauen wieder aufbauen werdet.',
            },
      ];
    },
    voiceLines: () => [
      {
        id: 'ending_b1_line_1',
        speaker: { en: 'Martin Brandt', de: 'Martin Brandt' },
        audio: {
          en: '/audio/endings/ending_B1_en_1.mp3',
          de: '/audio/endings/ending_B1_de_1.mp3',
        },
        text: {
          en: '“Tell Frau Lindner nothing when you write to Potsdam, just that the parcel arrived whole. Good luck to you and your Anna, {{playerName}}.”',
          de: '„Schreib nichts über mich nach Potsdam, nur dass das Päckchen heil angekommen ist. Alles Gute für dich und Anna, {{playerName}}.“',
        },
      },
      {
        id: 'ending_b1_line_2',
        speaker: { en: 'Anna Müller', de: 'Anna Müller' },
        audio: {
          en: '/audio/endings/ending_B1_en_2.mp3',
          de: '/audio/endings/ending_B1_de_2.mp3',
        },
        text: {
          en: '“I kept looking at the door every evening at six, hoping without daring to hope. You’re really standing here.”',
          de: '„Jeden Abend um sechs habe ich zur Tür geblickt und kaum zu hoffen gewagt. Du stehst wirklich hier.“',
        },
      },
    ],
    historicalContext: {
      en: 'Historical Note (1961): In the first autumn after the Wall’s construction, licensed delivery vehicles and special-permit transports remained among the very few vehicles crossing checkpoints, before mirror checks, undercarriage ramps, and stricter cargo seals ended most concealed crossings.',
      de: 'Historischer Hintergrund (1961): Im ersten Herbst nach dem Mauerbau passierten noch vereinzelte Versorgungs- und Sondertransporte die Kontrollpunkte, bevor Spiegelkontrollen und verschärfte Ladungsprüfungen solche Verstecke nahezu unmöglich machten.',
    },
    journalEntryId: 'ending_journal_B1',
  },

  B2: {
    id: 'B2',
    routeId: 'smuggled_out',
    outcome: 'caught',
    title: {
      en: 'Opened at the Barrier',
      de: 'Geöffnet am Schlagbaum',
    },
    subtitle: {
      en: 'Campaign B · Im Kofferraum — Captured',
      de: 'Kampagne B · Im Kofferraum – Entdeckt',
    },
    paragraphs: (state) => [
      {
        en: 'At the checkpoint gate, a senior sergeant notices an ink correction on the afternoon clinic manifest—or recognizes your address district from an earlier inquiry—and orders every crate lifted onto the concrete curb.',
        de: 'Am Schlagbaum bemerkt ein Oberfeldwebel eine Ungenauigkeit auf dem Frachtschein – oder ein Hinweis aus früheren Kontrollen hat Misstrauen geweckt – und lässt jede Kiste einzeln auf den Beton heben.',
      },
      {
        en: 'When the false crate lid swings back, there is no betrayal in Martin Brandt’s face—only grey, stunned silence as border officers order him away from the cab and pull you calmly onto the tarmac. He took the risk honestly beside you, and both of you now stand under the same state’s hand.',
        de: 'Als der verschraubte Deckel aufgeht, liegt kein Verrat in Martin Brandts Gesicht – nur bleiches Entsetzen, als Posten ihn vom Fahrerhaus fortführen und dich ruhig auf den Asphalt geleiten. Martin hat dir ehrlich beigestanden; nun trifft die Härte der Grenze euch beide.',
      },
      {
        en: state.storyFlags.camp_b_spared_lindner
          ? 'During questioning, you take full blame for climbing into the yard truck unseen, sparing Frau Lindner’s name from the file. Weeks later Anna hears in Charlottenburg that you are alive in custody, keeping your photograph pressed between bookshop pages.'
          : 'Long weeks in pre-trial detention follow while investigators trace every stairwell neighbor in Prenzlauer Berg. Across the border, Anna waits through months of silence until Sabine dares send indirect word via Potsdam.',
        de: state.storyFlags.camp_b_spared_lindner
          ? 'Im Verhör bestehst du darauf, unbemerkt auf dem Hof in den Wagen geklettert zu sein, um Frau Lindners Namen herauszuhalten. Wochen später erfährt Anna in Charlottenburg, dass du in Haft bist, und bewahrt dein Foto zwischen den Buchseiten.'
          : 'Lange Wochen der Untersuchungshaft folgen, während jedes Detail im Haus geprüft wird. Auf der anderen Seite wartet Anna durch schweigende Monate, bis Sabine vorsichtig Nachricht über Potsdam sendet.',
      },
    ],
    voiceLines: () => [
      {
        id: 'ending_b2_line_1',
        speaker: { en: 'Martin Brandt (At the Gate)', de: 'Martin Brandt (Am Kontrollpunkt)' },
        audio: {
          en: '/audio/endings/ending_B2_en_1.mp3',
          de: '/audio/endings/ending_B2_de_1.mp3',
        },
        text: {
          en: '“Keep your voice steady, {{playerName}}. Don’t give them a single neighbor’s name inside there.”',
          de: '„Bleib ruhig, {{playerName}}. Nenn ihnen dort drinnen keinen einzigen Namen aus dem Haus.“',
        },
      },
    ],
    historicalContext: {
      en: 'Historical Note (1961): Concealed vehicle crossings carried severe penalties for both passenger and driver, often resulting in years of imprisonment in facilities such as Hohenschönhausen, Brandenburg-Görden, or Bautzen.',
      de: 'Historischer Hintergrund (1961): Entdeckte Fluchthilfe im Fahrzeug zog für Flüchtende wie Fahrer langjährige Haftstrafen nach sich.',
    },
    journalEntryId: 'ending_journal_B2',
  },

  C1: {
    id: 'C1',
    routeId: 'the_tunnel',
    outcome: 'escape',
    title: {
      en: 'Daylight in the Cellar',
      de: 'Tageslicht im Keller',
    },
    subtitle: {
      en: 'Campaign C · Der Tunnel — Successful Escape',
      de: 'Kampagne C · Der Tunnel – Gelungene Flucht',
    },
    paragraphs: (state) => {
      const strong = hasStrongAnnaBond(state);
      return [
        {
          en: 'Clay gives way behind the last wooden prop. Cool basement air rushes past your face, smelling of coal dust and laundry soap rather than wet earth. Hands reach down from the western opening—Friedrich Weber pulls you clear onto dry stone flags, then turns back at once to hoist Klara Hoffmann and Heinrich Voss beside you.',
          de: 'Hinter der letzten Holzstütze bricht der feuchte Lehm durch. Kühle Kellerluft schlägt dir entgegen, riecht nach Kohlenstaub und Seife statt nach nasser Erde. Hände greifen herab: Friedrich Weber zieht dich auf trockene Steinplatten und hilft sofort Klara Hoffmann und Heinrich Voss hinterher.',
        },
        {
          en: 'For ten seconds nobody in the basement speaks; five mud-streaked strangers and friends stand panting around a single bare bulb, counting each other’s faces to be sure everyone made it out before sealing the trapdoor.',
          de: 'Zehn Sekunden lang spricht in dem Keller niemand; lehmverschmiert steht ihr unter einer nackten Glühbirne, zählt einander still, ehe die Bodenluke geschlossen wird.',
        },
        strong
          ? {
              en: 'Two hours later, after washing clay from your wrists in Friedrich Weber’s flat, you walk up Savignyplatz just as Anna steps off the bus in a grey wool scarf. She drops her shopping net right onto the wet pavement before wrapping both arms around your neck.',
              de: 'Zwei Stunden später, nachdem du dir in Friedrich Webers Wohnung den Lehm von den Händen gewaschen hast, gehst du zum Savignyplatz, genau als Anna aus dem Bus steigt. Ihre Einkaufstasche fällt aufs nasse Pflaster, ehe sie beide Arme um deinen Hals schlägt.',
            }
          : {
              en: 'Later that evening in Charlottenburg, scrubbed clean of northern clay, you knock softly on Ursula’s door. Anna opens it with quiet tears of relief—shocked and deeply moved that you came out alive through the earth.',
              de: 'Am Abend klopfst du in Charlottenburg an Ursulas Wohnungstür. Anna öffnet mit stillen Tränen der Erleichterung – fassungslos und dankbar, dass du lebend durch die Erde gelangt bist.',
            },
      ];
    },
    voiceLines: () => [
      {
        id: 'ending_c1_line_1',
        speaker: { en: 'Friedrich Weber', de: 'Friedrich Weber' },
        audio: {
          en: '/audio/endings/ending_C1_en_1.mp3',
          de: '/audio/endings/ending_C1_de_1.mp3',
        },
        text: {
          en: '“Count off—one through five, everyone up. Clean your boots upstairs before stepping onto the street, and welcome to the West.”',
          de: '„Durchzählen – alle fünf oben. Putzt euch oben die Stiefel ab, bevor ihr auf die Straße tretet, und willkommen im Westen.“',
        },
      },
      {
        id: 'ending_c1_line_2',
        speaker: { en: 'Anna Müller', de: 'Anna Müller' },
        audio: {
          en: '/audio/endings/ending_C1_en_2.mp3',
          de: '/audio/endings/ending_C1_de_2.mp3',
        },
        text: {
          en: '“There’s still clay behind your ear, {{playerName}}. Come inside where it’s warm—you never have to go back down into the dark.”',
          de: '„Du hast noch Lehm hinter dem Ohr, {{playerName}}. Komm rein ins Warme – du musst nie wieder ins Dunkel hinab.“',
        },
      },
    ],
    historicalContext: {
      en: 'Historical Note (1961–1964): Inspired loosely by the documented history of Berlin escape tunnels dug between northern East Berlin and West Berlin cellars in Wedding and Charlottenburg by students, engineers, and separated families. All characters, groups, and gallery details here are entirely fictional.',
      de: 'Historischer Hintergrund (1961–1964): Frei inspiriert von den historischen Fluchttunneln unter der Berliner Grenze zwischen Wedding und Mitte. Alle Gruppen, Namen und Schauplätze dieser Geschichte sind fiktiv.',
    },
    journalEntryId: 'ending_journal_C1',
  },

  C2: {
    id: 'C2',
    routeId: 'the_tunnel',
    outcome: 'caught',
    title: {
      en: 'Bootsteps Above the Cellar',
      de: 'Stiefel über dem Kellergewölbe',
    },
    subtitle: {
      en: 'Campaign C · Der Tunnel — Captured',
      de: 'Kampagne C · Der Tunnel – Gefasst',
    },
    paragraphs: () => [
      {
        en: 'Halfway across the last gallery brace, cold groundwater surges through sandy loam while heavy boots and barking commands echo directly above the eastern cellar stairwell. The exit signal from Friedrich Weber never arrives—because someone at street level spotted wet clay carried out too late.',
        de: 'Auf halbem Weg unter dem letzten Stützholz dringt kaltes Grundwasser durch den sandigen Lehm, während über der östlichen Kellertreppe schwere Stiefel und Rufe hallen. Friedrich Webers Klopfzeichen bleibt aus – auf Straßenniveau hat eine Streife den Keller entdeckt.',
      },
      {
        en: 'Heinrich Voss calls everyone calmly backward to prevent a collapse in the damp earth. Emerging into the basement under blinding flashlights, you and Klara surrender quietly so no timber gives way above anyone still crawling.',
        de: 'Heinrich Voss ruft alle ruhig zurück, damit niemand im feuchten Erdreich verschüttet wird. Im Kellerlicht der Taschenlampen ergebt ihr euch besonnen, damit kein Stützholz nachgibt.',
      },
      {
        en: 'In custody, separation from the others becomes immediate. On the western side, Friedrich Weber seals the abandoned cellar shaft in silence, leaving Anna with nothing but an unanswered wait until word slips out through family letters weeks later.',
        de: 'In der Haft werdet ihr sofort getrennt. Auf westlicher Seite verschließt Friedrich Weber schweigend den unvollendeten Zugang, und Anna wartet wochenlang vergebens auf Nachricht, bis endlich ein Umweg-Brief Gewissheit bringt.',
      },
    ],
    voiceLines: () => [
      {
        id: 'ending_c2_line_1',
        speaker: { en: 'Heinrich Voss', de: 'Heinrich Voss' },
        audio: {
          en: '/audio/endings/ending_C2_en_1.mp3',
          de: '/audio/endings/ending_C2_de_1.mp3',
        },
        text: {
          en: '“Back out slowly—single file, don’t panic. Nobody gets buried down here tonight.”',
          de: '„Langsam zurück – einzeln, keine Panik. Heute wird hier unten niemand verschüttet.“',
        },
      },
    ],
    historicalContext: {
      en: 'Historical Note (1961–1964): Many real Berlin tunnel efforts failed due to groundwater seepage, cave-ins, or surveillance of eastern cellar entrances before completion, leading to arrest for organizers and diggers.',
      de: 'Historischer Hintergrund (1961–1964): Viele historische Tunnelvorhaben scheiterten an Grundwasser, Einsturzgefahr oder der Entdeckung der östlichen Einstiege und führten zu Festnahmen.',
    },
    journalEntryId: 'ending_journal_C2',
  },

  D1: {
    id: 'D1',
    routeId: 'high_wire',
    outcome: 'reunited',
    title: {
      en: 'Both Hands on the Roof',
      de: 'Beide Hände am Giebel',
    },
    subtitle: {
      en: 'Campaign D · Der Drahtseilakt — Reunited',
      de: 'Kampagne D · Der Drahtseilakt – Wiedervereint',
    },
    paragraphs: (state) => {
      const hasCherryMem = state.unlockedMemories.some(
        (m) => m.id === 'mem_mueggelsee_photo'
      );
      const hasBookshopMem = state.unlockedMemories.some(
        (m) => m.id === 'mem_bookshop_umbrella'
      );
      const keptPromise = hasKeptPromise(state, 'promise_stay_steady');
      return [
        {
          en: 'Beneath a starless October drizzle above the canal gables, the shaded pocket lamp on the western parapet blinks twice—Anna’s exact agreed signal, never rushed, waiting until the street patrol below rounds the corner brick pier.',
          de: 'Unter einem sternlosen Oktoberniesel hoch über den Kanalspeichern blinkt die abgeschirmte Taschenlampe am westlichen Giebel zweimal auf – genau Annas vereinbartes Zeichen, ruhig abgewartet, bis die Streife unten um den Brückenpfeiler biegt.',
        },
        {
          en: hasCherryMem
            ? 'Stepping onto the narrow timber span with steady hands, you hear Anna whisper your name across the gap—laughing softly between tears as you reach the western stone ledge: “You still never leave the house without waxed paper in your pocket, do you?”'
            : hasBookshopMem
              ? 'Reaching the western stone parapet where Anna grips your wool sleeve with both hands, she whispers fiercely against your collar: “Never make me wait under a shared awning alone again.”'
              : 'Crossing cleanly onto the western parapet, you feel Anna’s cold fingers catch your coat sleeves before your boots even settle on dry slate.',
          de: hasCherryMem
            ? 'Als du mit ruhigen Händen die westliche Steinbrüstung erreichst, flüstert Anna deinen Namen zwischen Lachen und Tränen: „Du hast wohl immer noch Butterbrotpapier in der Manteltasche, was?“'
            : hasBookshopMem
              ? 'Als du den westlichen Giebel erreichst, greift Anna mit beiden Händen deinen Ärmel und flüstert an deinem Kragen: „Lass mich nie wieder allein im Regen unter einem Vordach warten.“'
              : 'Sobald deine Stiefel auf dem westlichen Schiefer aufsetzen, fassen Annas kalte Finger bereits deinen Mantelärmel.',
        },
        {
          en: keptPromise
            ? 'Inside Aunt Hannelore’s relayed scarf and Ursula’s uncle’s quiet stairwell below, Anna presses her palm to your cheek: you kept every promise you made her since August, and the divided city can no longer reach either of you.'
            : 'Descending silently into the Charlottenburg stairwell together, Anna exhales beside you—both of you scarred by two endless months, yet standing hand in hand at last in the cool Berlin night.',
          de: keptPromise
            ? 'Auf der Treppe hinab in die Charlottenburger Nacht legt Anna ihre Hand an deine Wange: Du hast jedes Versprechen seit August gehalten, und die geteilte Stadt kann euch nichts mehr anhaben.'
            : 'Als ihr still die Charlottenburger Stufen hinabsteigt, atmet Anna tief aus – gezeichnet von zwei endlosen Monaten, doch endlich Hand in Hand in der kühlen Berliner Nacht.',
        },
      ];
    },
    voiceLines: () => [
      {
        id: 'ending_d1_line_1',
        speaker: { en: 'Anna Müller', de: 'Anna Müller' },
        audio: {
          en: '/audio/endings/ending_D1_en_1.mp3',
          de: '/audio/endings/ending_D1_de_1.mp3',
        },
        text: {
          en: '“I waited for the patrol’s shadow to clear before I flashed—I told you I wouldn’t do this blind, {{playerName}}. Hold onto me now. Don’t let go.”',
          de: '„Ich habe gewartet, bis der Schatten der Streife vorbei war – ich sagte doch, ich gehe nicht blind vor, {{playerName}}. Halt mich fest. Lass nicht mehr los.“',
        },
      },
      {
        id: 'ending_d1_line_2',
        speaker: { en: 'Anna Müller', de: 'Anna Müller' },
        audio: {
          en: '/audio/endings/ending_D1_en_2.mp3',
          de: '/audio/endings/ending_D1_de_2.mp3',
        },
        text: {
          en: '“Tomorrow we’ll write a postcard with nothing dangerous on it—just so Sabine and Aunt Hannelore know we’re safe.”',
          de: '„Morgen schreiben wir eine völlig harmlose Postkarte – damit Sabine und Tante Hannelore wissen, dass wir in Sicherheit sind.“',
        },
      },
    ],
    historicalContext: {
      en: 'Historical Note: This storyline is entirely fictional, evoking the precarious personal courage and mutual reliance of divided Berlin families in 1961 without depicting real operational methods.',
      de: 'Historischer Hintergrund: Diese Geschichte ist vollständig fiktiv und spiegelt den persönlichen Mut und Zusammenhalt getrennter Berliner Familien im Herbst 1961 wider.',
    },
    journalEntryId: 'ending_journal_D1',
  },

  D2: {
    id: 'D2',
    routeId: 'high_wire',
    outcome: 'caught',
    title: {
      en: 'Stopped Before the Gap',
      de: 'Gestoppt vor dem Abgrund',
    },
    subtitle: {
      en: 'Campaign D · Der Drahtseilakt — Captured',
      de: 'Kampagne D · Der Drahtseilakt – Gefasst',
    },
    paragraphs: (state) => {
      const broken = hasBrokenPromise(state, 'promise_stay_steady');
      return [
        {
          en: broken
            ? 'Half-blinded by haste, you climb toward the eastern ridge before Anna’s pocket lamp flashes clear. Across the black canal gap, Anna waves frantically for you to step back—yet a patrol searchlight sweeps upward across the wet slate tiles.'
            : 'Just as you step onto the eastern attic sill awaiting Anna’s flash, heavy voices ring out on the stairwell behind you—a night patrol checking locked warehouse attics sweeps its beam straight across the gable eaves.',
          de: broken
            ? 'Getrieben von Ungeduld steigst du auf das östliche Dach, bevor Annas Lampe das vereinbarte Zeichen gibt. Drüben winkt Anna verzweifelt zurück – da streicht bereits ein Suchscheinwerfer über die nassen Schieferziegel.'
            : 'Gerade als du auf das östliche Dachfenster trittst und auf Annas Zeichen wartest, hallen Stimmen im Treppenhaus hinter dir – eine Nachtstreife leuchtet den Speicher ab und erfasst den Giebel.',
        },
        {
          en: 'You freeze peacefully with empty hands raised as officers pull you back inside off the steep tiles. Across the dark water, Anna watches from the Charlottenburg roof in silent agony, biting her knuckle so no cry betrays Aunt Hannelore’s side.',
          de: 'Du bleibst mit erhobenen Händen ruhig stehen, während Posten dich von den steilen Ziegeln ins Innere zurückziehen. Auf der anderen Seite sieht Anna vom Charlottenburger Dach aus zu, die Hand vor dem Mund, um keinen Schrei laut werden zu lassen.',
        },
        {
          en: 'Hours later, when Ursula’s uncle gently leads Anna downstairs, she refuses to return her spare key or fold away your letters—vowing silently to wait through every winter until the gates open.',
          de: 'Stunden später, als Ursulas Onkel Anna behutsam vom Dach geleitet, weigert sie sich, deine Briefe wegzuschließen – entschlossen, jeden Winter durchzuhalten, bis sich die Tore eines Tages öffnen.',
        },
      ];
    },
    voiceLines: () => [
      {
        id: 'ending_d2_line_1',
        speaker: { en: 'Anna Müller (Charlottenburg Roof)', de: 'Anna Müller (Dach in Charlottenburg)' },
        audio: {
          en: '/audio/endings/ending_D2_en_1.mp3',
          de: '/audio/endings/ending_D2_de_1.mp3',
        },
        text: {
          en: '“No—step back inside, don’t move! Please don’t let them hurt you, {{playerName}}… I saw them take you off the roof. I will wait for you as long as it takes.”',
          de: '„Nein – tritt zurück, beweg dich nicht! Bitte lass dir nichts geschehen, {{playerName}}… Ich habe gesehen, wie sie dich vom Dach holten. Ich warte auf dich, so lange es dauert.“',
        },
      },
    ],
    historicalContext: {
      en: 'Historical Note: Border security units routinely searched attics, rooftops, and waterfront warehouses near sector boundaries throughout autumn 1961. All characters and events here are fictional.',
      de: 'Historischer Hintergrund: Grenztruppen und Polizei kontrollierten im Herbst 1961 regelmäßig Dachböden und Speicher nahe der Sektorengrenze. Alle Personen sind fiktiv.',
    },
    journalEntryId: 'ending_journal_D2',
  },

  E1: {
    id: 'E1',
    routeId: 'patience',
    outcome: 'wall_falls',
    title: {
      en: 'November 9, 1989',
      de: '9. November 1989',
    },
    subtitle: {
      en: 'Campaign E · Die Geduld — The Wall Falls',
      de: 'Kampagne E · Die Geduld – Der Fall der Mauer',
    },
    paragraphs: (state) => {
      const strong = hasStrongAnnaBond(state);
      const sentCount = state.annaProfile?.lettersSentCount ?? 0;
      const keptSteady = hasKeptPromise(state, 'promise_stay_steady');
      const loyal = strong && sentCount >= 3;

      return [
        {
          en: 'At twenty-three minutes past eleven on the night of November 9, 1989, the iron barrier at Bornholmer Straße swings upward into the floodlit mist. Twenty-eight years and eighty-eight days after August 13, 1961, thousands of Berliners surge laughing and weeping across the bridge into West Berlin—and you walk shoulder-to-shoulder beside Dieter König, grey-haired now at fifty-one, both of you stunned silent by the cold autumn air.',
          de: 'Um dreiundzwanzig Uhr dreißig am 9. November 1989 hebt sich der Schlagbaum an der Bornholmer Straße in den flutlichthellen Nebel. Achtundzwanzig Jahre nach dem 13. August 1961 strömen Tausende lachend und weinend über die Brücke nach West-Berlin – und du gehst Seite an Seite mit Dieter König, der nun ergraut ist, sprachlos in der kalten Novemberluft.',
        },
        loyal || keptSteady
          ? {
              en: 'Inside your coat pocket sits an old tin box holding thirty years of letters—and a recent autumn postcard sent from Charlottenburg. When you step out of the crowd near Zoo Station toward Savignyplatz after midnight, the small bookshop’s bell still rings. Anna, forty-seven now with silver threads at her temples, looks up from beside the counter—and neither of you speaks for a full minute before she reaches out for your hand.',
              de: 'In deiner Manteltasche steckt eine alte Blechdose mit Briefen aus fast drei Jahrzehnten. Als du nach Mitternacht vom Bahnhof Zoo zum Savignyplatz gehst, brennt in der kleinen Buchhandlung noch Licht. Anna, nun siebenundvierzig, mit ersten silbernen Fäden im Haar, blickt hinter dem Tresen auf – eine ganze Minute lang fällt kein Wort, ehe sie deine Hand greift.',
            }
          : {
              en: 'Inside your pocket lies a faded 1960 photograph from Müggelsee—kept through decades in which scarce letters grew thin and two separate lives grew gray on opposite sides of Berlin. Beneath the floodlights near Savignyplatz, you stand outside the dark bookshop window and whisper thank you to the night—grateful that you both survived to see the streets open at last.',
              de: 'In deiner Tasche liegt noch das verblasste Foto vom Müggelsee von 1960 – aufbewahrt über Jahrzehnte hinweg, in denen Briefe seltener wurden und zwei Leben getrennt weiterliefen. Unter den Lichtern am Savignyplatz stehst du vor dem dunklen Buchladenfenster und atmest tief aus – dankbar, diesen Morgen noch zu erleben.',
            },
      ];
    },
    voiceLines: (state) => {
      const strong = hasStrongAnnaBond(state) && (state.annaProfile?.lettersSentCount ?? 0) >= 3;
      if (strong) {
        return [
          {
            id: 'ending_e1_line_1',
            speaker: { en: 'Anna Müller (November 1989)', de: 'Anna Müller (November 1989)' },
            audio: {
              en: '/audio/endings/ending_E1_en_1.mp3',
              de: '/audio/endings/ending_E1_de_1.mp3',
            },
            text: {
              en: '“Twenty-eight years, {{playerName}}… and I never threw away a single stamp from Prenzlauer Berg. Come sit down—we have an entire lifetime left to catch up on.”',
              de: '„Achtundzwanzig Jahre, {{playerName}}… und ich habe keine einzige Briefmarke aus Prenzlauer Berg weggeworfen. Setz dich – wir haben noch ein ganzes Leben nachzuholen.“',
            },
          },
          {
            id: 'ending_e1_line_2',
            speaker: { en: 'Dieter König', de: 'Dieter König' },
            audio: {
              en: '/audio/endings/ending_E1_en_2.mp3',
              de: '/audio/endings/ending_E1_de_2.mp3',
            },
            text: {
              en: '“Who would’ve believed it in Hall 3 back in sixty-one? Go on, old friend—the tram isn’t stopping at Friedrichstraße tonight.”',
              de: '„Wer hätte das einundsechzig in Halle 3 geglaubt? Geh schon, alter Freund – heute hält die Bahn an keiner Grenze mehr.“',
            },
          },
        ];
      }
      return [
        {
          id: 'ending_e1_line_1',
          speaker: { en: 'Dieter König (Bornholmer Straße)', de: 'Dieter König (Bornholmer Straße)' },
          audio: {
            en: '/audio/endings/ending_E1_en_1.mp3',
            de: '/audio/endings/ending_E1_de_1.mp3',
          },
          text: {
            en: '“We outlasted concrete, {{playerName}}. Look at the street—it’s just Berlin again.”',
            de: '„Wir haben den Beton überdauert, {{playerName}}. Sieh dir die Straße an – es ist einfach wieder Berlin.“',
          },
        },
      ];
    },
    historicalContext: {
      en: 'Confirmed Historical Event (November 9, 1989): At 23:30 at Bornholmer Straße—and across Berlin shortly thereafter—East German border officers opened the crossing gates without violence after crowds assembled following the evening press conference. Over the next year, Germany moved toward peaceful reunification on October 3, 1990.',
      de: 'Gesicherte Zeitgeschichte (9. November 1989): Um 23:30 Uhr öffneten die Grenzbeamten am Übergang Bornholmer Straße – und kurz darauf an allen Übergängen Berlins – friedlich die Schlagbäume für die wartenden Menschenmengen.',
    },
    journalEntryId: 'ending_journal_E1',
  },
};

export const ALL_ENDING_IDS: EndingId[] = [
  'A1',
  'A2',
  'B1',
  'B2',
  'C1',
  'C2',
  'D1',
  'D2',
  'E1',
];

export function getEndingById(id: EndingId): EndingDefinition {
  return ENDINGS[id];
}

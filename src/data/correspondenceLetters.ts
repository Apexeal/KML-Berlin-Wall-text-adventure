import { JournalEntry, Letter } from '../types/game';

/**
 * Phase 8 Persistent Correspondence expansion.
 * Covers ordinary daily life letters, cross-campaign reply pairs,
 * memory/promise/situation-aware letters, and correspondence-linked Heat events.
 *
 * All letters persist across every campaign in the permanent Correspondence Archive.
 * Original texts are preserved verbatim once archived.
 */
export const CORRESPONDENCE_LETTER_TEMPLATES: Record<string, Letter> = {
  // ---------------------------------------------------------------------------
  // PERIODIC ORDINARY-LIFE LETTERS (cross-campaign, any route)
  // ---------------------------------------------------------------------------
  anna_corr_savignyplatz_autumn: {
    id: 'anna_corr_savignyplatz_autumn',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-09-09',
    writtenDate: '1961-09-06',
    postmark: {
      en: 'Berlin-Charlottenburg · forwarded via Potsdam',
      de: 'Berlin-Charlottenburg · über Potsdam weitergeleitet',
    },
    subject: {
      en: 'Chestnuts along Savignyplatz',
      de: 'Kastanien am Savignyplatz',
    },
    body: {
      en: `My dearest {{playerName}},\n\nI swept a whole basket of wet chestnut leaves off the bookshop steps this morning before Frau Kröger unlocked the shutters. Two students from the Technical University stopped inside for French paperbacks and spent twenty minutes arguing softly over whether rain makes Charlottenburg smell like coal or wet linen.\n\nUrsula lent me her blue wool cardigan until my mother’s parcel reaches us—if parcels ever move quickly again. Write me something plain and ordinary when you find ink. Even hearing what you ate for supper steadies the whole week.\n\nAlways yours,\nAnna`,
      de: `Mein liebster {{playerName}},\n\nich habe heute früh vor dem Aufschließen einen ganzen Korb nasser Kastanienblätter vor der Buchhandlung weggefegt. Zwei Studenten kamen wegen französischer Taschenbücher herein und stritten leise, ob Regen in Charlottenburg nach Kohle oder feuchtem Leinen riecht.\n\nUrsula hat mir ihre blaue Strickjacke geliehen, bis Mutters Päckchen ankommt – falls Päckchen überhaupt wieder schneller gehen. Schreib mir etwas ganz Gewöhnliches, sobald du Papier hast. Schon zu lesen, was es abends bei dir gab, beruhigt die ganze Woche.\n\nImmer deine\nAnna`,
    },
    direction: 'incoming',
    read: false,
    topic: 'ordinary_life',
  },

  anna_corr_rain_jacket: {
    id: 'anna_corr_rain_jacket',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-09-16',
    writtenDate: '1961-09-13',
    postmark: {
      en: 'Unstamped slip inside Potsdam parcel',
      de: 'Unfrankierter Zettel in einem Päckchen über Potsdam',
    },
    subject: {
      en: 'Two umbrellas & a dry table',
      de: 'Zwei Schirme & ein trockener Tisch',
    },
    body: {
      en: `Dearest {{playerName}},\n\nIt poured straight through lunch today, and standing under the bookshop awning while water dripped off the green metal sign made me smile right out loud—remembering how we squeezed under one crooked umbrella last spring with wet sleeves and ruined tram tickets.\n\nFrau Kröger teased me for humming while shelving poetry. I didn’t tell her I was thinking of Dunckerstraße, of your kettle whistling too early, and of how quiet our Sunday mornings felt. Keep your boots dry as autumn sharpens. I am still right here waiting for your next sheet.\n\nWith all my love,\nAnna`,
      de: `Liebster {{playerName}},\n\nheute hat es den ganzen Mittag über geregnet. Als ich unter dem Vordach der Buchhandlung stand, musste ich plötzlich laut lächeln – ich dachte an jenen Nachmittag im Frühjahr, als wir mit nassen Ärmeln und aufgeweichten Fahrscheinen unter einem einzigen verbogenen Schirm standen.\n\nFrau Kröger zog mich auf, weil ich beim Einsortieren der Gedichtbände summte. Ich habe ihr nicht gesagt, dass ich an die Dunckerstraße dachte und an unsere ruhigen Sonntagmorgen. Halt deine Stiefel trocken. Ich warte hier auf deinen nächsten Brief.\n\nIn Liebe,\nAnna`,
    },
    direction: 'incoming',
    read: false,
    topic: 'memory',
  },

  anna_corr_winter_books: {
    id: 'anna_corr_winter_books',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-09-25',
    writtenDate: '1961-09-22',
    postmark: {
      en: 'Relayed via parish envelope',
      de: 'Über Gemeindeumschlag weitergereicht',
    },
    subject: {
      en: 'Longer evenings & an old bookmark',
      de: 'Längere Abende & ein altes Lesezeichen',
    },
    body: {
      en: `My dearest {{playerName}},\n\nThe streetlamps on Kantstraße click on before six now. While sorting donated novels behind the counter today, I found an old S-Bahn timetable slipped inside a worn copy of Fontane—from last summer, still listing Gesundbrunnen straight across to Charlottenburg without a single black line drawn over it.\n\nI tucked that cardboard slip right into my coat pocket beside your photograph. Whatever the papers promise or threaten this autumn, please don’t forget we built a life out of patience long before August ever happened.\n\nYours steadily,\nAnna`,
      de: `Mein liebster {{playerName}},\n\ndie Laternen in der Kantstraße gehen jetzt schon vor sechs Uhr an. Beim Sortieren alter Bücher fand ich heute einen Fahrplan vom vorigen Sommer – ein kleines Stück Pappe, auf dem Gesundbrunnen noch ohne einen einzigen Strich bis Charlottenburg durchgeht.\n\nIch habe ihn sofort neben dein Foto in die Manteltasche gesteckt. Was auch immer die Zeitungen diesen Herbst melden: Vergiss nicht, dass wir schon lange vor dem August wussten, wie man zusammenhält.\n\nFest an deiner Seite,\nAnna`,
    },
    direction: 'incoming',
    read: false,
    topic: 'ordinary_life',
  },

  anna_corr_high_heat_note: {
    id: 'anna_corr_high_heat_note',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-10-04',
    writtenDate: '1961-10-01',
    postmark: {
      en: 'Folded plain sheet · delayed Potsdam relay',
      de: 'Gefaltetes Blatt · verzögerte Post über Potsdam',
    },
    subject: {
      en: 'Please keep your head low',
      de: 'Bitte halte dich unauffällig',
    },
    body: {
      en: `{{playerName}},\n\nA neighbor who visited relatives in West Berlin last month told Ursula that stairwells in Prenzlauer Berg feel tenser than in August—wardens listening at doors, extra questions at work whenever someone steps out of line.\n\nI barely slept reading that. I know how hard it is to sit quietly under gray lamps every night, yet please don’t draw eyes to yourself on my account. Keep every letter ordinary, nod politely on the landing, and protect yourself first. Nothing matters more than you staying safe.\n\nWith all my heart,\nAnna`,
      de: `{{playerName}},\n\neine Bekannte aus dem Westen erzählte Ursula, die Treppenhäuser in Prenzlauer Berg seien noch angespannter geworden als im August – mehr Nachfragen im Haus, mehr Blicke bei jeder Verspätung.\n\nIch habe kaum geschlafen, seit ich das hörte. Ich weiß, wie schwer die stillen Abende dir fallen, aber bring dich bitte nicht meinetwegen in Gefahr. Schreib mir ganz unauffällig, grüß freundlich im Flur und schütz dich zuerst. Nichts zählt mehr, als dass du heil bleibst.\n\nVon ganzem Herzen,\nAnna`,
    },
    direction: 'incoming',
    read: false,
    topic: 'heat_concern',
  },

  // ---------------------------------------------------------------------------
  // CROSS-CAMPAIGN PLAYER LETTERS & DELAYED REPLIES
  // ---------------------------------------------------------------------------
  player_wall_klaus_letter: {
    id: 'player_wall_klaus_letter',
    sender: { en: '{{playerName}}', de: '{{playerName}}' },
    recipient: {
      en: 'Anna Müller (via Charlottenburg)',
      de: 'Anna Müller (nach Charlottenburg)',
    },
    date: '1961-09-12',
    writtenDate: '1961-09-12',
    postmark: {
      en: 'Mailed from Prenzlauer Berg',
      de: 'Aufgegeben in Prenzlauer Berg',
    },
    subject: {
      en: 'A decent friend at the depot',
      de: 'Ein verlässlicher Kollege im Werk',
    },
    body: {
      en: `Dear Anna,\n\nI wanted to tell you about a young coworker at Treptow named Klaus—football mad, sharp-tongued, loyal to the bone. We drank lukewarm coffee together after shift this week, and for the first time since August it felt good simply to talk without measuring every syllable twice.\n\nHe reminds me a little of how easily everyone laughed before the wire went up. Keep warm behind the bookshop counter.\n\nYours,\n{{playerName}}`,
      de: `Liebe Anna,\n\nich wollte dir von einem jungen Kollegen in Treptow erzählen, Klaus – fußballverrückt, manchmal zu offen, aber grundehrlich. Wir haben nach der Schicht zusammen Kaffee getrunken, und zum ersten Mal seit August tat es gut, nicht jedes Wort dreimal abzuwägen.\n\nPass gut auf dich auf hinter der Ladentheke.\n\nDein\n{{playerName}}`,
    },
    direction: 'outgoing',
    read: true,
    topic: 'over_the_wall',
  },

  anna_wall_klaus_reply: {
    id: 'anna_wall_klaus_reply',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-09-15',
    writtenDate: '1961-09-13',
    postmark: {
      en: 'Berlin-Charlottenburg · delayed delivery',
      de: 'Berlin-Charlottenburg · verzögerte Zustellung',
    },
    subject: {
      en: 'I am glad you have Klaus beside you',
      de: 'Es beruhigt mich, dass du Klaus hast',
    },
    body: {
      en: `Dearest {{playerName}},\n\nI breathed easier reading about Klaus. I hated imagining you coming back to an empty third-floor room every dusk with nobody to trade dry jokes with. Tell him a bookseller in Charlottenburg hopes Hertha still remembers how to win a match—actually, maybe keep the West Berlin jokes out of the open street!\n\nTrust good friends slowly, and promise neither of you will rush into anything reckless on a dark evening.\n\nAlways yours,\nAnna`,
      de: `Liebster {{playerName}},\n\nich habe beim Lesen über Klaus richtig aufgeatmet. Die Vorstellung, dass du jeden Abend ganz allein in das stille Zimmer heimkommst, tat mir weh. Richt ihm bitte aus, eine Buchhändlerin in Charlottenburg grüßt unbekannterweise – aber nur hinter verschlossener Tür!\n\nVertrau guten Freunden mit Bedacht, und versprich mir, nichts überstürzt zu wagen.\n\nImmer deine\nAnna`,
    },
    direction: 'incoming',
    read: false,
    topic: 'over_the_wall',
  },

  player_car_wait_letter: {
    id: 'player_car_wait_letter',
    sender: { en: '{{playerName}}', de: '{{playerName}}' },
    recipient: {
      en: 'Anna Müller (via Charlottenburg)',
      de: 'Anna Müller (nach Charlottenburg)',
    },
    date: '1961-09-19',
    writtenDate: '1961-09-19',
    postmark: {
      en: 'Mailed from Prenzlauer Berg',
      de: 'Aufgegeben in Prenzlauer Berg',
    },
    subject: {
      en: 'Waiting on a quiet mechanic’s word',
      de: 'Warten auf ein stilles Wort',
    },
    body: {
      en: `My Anna,\n\nI have to write in careful riddles, so simply know this: I met an honest mechanic who knows how to keep engines running and secrets quiet. Every day feels suspended between hope and doubt while we wait for word that the right road is clear.\n\nThe hardest part isn’t patience—it is not knowing whom to trust when nobody dares speak directly. I keep your letters folded dry inside my coat.\n\nYours always,\n{{playerName}}`,
      de: `Meine Anna,\n\nich muss vorsichtig schreiben, darum nur so viel: Ich habe einen anständigen Mechaniker kennengelernt, der nicht nur Autos ruhig hält, sondern auch schweigen kann. Jeder Tag hängt zwischen Hoffnung und Ungewissheit, während wir auf das richtige Zeichen warten.\n\nDas Schwerste ist nicht das Warten – sondern nie genau zu wissen, wem man trauen darf.\n\nImmer dein\n{{playerName}}`,
    },
    direction: 'outgoing',
    read: true,
    topic: 'smuggled_out',
  },

  anna_car_wait_reply: {
    id: 'anna_car_wait_reply',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-09-22',
    writtenDate: '1961-09-20',
    postmark: {
      en: 'Relayed via Potsdam cousin',
      de: 'Über Potsdamer Verwandte weitergereicht',
    },
    subject: {
      en: 'Please trust your instincts in the quiet',
      de: 'Vertrau deinem Gefühl in der Stille',
    },
    body: {
      en: `My dearest {{playerName}},\n\nI read between every cautious line and felt my chest tighten. Waiting without clear answers is the cruelest test of all—every knock in the stairwell sounds like either salvation or bad news.\n\nIf someone around that garage makes your stomach drop, step away rather than gambling everything on pride. I would rather wait longer for you than hear a door slam shut forever.\n\nHolding onto you,\nAnna`,
      de: `Mein liebster {{playerName}},\n\nich habe zwischen deinen vorsichtigen Zeilen gelesen und spürte sofort, wie schwer diese Ungewissheit auf dir liegt. Warten ohne klare Antworten zehrt an den Nerven.\n\nWenn dir jemand dabei nicht geheuer vorkommt, tritt lieber zurück, statt alles aufs Spiel zu setzen. Ich warte lieber noch länger, als dich an eine falsche Hoffnung zu verlieren.\n\nFest bei dir,\nAnna`,
    },
    direction: 'incoming',
    read: false,
    topic: 'smuggled_out',
  },

  player_patience_letter: {
    id: 'player_patience_letter',
    sender: { en: '{{playerName}}', de: '{{playerName}}' },
    recipient: {
      en: 'Anna Müller (via Charlottenburg)',
      de: 'Anna Müller (nach Charlottenburg)',
    },
    date: '1961-10-14',
    writtenDate: '1961-10-14',
    postmark: {
      en: 'Mailed from Prenzlauer Berg',
      de: 'Aufgegeben in Prenzlauer Berg',
    },
    subject: {
      en: 'Even if this takes longer than autumn',
      de: 'Selbst wenn es länger dauert als diesen Herbst',
    },
    body: {
      en: `Dearest Anna,\n\nI stood watching cold rain gather on the chestnut tree outside tonight and had a sober thought: what if no quick crossing comes before winter? Even if years stretch between these two streets, I would not trade a single memory we share—or stop writing to you—just to pretend the hurt is smaller.\n\nTell me you still feel the same stubborn patience.\n\nYours,\n{{playerName}}`,
      de: `Liebste Anna,\n\nheute Abend sah ich dem kalten Regen am Kastanienbaum im Hof zu und dachte ganz nüchtern: Was, wenn sich vor dem Winter kein schneller Weg öffnet? Selbst wenn Monate oder Jahre vergehen – ich höre nicht auf, dir zu schreiben und an uns festzuhalten.\n\nSag mir, dass auch du diesen langen Atem hast.\n\nDein\n{{playerName}}`,
    },
    direction: 'outgoing',
    read: true,
    topic: 'patience',
  },

  anna_patience_reply: {
    id: 'anna_patience_reply',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-10-17',
    writtenDate: '1961-10-15',
    postmark: {
      en: 'Relayed via Potsdam',
      de: 'Über Potsdam weitergereicht',
    },
    subject: {
      en: 'I have the same stubborn patience',
      de: 'Ich habe denselben langen Atem',
    },
    body: {
      en: `My dearest {{playerName}},\n\nI folded your letter into thirds and kept my palm flat over it for a long minute before putting the kettle on. Of course I have that patience—I kept every single postcard since 1959 in a ribbon box under my bed in Köpenick, and I keep every sheet from this autumn right beside my ribs.\n\nWhether we cross next week or wait until history itself runs out of bricks, my answer stays the same: I am yours.\n\nAnna`,
      de: `Mein liebster {{playerName}},\n\nich habe deinen Brief zusammengefaltet und lange still die Hand darauf gelegt. Natürlich habe ich diesen langen Atem – ich habe jede einzelne Karte seit 1959 aufgehoben, und jeder Brief aus diesem Herbst liegt nah bei mir.\n\nOb wir uns nächste Woche wiedersehen oder ob wir die Zeit selbst überdauern müssen: Meine Antwort bleibt dieselbe. Ich gehöre zu dir.\n\nAnna`,
    },
    direction: 'incoming',
    read: false,
    topic: 'patience',
  },

  player_general_reassure_letter: {
    id: 'player_general_reassure_letter',
    sender: { en: '{{playerName}}', de: '{{playerName}}' },
    recipient: {
      en: 'Anna Müller (via Charlottenburg)',
      de: 'Anna Müller (nach Charlottenburg)',
    },
    date: '1961-09-28',
    writtenDate: '1961-09-28',
    postmark: {
      en: 'Mailed from Prenzlauer Berg',
      de: 'Aufgegeben in Prenzlauer Berg',
    },
    subject: {
      en: 'Checking in across the wire',
      de: 'Ein kurzes Lebenszeichen von hier',
    },
    body: {
      en: `Dear Anna,\n\nJust putting pen to paper so you never have to wonder whether I stopped writing. My shifts at Treptow keep my hands busy, Frau Lindner still frets about everyone’s winter coal, and the courtyard smells faintly of roast apples and wet mortar.\n\nWrite back whenever you have a spare ten minutes.\n\nAlways,\n{{playerName}}`,
      de: `Liebe Anna,\n\nnur ein paar Zeilen, damit du nie denken musst, ich hätte aufgehört zu schreiben. In Treptow ist genug zu tun, Frau Lindner sorgt sich um die Winterkohlen, und der Hof riecht nach feuchtem Herbst.\n\nAntworte mir, sobald du zehn ruhige Minuten hast.\n\nDein\n{{playerName}}`,
    },
    direction: 'outgoing',
    read: true,
    topic: 'reassurance',
  },

  anna_general_reassure_reply: {
    id: 'anna_general_reassure_reply',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-10-01',
    writtenDate: '1961-09-29',
    postmark: {
      en: 'Berlin-Charlottenburg · delayed delivery',
      de: 'Berlin-Charlottenburg · verzögerte Zustellung',
    },
    subject: {
      en: 'Your note arrived in the afternoon post',
      de: 'Dein Gruß kam mit der Nachmittagspost',
    },
    body: {
      en: `Dearest {{playerName}},\n\nYour brief note reached Savignyplatz just as afternoon drizzle cleared off the tram tracks. You have no idea how much lighter a sheet of lined paper makes a whole Tuesday.\n\nEat warm soup this week, give Frau Lindner my regards, and keep writing when paper allows.\n\nYours,\nAnna`,
      de: `Liebster {{playerName}},\n\ndeine kurze Nachricht kam genau am Savignyplatz an, als der Nachmittagsregen aufhörte. Du ahnst nicht, wie viel leichter ein einziger beschriebener Bogen einen ganzen Dienstag macht.\n\nIss etwas Warmes, grüß Frau Lindner von mir und schreib weiter, sobald du Papier findest.\n\nDeine\nAnna`,
    },
    direction: 'incoming',
    read: false,
    topic: 'reassurance',
  },

  // ---------------------------------------------------------------------------
  // CORRESPONDENCE-LINKED HEAT RISK (STILL DELIVERED, NEVER BLOCKED)
  // ---------------------------------------------------------------------------
  player_risky_urgent_letter: {
    id: 'player_risky_urgent_letter',
    sender: { en: '{{playerName}}', de: '{{playerName}}' },
    recipient: {
      en: 'Anna Müller (via Charlottenburg)',
      de: 'Anna Müller (nach Charlottenburg)',
    },
    date: '1961-09-20',
    writtenDate: '1961-09-20',
    postmark: {
      en: 'Mailed from Prenzlauer Berg (flagged at sorting desk)',
      de: 'Aufgegeben in Prenzlauer Berg (bei Postprüfung aufgefallen)',
    },
    subject: {
      en: 'Meet near the boundary before winter',
      de: 'Ein Treffen nahe der Grenze vor dem Winter',
    },
    body: {
      en: `Anna,\n\nI cannot stay trapped in this sector another month. Every patrol along the freight tracks changes lamps at ten—if I time the gap past the border wire or find someone with transit permits, I am leaving soon. Destroy this note after reading.\n\n{{playerName}}`,
      de: `Anna,\n\nich halte keinen weiteren Monat in diesem Sektor aus. Die Streifen an den Gleisen wechseln gegen zehn Uhr – sobald ich eine Lücke am Stacheldraht oder Papiere finde, komme ich herüber. Vernichte diesen Zettel.\n\n{{playerName}}`,
    },
    direction: 'outgoing',
    read: true,
    topic: 'risky_escape_mention',
    heatRiskTriggered: true,
  },

  anna_censor_warning_note: {
    id: 'anna_censor_warning_note',
    sender: { en: 'Anna Müller', de: 'Anna Müller' },
    recipient: { en: '{{playerName}}', de: '{{playerName}}' },
    date: '1961-09-24',
    writtenDate: '1961-09-22',
    postmark: {
      en: 'Envelope visibly steamed & resealed · Potsdam',
      de: 'Umschlag deutlich gedämpft & neu verklebt · Potsdam',
    },
    subject: {
      en: 'Burn the drafts — our envelope was opened',
      de: 'Vernichte Entwürfe – unser Brief wurde geöffnet',
    },
    body: {
      en: `{{playerName}},\n\nWhen your last envelope dropped through Ursula’s slot, the gum along the flap buckled unevenly and carried the faint scorch of a hot kettle. Please—never again write a single word about patrols, tracks, or crossings in the open post.\n\nFrom now on I will send nothing but recipes, weather, and bookshop news. Keep your head calm, don’t panic, and know my letters will still find their way to you.\n\nAnna`,
      de: `{{playerName}},\n\nals dein letzter Umschlag in Ursulas Briefkasten fiel, war die Lasche ungleichmäßig gewellt und leicht nach Wasserdampf verzogen. Bitte schreib nie wieder ein einziges Wort über Streifen, Gleise oder Flucht in der offenen Post.\n\nVon nun an schreibe ich nur noch über Wetter und den Buchladen. Bleib ruhig und gefasst – meine Briefe werden dich trotzdem weiter erreichen.\n\nAnna`,
    },
    direction: 'incoming',
    read: false,
    topic: 'heat_concern',
    heatRiskTriggered: true,
  },
};

export const CORRESPONDENCE_JOURNAL_TEMPLATES: Record<
  string,
  Omit<JournalEntry, 'date' | 'timePeriod'>
> = {
  postal_scrutiny: {
    id: 'postal_scrutiny',
    category: 'observation',
    epistemicStatus: 'personal',
    title: {
      en: 'Resealed Envelope — Postal Inspection',
      de: 'Geöffneter Umschlag – Postkontrolle',
    },
    body: {
      en: 'Personal observation: The envelope flap showed faint damp wrinkling from steam, and Anna warned never to mention patrols or crossings in open mail. Official attention around your address has increased, though her letter still arrived.',
      de: 'Persönliche Beobachtung: Die Klebelasche wies Spuren von Wasserdampf auf, und Anna warnte davor, je wieder Streifen oder Übergänge in der offenen Post zu erwähnen. Die Aufmerksamkeit um deine Adresse ist gestiegen – der Brief kam dennoch an.',
    },
  },
  anna_periodic_correspondence_note: {
    id: 'anna_periodic_correspondence_note',
    category: 'event',
    epistemicStatus: 'personal',
    title: {
      en: 'Letters Kept in the Biscuit Tin',
      de: 'Briefe in der alten Keksdose',
    },
    body: {
      en: 'Personal record: Another envelope from Anna arrived safely from Charlottenburg. Regardless of which rumors or plans unfold around the city, her correspondence remains folded flat inside the tin.',
      de: 'Persönliche Notiz: Ein weiterer Brief von Anna hat dich aus Charlottenburg sicher erreicht. Unabhängig von allen Plänen bleibt euer gesamter Briefwechsel vollständig in der Keksdose verwahrt.',
    },
  },
};

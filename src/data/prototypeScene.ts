import { LocalizedText, StoryNode } from '../types/game';

export const PROTOTYPE_METADATA = {
  date: '1961-08-17',
  time: '07:35',
  location: {
    en: 'East Berlin',
    de: 'Ost-Berlin',
  },
  chapter: {
    en: 'Section I · Border Closure',
    de: 'Abschnitt I · Abriegelung',
  },
  sceneHeading: {
    en: 'A Room Above the Street',
    de: 'Ein Zimmer über der Straße',
  },
};

export const PROTOTYPE_NODES: Record<string, StoryNode> = {
  proto_room_start: {
    id: 'proto_room_start',
    locationId: 'apartment',
    time: '07:35',
    timePeriod: 'morning',
    paragraphs: [
      {
        en: 'It has been two weeks since the border was closed.',
        de: 'Zwei Wochen sind vergangen, seit die Grenze geschlossen wurde.',
      },
      {
        en: 'The streets are quieter now. Soldiers stand where people once crossed freely. Mother says we should keep our heads down.',
        de: 'Die Straßen sind stiller geworden. Soldaten stehen dort, wo man früher frei hinüberging. Mutter sagt, wir sollen den Kopf unten halten.',
      },
      {
        en: 'I don’t think I can stay here forever.',
        de: 'Ich glaube nicht, dass ich für immer hierbleiben kann.',
      },
    ],
    choices: [
      {
        id: 'proto_listen_radio',
        text: {
          en: 'Listen to the radio.',
          de: 'Radio hören.',
        },
        nextNodeId: 'proto_radio',
      },
      {
        id: 'proto_speak_neighbour',
        text: {
          en: 'Speak with your neighbour.',
          de: 'Mit der Nachbarin sprechen.',
        },
        nextNodeId: 'proto_neighbour',
      },
      {
        id: 'proto_look_window',
        text: {
          en: 'Look out of the window.',
          de: 'Aus dem Fenster schauen.',
        },
        nextNodeId: 'proto_window',
      },
      {
        id: 'proto_examine_photo',
        text: {
          en: 'Examine the photograph on the table.',
          de: 'Das Foto auf dem Tisch betrachten.',
        },
        nextNodeId: 'proto_photo',
      },
    ],
  },

  proto_radio: {
    id: 'proto_radio',
    locationId: 'apartment',
    time: '07:42',
    timePeriod: 'morning',
    paragraphs: [
      {
        en: 'You turn the Bakelite dial past static until the low morning bulletin from RIAS filters quietly beneath the cloth cover. Announcers speak of concrete deliveries along Bernauer Straße and new transit restrictions for Berlin residents.',
        de: 'Du drehst den Bakelitknopf durch das Rauschen, bis leise die Morgennachrichten des RIAS herüberklingen. Sprecher berichten von Betonlieferungen an der Bernauer Straße und neuen Sperren.',
      },
      {
        en: 'You lower the volume at once before the stairwell floorboards can carry the Western station through the door.',
        de: 'Du drehst sofort leiser, ehe die Dielen im Flur den Westsender verraten können.',
      },
    ],
    choices: [
      {
        id: 'proto_return_from_radio',
        text: {
          en: 'Step back into the quiet room.',
          de: 'In das stille Zimmer zurücktreten.',
        },
        nextNodeId: 'proto_room_start',
      },
    ],
  },

  proto_neighbour: {
    id: 'proto_neighbour',
    locationId: 'courtyard',
    time: '07:48',
    timePeriod: 'morning',
    paragraphs: [
      {
        en: 'Down one flight of worn timber steps, Frau Lindner stands inside her doorway holding an empty enamel milk can. She glances toward the ground-floor stairwell before lowering her voice.',
        de: 'Eine Treppe tiefer steht Frau Lindner mit einer leeren Milchkanne in der Tür. Sie blickt kurz hinab ins Erdgeschoss, ehe sie leiser spricht.',
      },
      {
        en: '“Keep your papers in your coat pocket today,” she whispers. “They checked three young men at the tram stop before seven.”',
        de: '„Steck deine Papiere heute gut ein“, flüstert sie. „Vor sieben haben sie an der Haltestelle schon drei junge Männer kontrolliert.“',
      },
    ],
    choices: [
      {
        id: 'proto_return_from_neighbour',
        text: {
          en: 'Thank her and return upstairs.',
          de: 'Ihr danken und wieder hinaufgehen.',
        },
        nextNodeId: 'proto_room_start',
      },
    ],
  },

  proto_window: {
    id: 'proto_window',
    locationId: 'apartment',
    time: '07:52',
    timePeriod: 'morning',
    paragraphs: [
      {
        en: 'Parting the lace curtain by two fingers, you look down over wet cobblestones and bare tram rails. A single Trabant rolls past toward Schönhauser Allee while two pedestrians walk quickly with turned-up collars.',
        de: 'Du schiebst die Gardine zwei Finger breit zur Seite und blickst hinab auf feuchtes Kopfsteinpflaster und leere Straßenbahnschienen. Ein einzelner Trabant fährt vorbei, zwei Passanten eilen mit hochgeschlagenem Kragen über den Gehweg.',
      },
      {
        en: 'Beyond the rooftops to the west, smoke rises thinly from a city you can see clearly—yet can no longer walk to.',
        de: 'Hinter den Dächern im Westen steigt dünner Rauch auf – aus einem Teil der Stadt, den man noch sieht, aber nicht mehr betreten darf.',
      },
    ],
    choices: [
      {
        id: 'proto_return_from_window',
        text: {
          en: 'Let the curtain fall back into place.',
          de: 'Die Gardine wieder fallen lassen.',
        },
        nextNodeId: 'proto_room_start',
      },
    ],
  },

  proto_photo: {
    id: 'proto_photo',
    locationId: 'apartment',
    time: '07:55',
    timePeriod: 'morning',
    paragraphs: [
      {
        en: 'Beside the porcelain saucer rests a small black-and-white print taken before August: Anna smiling near the Müggelsee tram loop in a light summer coat.',
        de: 'Neben der Untertasse liegt ein kleines Schwarz-Weiß-Foto aus dem Sommer vor der Abriegelung: Anna lachend an der Haltestelle am Müggelsee.',
      },
      {
        en: 'On the reverse, penciled in neat script, is the Charlottenburg street address where she went to help a friend unpack—four days before the barbed wire went up.',
        de: 'Auf der Rückseite steht mit Bleistift die Charlottenburger Adresse, zu der sie vier Tage vor dem Stacheldraht gefahren war.',
      },
    ],
    choices: [
      {
        id: 'proto_return_from_photo',
        text: {
          en: 'Lay the photograph gently back beside the cup.',
          de: 'Das Foto behutsam wieder neben die Tasse legen.',
        },
        nextNodeId: 'proto_room_start',
      },
    ],
  },
};

export interface PrototypeJournalRecord {
  id: string;
  date: string;
  title: LocalizedText;
  body: LocalizedText;
}

export const PROTOTYPE_DOCUMENTS = [
  {
    id: 'proto_doc_id',
    code: 'PA-1961-0418',
    title: {
      en: 'GDR Identity Booklet (Personalausweis)',
      de: 'Personalausweis der DDR',
    },
    date: '1961-08-13',
    body: {
      en: 'Stamped Prenzlauer Berg residency registration. Required at street and tram checkpoints.',
      de: 'Ausgestellt im Wohnbezirk Prenzlauer Berg. Bei jeder Straßen- und Straßenbahnkontrolle mitzuführen.',
    },
  },
  {
    id: 'proto_doc_notice',
    code: 'VO-1308-BER',
    title: {
      en: 'Municipal Sector Closure Decree (13 August 1961)',
      de: 'Verordnung zur Sektorenschließung (13. August 1961)',
    },
    date: '1961-08-13',
    body: {
      en: 'Public broadsheet notice prohibiting unauthorized crossing between the Soviet sector and West Berlin.',
      de: 'Öffentlicher Aushang über das Verbot des ungenehmigten Übertritts nach West-Berlin.',
    },
  },
];

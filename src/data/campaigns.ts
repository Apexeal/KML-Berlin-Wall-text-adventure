import { GameState, StoryNode } from '../types/game';
import {
  getGlobalHeat,
  getHeatTier,
  resolveCampaignEscapeRisk,
} from '../engine/heatSystem';

function resolveCampaignAOutcome(state: GameState): string {
  const hannesTrust =
    state.knownCharacters.find((c) => c.id === 'hannes')?.trust ?? 30;
  const rushed = Boolean(state.storyFlags.camp_a_rushed_early);
  const panicked = Boolean(state.storyFlags.camp_a_panicked_wire);
  const waited = Boolean(state.storyFlags.camp_a_waited_interval);
  const steady = Boolean(state.storyFlags.camp_a_steady_crossing);

  const mistakePenalty = (rushed ? 0.16 : 0) + (panicked ? 0.22 : 0);
  const preparationBonus = (waited ? 0.08 : 0) + (steady ? 0.08 : 0);
  const characterTrustBonus = hannesTrust >= 50 ? 0.06 : 0;

  const result = resolveCampaignEscapeRisk(state, {
    campaign: 'over_the_wall',
    preparationBonus,
    characterTrustBonus,
    mistakePenalty,
  });

  return result.caught ? 'camp_a_outcome_a2' : 'camp_a_outcome_a1';
}

function resolveCampaignBOutcome(state: GameState): string {
  // Betrayal is strictly gated: Thomas can ONLY deliberately betray if confronted (thomas_hostility === true).
  const thomasBetrayed =
    Boolean(state.storyFlags?.thomas_hostility) &&
    Boolean(state.storyFlags?.thomas_betrayal_eligible) &&
    Boolean(state.storyFlags?.thomas_betrayal_occurred);

  if (thomasBetrayed) {
    return 'camp_b_outcome_b2';
  }

  const nervousLoading = Boolean(state.storyFlags.camp_b_nervous_loading);
  const shiftedCheckpoint = Boolean(state.storyFlags.camp_b_shifted_checkpoint);
  const boettcherStrain = Boolean(state.storyFlags.boettcher_antagonized);
  const hostilePenalty = state.storyFlags?.thomas_hostility ? 0.08 : 0;

  const viaThomas = Boolean(state.storyFlags?.thomas_first_meeting_done);
  const martinTrust =
    state.knownCharacters.find((c) => c.id === 'martin')?.trust ?? 30;
  const lindnerTrust =
    state.knownCharacters.find((c) => c.id === 'lindner')?.trust ?? 35;

  const mistakePenalty =
    (nervousLoading ? 0.16 : 0) +
    (shiftedCheckpoint ? 0.22 : 0) +
    (boettcherStrain ? 0.07 : 0) +
    hostilePenalty +
    (!viaThomas && (martinTrust < 30 || lindnerTrust < 40) ? 0.12 : 0);
  const preparationBonus =
    (!nervousLoading ? 0.06 : 0) + (!shiftedCheckpoint ? 0.06 : 0);
  const characterTrustBonus =
    (martinTrust >= 45 ? 0.05 : 0) + (lindnerTrust >= 50 ? 0.04 : 0);

  const result = resolveCampaignEscapeRisk(state, {
    campaign: 'smuggled_out',
    preparationBonus,
    characterTrustBonus,
    mistakePenalty,
  });

  return result.caught ? 'camp_b_outcome_b2' : 'camp_b_outcome_b1';
}

function resolveCampaignCOutcome(state: GameState): string {
  const friedrichTrust =
    state.knownCharacters.find((c) => c.id === 'friedrich')?.trust ?? 40;
  const heinrichTrust =
    state.knownCharacters.find((c) => c.id === 'heinrich')?.trust ?? 25;
  const klaraTrust =
    state.knownCharacters.find((c) => c.id === 'klara')?.trust ?? 25;
  const ignoredSeepage = Boolean(state.storyFlags.camp_c_ignored_seepage);
  const rushedCrawl = Boolean(state.storyFlags.camp_c_rushed_crawl);
  const hasLamp = state.inventory.some((i) => i.id === 'pocket_lamp');

  const mistakePenalty =
    (ignoredSeepage ? 0.18 : 0) +
    (rushedCrawl ? 0.18 : 0) +
    (friedrichTrust < 40 ? 0.08 : 0) +
    (heinrichTrust < 20 ? 0.06 : 0) +
    (klaraTrust < 20 ? 0.06 : 0);
  const preparationBonus =
    (!ignoredSeepage ? 0.08 : 0) + (!rushedCrawl ? 0.06 : 0) + (hasLamp ? 0.04 : 0);
  const characterTrustBonus =
    (friedrichTrust >= 55 ? 0.06 : 0) +
    (heinrichTrust >= 35 && klaraTrust >= 35 ? 0.05 : 0);

  const result = resolveCampaignEscapeRisk(state, {
    campaign: 'the_tunnel',
    preparationBonus,
    characterTrustBonus,
    mistakePenalty,
  });

  return result.caught ? 'camp_c_outcome_c2' : 'camp_c_outcome_c1';
}

function resolveCampaignDOutcome(state: GameState): string {
  const brokenSteady = Boolean(
    state.annaProfile?.promises.some(
      (p) => p.id === 'promise_stay_steady' && p.status === 'broken'
    )
  );
  const ignoredWarning = Boolean(state.storyFlags.camp_d_ignored_anna_warning);
  const rushedSpan = Boolean(state.storyFlags.camp_d_rushed_span);
  const cautiousStrain = state.storyFlags.zipline_doubts_response === 'concerned';
  const sabineTrust =
    state.knownCharacters.find((c) => c.id === 'sabine')?.trust ?? 40;

  const mistakePenalty =
    (ignoredWarning ? 0.2 : 0) +
    (rushedSpan ? 0.18 : 0) +
    (brokenSteady ? 0.1 : 0) +
    (cautiousStrain ? 0.05 : 0);
  const preparationBonus =
    (!ignoredWarning && !rushedSpan ? 0.1 : 0) + (!brokenSteady ? 0.05 : 0);
  const characterTrustBonus = sabineTrust >= 55 ? 0.05 : 0;

  const result = resolveCampaignEscapeRisk(state, {
    campaign: 'high_wire',
    preparationBonus,
    characterTrustBonus,
    mistakePenalty,
  });

  return result.caught ? 'camp_d_outcome_d2' : 'camp_d_outcome_d1';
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
    paragraphs: (state) => {
      const withKlaus = Boolean(state.storyFlags?.klaus_agreed_attempt);
      const withHannes = Boolean(
        state.knownCharacters.some(
          (c) => c.id === 'hannes' && c.sharedInfo.includes('hannes_embankment_window')
        )
      );

      if (withKlaus) {
        return [
          {
            en: 'Two evenings after Checkpoint Charlie, Klaus Richter stops at your third-floor landing after dark instead of waiting until tomorrow’s shift. Inside your kitchen, he stands with his cap twisted tight between both hands.',
            de: 'Zwei Abende nach dem Panzeraufmarsch am Checkpoint Charlie kommt Klaus Richter nach Einbruch der Dunkelheit leise zu deiner Wohnung hinauf. In deiner Küche steht er da und dreht seine Mütze fest zwischen beiden Händen.',
          },
          withHannes
            ? {
                en: '“Hannes’s railway acquaintance wasn’t exaggerating,” Klaus says quietly. “Concrete slabs arrived at the northern Pankow siding this afternoon. If we’re going to try it before they seal the bank for good, tomorrow night is the only window left.”',
                de: '„Was man von Hannes am Bahndamm hörte, stimmt“, sagt Klaus leise. „Heute Nachmittag haben sie Betonplatten am nördlichen Gütergleis in Pankow abgeladen. Wenn wir es überhaupt wagen wollen, bleibt nur morgen Nacht.“',
              }
            : {
                en: '“A shunter Dieter knows up at the Pankow freight yard says masonry crews are moving in by Monday,” Klaus murmurs. “There’s an overgrown siding north of the coal shed where patrols still leave a dark stretch between lamps. Tomorrow night—after ten-thirty, down behind the old signal box.”',
                de: '„Ein Rangierer, den Dieter oben am Güterbahnhof kennt, sagte, bis Montag mauern sie das nördliche Gleis zu“, murmelt Klaus. „Hinter dem alten Kohlenschuppen liegt noch eine dunkle Senke. Morgen Nacht nach halb elf am verlassenen Stellwerk.“',
              },
        ];
      }

      return [
        {
          en: 'Two evenings after Checkpoint Charlie, Dieter König knocks softly on your third-floor door after dark instead of calling upstairs. Inside the kitchen, he lays a grease-stained railway timecard beside your cold teacup.',
          de: 'Zwei Abende nach dem Panzeraufmarsch am Checkpoint Charlie klopft Dieter König leise an deine Tür im dritten Stock, statt durch das Treppenhaus zu rufen. In der Küche legt er eine ölverschmierte Schichtkarte neben die kalte Teetasse.',
        },
        {
          en: '“Hannes says concrete trucks arrived at the Pankow yard siding this afternoon,” Dieter says without sitting down. “By Monday they’ll seal the last gap behind the coal shed. If you’re going over, it has to be tomorrow night or never.”',
          de: '„Hannes sagt, heute Nachmittag seien Betonlaster am Pankower Gütergleis vorgefahren“, sagt Dieter im Stehen. „Bis Montag schließen sie die letzte Lücke hinter dem Kohlenschuppen. Wenn du gehst, dann morgen Nacht oder nie.“',
        },
      ];
    },
    dialogue: (state) => {
      if (state.storyFlags?.klaus_agreed_attempt) {
        return [
          {
            id: 'camp_a_klaus_briefing',
            speaker: { en: 'Klaus Richter', de: 'Klaus Richter' },
            text: {
              en: '“Walk out normal tomorrow night—no suitcase, nothing that looks like packing. Meet me under the alders by the dead freight spur at ten-thirty, {{playerName}}. Then we look at the tracks together.”',
              de: '„Geh morgen Abend ganz normal aus dem Haus – kein Koffer, nichts Auffälliges. Wir treffen uns um halb elf unter den Erlen am alten Gütergleis, {{playerName}}. Dann sehen wir weiter.“',
            },
          },
        ];
      }
      return [
        {
          id: 'camp_a_dieter_briefing',
          speaker: { en: 'Dieter König', de: 'Dieter König' },
          text: {
            en: '“Don’t show up at Hall 3 looking like a man packing his room. Leave your key where it won’t start Böttcher screaming before midnight, and listen to Hannes out on the gravel.”',
            de: '„Komm morgen nicht nach Halle 3 wie jemand, der seine Siebensachen packt. Mach zu Hause kein Aufsehen vor Böttcher, und hör draußen auf dem Schotter genau auf Hannes.“',
          },
        },
      ];
    },
    choices: [
      {
        id: 'camp_a_go_farewell',
        text: {
          en: 'Agree quietly to tomorrow night and prepare your room without drawing notice',
          de: 'Ruhig für morgen Nacht zusagen und das Zimmer unauffällig vorbereiten',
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
        nextNodeId: (s) =>
          s.storyFlags?.klaus_agreed_attempt
            ? 'camp_a_meeting_place'
            : 'camp_a_yard',
        effects: {
          setLocation: 'freight_yard',
          setPeriod: 'night',
          setTime: '22:30',
          setCampaignStage: 'meeting_place',
        },
      },
      {
        id: 'camp_a_knock_lindner',
        text: {
          en: 'Pause at Frau Lindner’s door to hand back an old borrowed jar so she remembers nothing odd',
          de: 'Kurz an Frau Lindners Tür klopfen und ein geliehenes Einmachglas zurückgeben',
        },
        nextNodeId: (s) =>
          s.storyFlags?.klaus_agreed_attempt
            ? 'camp_a_meeting_place'
            : 'camp_a_yard',
        effects: {
          officialAttentionDelta: -2,
          setLocation: 'freight_yard',
          setPeriod: 'night',
          setTime: '22:40',
          setCampaignStage: 'meeting_place',
        },
      },
    ],
  },

  camp_a_meeting_place: {
    id: 'camp_a_meeting_place',
    locationId: 'freight_yard',
    time: '22:45',
    timePeriod: 'night',
    onEnterEffects: {
      setFlags: {
        reached_klaus_meeting_place: true,
        klaus_backed_out: true,
      },
      setCampaignStage: 'meeting_place',
      addJournalEntries: ['klaus_meeting_backed_out'],
    },
    paragraphs: (state) => {
      const klausTrust =
        state.knownCharacters.find((c) => c.id === 'klaus')?.trust ?? 50;
      const pressured = Boolean(state.storyFlags?.klaus_pressured);
      const reassured = Boolean(state.storyFlags?.klaus_reassured);
      const doubts = Boolean(state.storyFlags?.klaus_expressed_doubts);

      const middleParagraph = pressured
        ? {
            en: 'For a full minute Klaus stands rigid under the dripping branches, staring across the damp ballast toward the pale glare of distant arc lamps. Then his breath breaks raggedly. Even after you pushed him to hold his nerve at the café, standing in front of real concrete and wire snaps whatever resolve he had forced together.',
            de: 'Eine volle Minute lang steht Klaus steif unter den tropfenden Zweigen und starrt über den feuchten Schotter in den fahlen Schein der fernen Scheinwerfer. Dann bricht sein Atem ab. Selbst nachdem du ihn im Café gedrängt hast, fällt vor dem echten Beton jeder erzwungene Mut von ihm ab.',
          }
        : reassured && klausTrust >= 65
          ? {
              en: 'Under the dripping alders, Klaus reaches out briefly to steady himself against a rusted fence post. He looks at you—his closest friend in this half of Berlin—and then down at his shaking hands in the mist. There is no anger or deceit in him, only an overwhelming, very human terror of never seeing his mother’s street or waking up free again.',
              de: 'Unter den tropfenden Erlen greift Klaus kurz nach einem verrosteten Zaunpfahl. Er blickt dich an – seinen engsten Freund in diesem Teil Berlins – und dann auf seine zitternden Hände im Nebel. In ihm ist kein Verrat und keine Kälte, nur eine überwältigende, zutiefst menschliche Angst.',
            }
          : doubts
            ? {
                en: 'Standing ankle-deep in wet cinders beneath the dark trees, neither of you needs to pretend anymore. Klaus stares toward the distant arc lights above the Pankow spur and shakes his head once, slowly, the way a man admits a truth he fought for weeks.',
                de: 'Bis zu den Knöcheln in nassem Schlackengras unter den dunklen Bäumen muss keiner von euch mehr stark tun. Klaus blickt zu den fernen Lampen über dem Pankower Gleis und schüttelt einmal langsam den Kopf.',
              }
            : {
                en: 'At the edge of the overgrown siding, damp wind carries the metallic clang of distant shunting cars. Klaus pulls his collar up, eyes fixed on the shadows beyond the coal shed, and suddenly stops walking.',
                de: 'Am Rand des verwachsenen Gleises trägt der nasse Wind das ferne Klirren von Güterwagen herüber. Klaus schlägt den Kragen hoch, blickt auf die Schatten hinter dem Kohlenschuppen – und bleibt plötzlich stehen.',
              };

      return [
        {
          en: 'Beneath wet alder branches short of the old Pankow signal shed, fog hangs low over cold gravel. Klaus Richter emerges silently from the tree line a minute later, wearing his dark wool coat with both hands crammed into his pockets.',
          de: 'Unter feuchten Erlenzweigen kurz vor dem alten Pankower Stellwerk hängt Nebel tief über dem kalten Schotter. Eine Minute später tritt Klaus Richter still aus dem Schatten der Bäume, den dunklen Wollmantel bis zum Kinn geschlossen.',
        },
        middleParagraph,
      ];
    },
    dialogue: (state) => {
      const pressured = Boolean(state.storyFlags?.klaus_pressured);
      if (pressured) {
        return [
          {
            id: 'klaus_meeting_backout_pressured',
            speaker: { en: 'Klaus Richter', de: 'Klaus Richter' },
            text: {
              en: '“I tried, {{playerName}}… I walked all the way here telling myself not to fail you. I can’t step out into those lights. I’m sorry. Go if you have to—or come back before patrols sweep the alley. I won’t tell a soul I saw you here.”',
              de: '„Ich habe es versucht, {{playerName}}… den ganzen Weg hierher habe ich mir eingeredet, standhaft zu bleiben. Ich schaffe den Schritt in dieses Licht nicht. Es tut mir leid. Geh, wenn du musst – oder komm zurück. Ich werde keiner Menschenseele je ein Wort sagen.“',
            },
          },
        ];
      }
      return [
        {
          id: 'klaus_meeting_backout_warm',
          speaker: { en: 'Klaus Richter', de: 'Klaus Richter' },
          text: {
            en: '“Forgive me, {{playerName}}. Out here in the dark, every piece of my life back on Dunckerstraße—my mother, tomorrow morning, everything—just hit me at once. I can’t climb over that fence tonight. Whatever you decide right now, I swear to you I’m walking straight home and keeping my mouth shut.”',
            de: '„Verzeih mir, {{playerName}}. Hier draußen im Dunkeln fällt plötzlich alles über mich herein – meine Mutter, der morgige Tag, alles. Ich kann heute Nacht nicht über diesen Zaun steigen. Was auch immer du jetzt tust: Ich schwöre dir, ich gehe still heim und sage niemandem ein Wort.“',
          },
        },
      ];
    },
    choices: [
      {
        id: 'camp_a_continue_alone',
        text: {
          en: 'Grip his shoulder once in quiet understanding, and continue alone toward the northern embankment',
          de: 'Ihm still die Schulter drücken und allein zum nördlichen Bahndamm weitergehen',
        },
        hint: {
          en: 'Proceed forward alone into the crossing attempt',
          de: 'Allein weitergehen und den Fluchtversuch wagen',
        },
        nextNodeId: 'camp_a_yard',
        effects: {
          setFlags: { chose_continue_alone: true },
          unlockCharacters: ['hannes'],
          setLocation: 'freight_yard',
          setPeriod: 'night',
          setTime: '23:10',
          setCampaignStage: 'freight_yard',
        },
      },
      {
        id: 'camp_a_abandon_attempt',
        text: {
          en: 'Exhale slowly, turn back from the dark tracks, and abandon the attempt',
          de: 'Langsam ausatmen, von den dunklen Gleisen umkehren und den Versuch abbrechen',
        },
        hint: {
          en: 'Return safely to East Berlin and resume ordinary life (no ending triggered)',
          de: 'Sicher nach Ost-Berlin zurückkehren und weiterleben (kein Spielende)',
        },
        nextNodeId: 'camp_a_abandoned_morning',
        effects: {
          setFlags: { chose_abandon_attempt: true },
          clearCampaign: true,
          markMissedOpportunity: 'route_over_the_wall',
          addJournalEntries: ['klaus_attempt_abandoned'],
          appendCharacterNote: {
            characterId: 'klaus',
            note: {
              en: 'Turned back in honest fear at the northern meeting place; neither of you betrayed the other, and you abandoned the attempt too.',
              de: 'Kehrte am Treffpunkt aus ehrlicher Angst um; keiner verriet den anderen, und auch du brachst den Versuch ab.',
            },
          },
          setLocation: 'apartment',
          advanceToNextMorning: true,
        },
      },
    ],
  },

  camp_a_abandoned_morning: {
    id: 'camp_a_abandoned_morning',
    locationId: 'apartment',
    time: '06:30',
    timePeriod: 'morning',
    paragraphs: [
      {
        en: 'Grey daylight creeps back through the lace curtains on Dunckerstraße. Your work boots stand muddy beside the stove, and your blue Personalausweis lies untouched on the shelf beside Anna’s letters.',
        de: 'Graues Morgenlicht kriecht durch die Spitzengardinen an der Dunckerstraße. Deine Arbeitsstiefel stehen schlammig neben dem Ofen, und der blaue Personalausweis liegt unberührt neben Annas Briefen.',
      },
      {
        en: 'You walked back through silent back streets before the curfew patrols swept the rail spur. The northern border crossing is behind you now—for good—yet you are alive, unarrested, and Klaus Richter is back in East Berlin too. Life in the divided city continues.',
        de: 'Du bist vor den späten Streifen durch stille Seitenstraßen zurückgegangen. Der Versuch an den nördlichen Gleisen liegt nun hinter dir – doch du bist am Leben, in Freiheit, und auch Klaus Richter ist zurück in Ost-Berlin. Das Leben in der geteilten Stadt geht weiter.',
      },
    ],
    choices: [
      {
        id: 'camp_a_abandoned_to_hub',
        text: {
          en: 'Wash the mud from your hands and begin the morning',
          de: 'Den Schmutz von den Händen waschen und in den Tag gehen',
        },
        nextNodeId: 'daily_hub',
      },
    ],
  },

  camp_a_yard: {
    id: 'camp_a_yard',
    locationId: 'freight_yard',
    time: '23:10',
    timePeriod: 'night',
    paragraphs: (state) => {
      const aloneNote = state.storyFlags?.chose_continue_alone
        ? {
            en: 'Behind you, Klaus’s footsteps vanish quietly back into the Prenzlauer Berg fog. You step alone onto the cold gravel approach behind the dead brick signal shed, where frost smells sharp on the steel rails. Ahead beside a rusted switch lever crouches Hannes Kroll in a dark oilskin jacket, listening to the distant clank of shunting cars.',
            de: 'Hinter dir verklingen Klaus’ Schritte still im Nebel Richtung Prenzlauer Berg. Du gehst allein weiter auf das kalte Schotterbett hinter dem verlassenen Ziegel-Stellwerk. Vorn neben einem verrosteten Weichenhebel kauert Hannes Kroll in dunkler Wachsjacke und lauscht in die Dunkelheit.',
          }
        : {
            en: 'Behind the dead brick signal shed north of Pankow, frost smells sharp on the steel rails. Hannes Kroll crouches beside a rusted switch lever in a dark oilskin jacket, listening to the distant clank of shunting cars half a mile south.',
            de: 'Hinter dem verlassenen Ziegel-Stellwerk nördlich von Pankow riecht der Frost scharf auf den Stahlschienen. Hannes Kroll kauert in dunkler Wachsjacke neben einem verrosteten Weichenhebel und lauscht in die Dunkelheit.',
          };

      const heatTier = getHeatTier(getGlobalHeat(state));
      const lines = [
        aloneNote,
        {
          en: '“Patrol passes the concrete post every twenty minutes,” Hannes murmurs, pointing toward the boundary ditch where low barbed wire meets stacked masonry blocks. “Their second man always lingers by the brazier for two minutes before turning north. Do we wait out one full pass to verify tonight’s rhythm, or move right after their flashlights pass the shed?”',
          de: '„Die Streife kommt alle zwanzig Minuten am Betonpfosten vorbei“, murmelt Hannes und deutet auf die Grabenböschung, wo niedriger Stacheldraht an gestapelte Mauersteine stößt. „Warten wir einen vollen Umlauf ab, um ihren Takt heute sicher zu kennen, oder gehen wir sofort nach dem ersten Lichtkegel?“',
        },
      ];
      if (heatTier === 'high' || heatTier === 'very_high') {
        lines.push({
          en: 'Tonight an extra headlamp sweeps slowly along the northern embankment. Hannes lowers his voice to a rasp—word of heightened scrutiny in your district has put every guard post along this spur on edge.',
          de: 'Heute Nacht streicht ein zusätzlicher Lichtkegel langsam über den nördlichen Bahndamm. Hannes senkt die Stimme zu einem Flüstern – die erhöhte Wachsamkeit aus deinem Viertel liegt schwer über der ganzen Strecke.',
        });
      }
      return lines;
    },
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
  // CAMPAIGN B: IM KOFFERRAUM (SMUGGLED OUT) — THOMAS BERGER & VEHICLE CROSSING
  // =========================================================================
  camp_b_intro: {
    id: 'camp_b_intro',
    locationId: 'back_lane_east',
    time: '17:45',
    timePeriod: 'evening',
    onEnterEffects: {
      setCampaign: { routeId: 'smuggled_out', stage: 'preparation' },
      resolveThomasBetrayalRoll: true,
      unlockCharacters: ['martin', 'thomas'],
      addJournalEntries: ['camp_b_committed'],
    },
    paragraphs: (state) => {
      const hostile = Boolean(state.storyFlags?.thomas_hostility);
      return [
        {
          en: 'At dusk on the day Thomas Berger finally named, you step out behind a grey brick side lane near Greifswalder Straße where a quiet handover has been arranged. No warm farewells, no crowd—just autumn mist clinging to the damp cobblestones.',
          de: 'In der Abenddämmerung des Tages, den Thomas Berger endlich genannt hat, triffst du in einer grauen Seitenstraße nahe der Greifswalder Straße zur stillen Übergabe ein – ohne Abschied, ohne Zeugen, nur Herbstnebel über nassem Pflaster.',
        },
        hostile
          ? {
              en: 'Thomas stands beside an iron gate with both hands deep in his coat pockets, his face hard as carved stone since your confrontation. “Tomorrow afternoon, four sharp, behind the warehouse lane,” he clips out without looking at you. “Do not bring luggage, do not look twice in the stairwell, and pray you keep your mouth shut once you step outside.”',
              de: 'Thomas lehnt am Eisentor, die Hände tief in den Manteltaschen, das Gesicht seit eurer Auseinandersetzung hart wie Stein. „Morgen Nachmittag, Punkt vier hinter dem Lagerschuppen“, stößt er kühl hervor, ohne dich anzusehen. „Kein Gepäck, kein Aufsehen im Haus – und halten Sie den Mund.“',
            }
          : {
              en: 'Thomas checks his wristwatch once without emotion. “Tomorrow afternoon at four, behind the Greifswalder delivery lane,” he tells you evenly. “The driver—Martin Brandt—holds clean hospital permits and asks nothing. Leave no note that draws eyes, carry nothing bulky, and be there on the minute.”',
              de: 'Thomas wirft einen einzigen nüchternen Blick auf seine Armbanduhr. „Morgen Nachmittag um vier hinter der Zufahrt an der Greifswalder Straße“, sagt er gleichmütig. „Der Fahrer – Martin Brandt – hat gültige Klinikpapiere und stellt keine Fragen. Kein verdächtiges Gepäck, keine Verspätung.“',
            },
      ];
    },
    dialogue: (state) => [
      {
        id: 'camp_b_thomas_brief',
        speaker: { en: 'Thomas Berger', de: 'Thomas Berger' },
        text: state.storyFlags?.thomas_hostility
          ? {
              en: '“My part ends the moment that rear door shuts. Remember who arranged your chance—and don’t look for gratitude on either side.”',
              de: '„Mein Teil endet in der Sekunde, in der sich die Tür schließt. Vergessen Sie nicht, wer das möglich gemacht hat – und erwarten Sie keine Wärme.“',
            }
          : {
              en: '“Once you climb aboard tomorrow, there are no second thoughts and no excuses. Stay calm through the crossing.”',
              de: '„Wenn Sie morgen einsteigen, gibt es kein Zurück und keine Ausreden. Bewahren Sie bis hinter dem Schlagbaum Ruhe.“',
            },
      },
    ],
    choices: [
      {
        id: 'camp_b_prepare_apt',
        text: {
          en: 'Nod quietly, keep every move ordinary back at home, and pack only your papers and Anna’s letters',
          de: 'Still nicken, zu Hause völlig unauffällig bleiben und nur Ausweis und Annas Briefe einstecken',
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
        en: 'Afternoon smells of wet coal smoke. You leave the brass key on the table beside an unremarkable laundry note, slipping only your Personalausweis, Anna’s photograph, and her folded letters inside your coat.',
        de: 'Der Nachmittag riecht nach nassem Kohlenrauch. Du lässt den Wohnungsschlüssel neben einem harmlosen Wäschezettel auf dem Tisch und steckst nur Ausweis, Annas Foto und ihre Briefe in die Manteltasche.',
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
    paragraphs: (state) => {
      const hostile = Boolean(state.storyFlags?.thomas_hostility);
      const heatTier = getHeatTier(getGlobalHeat(state));
      const lines = [
        {
          en: 'Behind a grey brick warehouse off Greifswalder Straße, the arranged green transport van idles quietly—while Martin Brandt waits beside the rear door in a plain driver’s coat, checking the lane mirror once before beckoning you forward.',
          de: 'Hinter einem grauen Ziegelschuppen an der Greifswalder Straße läuft der vermittelte grüne Lieferwagen leise im Stand; Martin Brandt steht im schlichten Fahrermantel an der Hecktür und winkt dich knapp heran.',
        },
        hostile
          ? {
              en: 'Thomas Berger is nowhere in sight—only a cold, uneasy silence hangs over the yard as you realize you entrusted your life to an intermediary who despises interference and owes you nothing.',
              de: 'Von Thomas Berger ist weit und breit nichts zu sehen – nur eine eisige Ungewissheit liegt über dem Hof, während du spürst, wie wenig ein verbitterter Vermittler dir schuldet.',
            }
          : {
              en: 'Before closing the rear doors, Martin studies your face quietly in the grey courtyard light. “No false promises—once this vehicle rolls toward the crossing, only silence and luck stand between us and prison. Keep your nerve steady.”',
              de: 'Bevor er die Hecktür schließt, blickt Martin dich im grauen Hoflicht ruhig an. „Keine falschen Versprechen – sobald wir losfahren, liegen nur Stille und Glück zwischen uns und dem Gefängnis. Bewahren Sie die Nerven.“',
            },
      ];
      if (heatTier === 'high' || heatTier === 'very_high') {
        lines.push({
          en: 'Martin glances sharply toward the avenue where a green police motorcycle rolls slowly past. “Checks are tighter along every crossing tonight,” he adds softly. “Give them nothing to look twice at.”',
          de: 'Martin blickt kurz zur Allee, wo langsam ein grünes Polizeimotorrad vorbeifährt. „An den Übergängen prüfen sie heute Abend strenger“, sagt er leise. „Lass ihnen keinen Anlass.“',
        });
      }
      return lines;
    },
    dialogue: [
      {
        id: 'camp_b_martin_dialogue',
        speaker: { en: 'Martin Brandt', de: 'Martin Brandt' },
        text: {
          en: '“Do not speak, do not move once the engine stops, and trust nothing until the cab doors open on the other side.”',
          de: '„Kein Wort, keine Bewegung, sobald der Motor ausgeht – warten Sie still, bis sich die Tür auf der anderen Seite öffnet.“',
        },
      },
    ],
    choices: [
      {
        id: 'camp_b_steady_answer',
        text: {
          en: 'Give a calm nod, step quietly inside without panic, and hold your composure',
          de: 'Ruhig nicken, gefasst einsteigen und Haltung bewahren',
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
          en: 'Ask twice whether Thomas truly cleared this run and climb in visibly shaken',
          de: 'Nervös zweimal nachfragen, ob Thomas diese Fahrt wirklich abgesichert hat, und unruhig einsteigen',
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
        en: 'Brakes squeal on wet cobbles. The engine dies. Outside the rear partition, heavy boots crunch across the yard while a border guard questions the driver beside the cab window.',
        de: 'Bremsen quietschen auf nassem Pflaster. Der Motor verstummt. Draußen knirschen schwere Stiefel über das Pflaster, während ein Grenzposten am Fahrerfenster die Papiere prüft.',
      },
      {
        en: 'A sharp knuckle raps twice against the rear steel door. For one endless minute, every heartbeat seems louder than the wind outside—until either the barrier lifts or boots gather around the latch.',
        de: 'Ein harter Knöchel klopft zweimal gegen die Hecktür. Eine endlose Minute lang scheint jeder Herzschlag lauter als der Wind draußen – bis sich der Schlagbaum hebt oder schwere Schritte näher treten.',
      },
    ],
    choices: [
      {
        id: 'camp_b_hold_still',
        text: {
          en: 'Keep your breathing slow and motionless in complete silence until the engine starts again',
          de: 'Ruhig und reglos in völliger Stille abwarten, bis der Motor wieder anspringt',
        },
        nextNodeId: resolveCampaignBOutcome,
      },
      {
        id: 'camp_b_shift_weight',
        text: {
          en: 'Shift abruptly in panic to check your coat pocket for your Personalausweis',
          de: 'In Unruhe plötzlich nach dem Ausweis in der Manteltasche tasten',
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
  // CAMPAIGN C: DER TUNNEL (THE TUNNEL) — FRIEDRICH & MICHAEL WEBER
  // =========================================================================
  camp_c_intro: {
    id: 'camp_c_intro',
    locationId: 'friedrich_flat',
    time: '19:40',
    timePeriod: 'evening',
    onEnterEffects: {
      setCampaign: { routeId: 'the_tunnel', stage: 'cellar_prep' },
      unlockCharacters: ['friedrich', 'michael', 'klara', 'heinrich'],
      addJournalEntries: ['camp_c_committed'],
    },
    paragraphs: [
      {
        en: 'Dusk settles cold over Prenzlauer Berg on the one night Michael Weber has confirmed from West Berlin. In Friedrich’s small parlor, coats are pulled silently from hooks: Johanna knots wool scarves securely around six-year-old Lukas and little Emma, whispering that tonight is a quiet game of follow-the-leader where nobody speaks above a breath.',
        de: 'Kalte Dämmerung legt sich über Prenzlauer Berg an jener einzigen Nacht, die Michael Weber aus West-Berlin bestätigt hat. In Friedrichs kleinem Zimmer werden still die Mäntel genommen: Johanna bindet dem sechsjährigen Lukas und der kleinen Emma wollene Schals um und flüstert, heute Nacht gelte das leiseste Schweigespiel ihres Lebens.',
      },
      {
        en: 'Slipping out two at a time toward an abandoned courtyard near northern Mitte, you find the others already waiting inside a shuttered washhouse: Klara Hoffmann and Heinrich Voss—whom you crossed paths with during the long wait—alongside two quiet, unnamed neighbors clutching small cloth bundles. Nobody knows everyone by full name; only shared need holds the room together.',
        de: 'Zu zweit schleicht ihr durch die Seitenstraßen zu einem verlassenen Waschhaus nahe dem nördlichen Mitte. Dort warten bereits die Übrigen: Klara Hoffmann und Heinrich Voss sowie zwei stille unbekannte Nachbarn mit kleinen Stoffbündeln. Nicht jeder kennt den anderen mit vollem Namen – nur gemeinsames Vertrauen hält den Raum zusammen.',
      },
    ],
    dialogue: [
      {
        id: 'camp_c_friedrich_rule',
        speaker: { en: 'Friedrich Weber', de: 'Friedrich Weber' },
        text: {
          en: '“Everyone stays within hand’s reach of the coat ahead—Johanna and the children go close to the front, Klara and Heinrich behind them, and I’ll count every face with {{playerName}} before we step down. Once we leave this courtyard behind, there is no turning back to East Berlin.”',
          de: '„Alle bleiben auf Armlänge am Mantel des Vordermanns – Johanna und die Kinder nach vorn, Klara und Heinrich dahinter, und ich zähle mit {{playerName}} jeden Einzelnen, bevor wir hinabsteigen. Ein Zurück nach Ost-Berlin gibt es danach nicht mehr.“',
        },
      },
    ],
    choices: [
      {
        id: 'camp_c_head_to_cellar',
        text: {
          en: 'Help Johanna keep the children calm and descend quietly into the dark basement',
          de: 'Johanna helfen, die Kinder ruhig zu halten, und still in den dunklen Keller hinabsteigen',
        },
        nextNodeId: 'camp_c_cellar',
        effects: {
          setLocation: 'tunnel_cellar',
          setPeriod: 'night',
          setTime: '23:20',
          setCampaignStage: 'cellar_seepage',
        },
      },
    ],
  },

  camp_c_cellar: {
    id: 'camp_c_cellar',
    locationId: 'tunnel_cellar',
    time: '23:20',
    timePeriod: 'night',
    paragraphs: (state) => {
      const heatTier = getHeatTier(getGlobalHeat(state));
      const lines = [
        {
          en: 'Beneath the damp brick arches of the cellar, candlelight catches cold autumn groundwater pooling ankle-deep near the narrow opening. One of the wooden support frames along the threshold sits slightly loose from wet earth—while upstairs on the dark street, the faint echo of distant footsteps makes one of the unnamed neighbors stiffen in fear.',
          de: 'Unter den feuchten Ziegelbögen des Kellers schimmert Kerzenlicht auf kaltem Herbstwasser am schmalen Einstieg. Ein Stützrahmen am Zugang sitzt leicht locker im feuchten Grund – während oben auf der Straße ein fernes Geräusch einen der stillen Nachbarn zusammenzucken lässt.',
        },
        {
          en: 'Friedrich glances quietly at you while holding Emma steady against his chest. “Either we take ten calm minutes to wedge that brace tight and bail the worst of the water before Lukas and the others move through—or we start moving immediately while the street above feels still.”',
          de: 'Friedrich sieht dich ruhig an, während er die kleine Emma fest im Arm hält. „Entweder wir nehmen uns zehn ruhige Minuten, schlagen den Keil nach und schöpfen das Wasser ab, bevor die Kinder hindurchmüssen – oder wir kriechen sofort los, solange oben Stille herrscht.“',
        },
      ];
      if (heatTier === 'high' || heatTier === 'very_high') {
        lines.push({
          en: 'Even two blocks underground, nobody forgets the heavy patrol boots lingering near Mitte courtyards tonight. Friedrich keeps his lamp shaded inside his palm while listening to the quiet cellar ceiling.',
          de: 'Selbst hier unten im Keller vergisst niemand die schweren Stiefel der Streifen in Mitte heute Nacht. Friedrich schirmt die kleine Kerze ab und lauscht still zur Decke hinauf.',
        });
      }
      return lines;
    },
    choices: [
      {
        id: 'camp_c_shore_and_bail',
        text: {
          en: 'Steady the loose brace quietly and bail the entry hollow before guiding the children in',
          de: 'Den Rahmen still nachkeilen und die Senke ausschöpfen, bevor die Kinder einsteigen',
        },
        nextNodeId: 'camp_c_descent',
        effects: {
          updateCharacterState: { characterId: 'friedrich', trustDelta: 10 },
          appendCharacterNote: {
            characterId: 'friedrich',
            note: {
              en: 'Trusted your calm hands at the cellar threshold when his wife and children needed steady nerves most.',
              de: 'Vertraute deiner Besonnenheit am Kellereingang, als seine Frau und Kinder ruhige Nerven brauchten.',
            },
          },
          setCampaignStage: 'descent',
        },
      },
      {
        id: 'camp_c_ignore_seepage',
        text: {
          en: 'Skip checking the wet brace and urge the line into the dark passage at once',
          de: 'Das Wasser übergehen und die Gruppe sofort in den dunklen Gang drängen',
        },
        nextNodeId: 'camp_c_descent',
        effects: {
          setFlags: { camp_c_ignored_seepage: true },
          updateCharacterState: { characterId: 'friedrich', trustDelta: -10 },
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
          en: 'Moving single file beneath the sleeping city, nobody speaks. Halfway through the cramped dark, an elderly neighbor ahead of you loses her breath against the chill earth while six-year-old Lukas whimpers once behind Johanna’s coat. Every shoulder in the line locks tight at once.',
          de: 'Hintereinander bewegt ihr euch lautlos unter der schlafenden Stadt vorwärts. Auf halbem Weg stockt vor dir eine ältere Nachbarin mit flachem Atem in der Kälte, und hinter Johannas Mantel wimmert der kleine Lukas leise auf. Sofort hält die ganze Reihe inne.',
        },
        hasLamp
          ? {
              en: 'You cup your repaired pocket lamp gently inside three fingers so a dim, reassuring glow steadies Lukas’s eyes and calms the trembling stranger ahead of you without spilling light.',
              de: 'Du schirmst deine selbst reparierte Taschenlampe mit drei Fingern ab, sodass ein ruhiger kleiner Lichtschein Lukas und der zitternden Nachbarin vor dir Halt gibt.',
            }
          : {
              en: 'In total blackness beneath the street, only a quiet hand on the boots ahead and calm, even whispers can keep fear from turning into panic.',
              de: 'In völliger Dunkelheit unter der Straße können nur eine ruhige Hand und leise, gefasste Worte verhindern, dass Angst in Panik umschlägt.',
            },
      ];
    },
    choices: [
      {
        id: 'camp_c_steady_group',
        text: {
          en: 'Whisper steadily to Lukas and the neighbor, pace everyone’s breathing, and move together in calm rhythm',
          de: 'Lukas und der Nachbarin ruhig zusprechen, gemeinsam atmen und im ruhigen Takt weiterkriechen',
        },
        nextNodeId: 'camp_c_breakthrough',
        effects: {
          updateCharacterState: [
            { characterId: 'klara', trustDelta: 8 },
            { characterId: 'heinrich', trustDelta: 8 },
          ],
          setCampaignStage: 'breakthrough',
        },
      },
      {
        id: 'camp_c_push_past',
        text: {
          en: 'Hiss sharply for everyone to hurry forward immediately before rising cold catches up',
          de: 'Zischend zur Eile antreiben, bevor die Kälte oder Schritte euch einholen',
        },
        nextNodeId: 'camp_c_breakthrough',
        effects: {
          setFlags: { camp_c_rushed_crawl: true },
          updateCharacterState: [
            { characterId: 'klara', trustDelta: -8 },
            { characterId: 'friedrich', trustDelta: -8 },
          ],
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
        en: 'At the far earthen wall, Friedrich presses his palm flat against cold mortar. Faintly from the Wedding cellar ahead comes the deliberate signal from his brother Michael: three soft taps, pause, two soft taps. Johanna gathers Lukas and Emma close as the final planks shift inward toward West Berlin.',
        de: 'An der vordersten Wand legt Friedrich die Handfläche an das kalte Mauerwerk. Dumpf aus dem Weddinger Keller erklingt das verabredete Zeichen seines Bruders Michael: dreimal leise, Pause, zweimal leise. Johanna zieht Lukas und Emma dicht an sich, während sich die letzte Verkleidung nach West-Berlin öffnet.',
      },
    ],
    dialogue: [
      {
        id: 'camp_c_michael_knock',
        speaker: { en: 'Michael Weber (Wedding Cellar)', de: 'Michael Weber (Keller im Wedding)' },
        text: {
          en: '“Friedrich—is Johanna and the little ones right there with you? Send the children through first into my arms, keep everyone quiet, and clear the line together!”',
          de: '„Friedrich – sind Johanna und die Kinder direkt bei dir? Reich die Kleinen zuerst in meine Arme, bleibt ganz ruhig und kommt alle geordnet herüber!“',
        },
      },
    ],
    choices: [
      {
        id: 'camp_c_pull_last_board',
        text: {
          en: 'Lift Lukas and Emma gently toward Michael’s hands, help Friedrich’s wife through, and follow with Klara and Heinrich',
          de: 'Lukas und Emma behutsam zu Michael hinaufreichen, Johanna helfen und mit Klara und Heinrich folgen',
        },
        nextNodeId: resolveCampaignCOutcome,
        effects: {
          updateCharacterState: [
            { characterId: 'friedrich', trustDelta: 12 },
            { characterId: 'michael', trustDelta: 15 },
          ],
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
        en: 'Dry cellar air rushes inward as Michael Weber catches Lukas and Emma in both arms, pulling Johanna clear while Friedrich steps through beside his brother—and then Friedrich turns back to help hoist the rest of your group onto solid West Berlin stone before you set off into the night toward Anna.',
        de: 'Trockene Kellerluft strömt herein, als Michael Weber Lukas und Emma auffängt und Johanna herüberzieht, während Friedrich an die Seite seines Bruders tritt – und noch einmal mit anfasst, um euch Übrige auf festen West-Berliner Boden zu ziehen, ehe du durch die Nacht zu Anna aufbrichst.',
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
        en: 'A beam groans violently as muddy groundwater surges behind the group—while heavy shouting and blinding flashlights break out down the eastern cellar stairwell before the final opening clears.',
        de: 'Ein Stützbalken ächzt laut unter drückendem Grundwasser, während über der östlichen Kellertreppe plötzlich schwere Stiefel, Rufe und Taschenlampen aufblitzen, bevor alle hindurch sind.',
      },
    ],
    choices: [],
  },

  // =========================================================================
  // CAMPAIGN D: DER DRAHTSEILAKT (THE ZIPLINE ESCAPE) — ANNA'S PLAN & PARTNER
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
        en: 'At Köpenick parish hall, Sabine Richter and Aunt Hannelore sit beside a shaded enamel lamp with the latest unsealed envelope carried from Charlottenburg. Inside is Anna’s handwriting—no cautious postal phrasing this time, every line urgent and clear.',
        de: 'Im Gemeindehof in Köpenick sitzen Sabine Richter und Tante Hannelore neben einer abgeschirmten Emaillelampe vor dem letzten offenen Umschlag aus Charlottenburg. Darin steht Annas Handschrift – diesmal ohne jede Umschreibung, jedes Wort klar und offen.',
      },
      {
        en: '“Anna worked out every angle of this zipline crossing herself over the past six weeks,” Aunt Hannelore reads gently aloud. “She refuses to let you climb onto an empty dark roof without standing directly across from you on the western side with the signal lamp.”',
        de: '„Anna hat diesen gesamten Seilbahn-Plan in den letzten sechs Wochen allein durchdacht und vorbereitet“, liest Tante Hannelore leise vor. „Sie weigert sich, dich auf ein dunkles Dach steigen zu lassen, ohne selbst auf westlicher Seite mit dem Lichtzeichen gegenüberzustehen.“',
      },
    ],
    dialogue: [
      {
        id: 'camp_d_hannelore_line',
        speaker: { en: 'Tante Hannelore', de: 'Tante Hannelore' },
        text: {
          en: '“Understand me, {{playerName}}: Anna is nineteen, not a porcelain doll waiting in a parlor. She conceived this crossing and carries her share of the danger—if you try to rush her or break your word on that roof, she will call it off before throwing both lives away.”',
          de: '„Versteh das richtig, {{playerName}}: Anna ist neunzehn und keine Puppe im Salon. Sie hat diesen Übergang selbst entworfen und trägt ihren Teil der Gefahr – wenn du unüberlegt drängst, bricht sie ab.“',
        },
      },
    ],
    choices: [
      {
        id: 'camp_d_send_confirmation',
        text: {
          en: 'Write a final honest note back to Anna via Hannelore agreeing to wait on her signal',
          de: 'Über Hannelore eine letzte ehrliche Nachricht an Anna schicken und versprechen, auf ihr Zeichen zu warten',
        },
        nextNodeId: 'camp_d_anna_exchange',
        effects: {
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
      const brokenSteady = Boolean(
        state.annaProfile?.promises.some(
          (p) => p.id === 'promise_stay_steady' && p.status === 'broken'
        )
      );
      const hesitantMood =
        brokenSteady || state.storyFlags.zipline_doubts_response === 'concerned';

      const heatTier = getHeatTier(getGlobalHeat(state));
      const lines = [
        {
          en: 'Through the attic skylight, wind smells of wet slate and river oil. Across the narrow canal gap—barely fifteen yards away on the western gable ledge—a small silhouette in a wool coat steps beside an iron chimney where the anchored zipline meets dry stone.',
          de: 'Durch die Dachluke riecht der Wind nach nassem Schiefer und Flusswasser. Jenseits der schmalen Kanallücke – kaum fünfzehn Schritte entfernt am westlichen Dachsims – tritt eine schlanke Gestalt im Wollmantel neben einen Eisenschornstein, an dem das gespannte Seil endet.',
        },
        {
          en: 'It is Anna. Even in the rain without a word spoken aloud, you know the tilt of her shoulders instantly. When the distant street patrol’s cigarette ember pauses near the lower quay wall, she raises one hand—not flashing the crossing light yet, holding you still.',
          de: 'Es ist Anna. Selbst im Regen erkennst du sofort die Haltung ihrer Schultern. Als unten am Kai kurz die Glut einer Streifen-Zigarette aufleuchtet, hebt sie ruhig eine Hand – und hält dich zurück, statt schon das Lichtzeichen zu geben.',
        },
        !hesitantMood
          ? {
              en: 'From her coat she pulls a folded piece of paper—showing only a faint pocket-lamp glow on two quiet words written large so you can read her will even across the dark gap: WAIT FOR MY TWO FLASHES.',
              de: 'Kurz leuchtet sie abgeschirmt auf ein gefaltetes Blatt an ihrer Brüstung, auf dem groß geschrieben steht: WARTE AUF ZWEI BLINKE.',
            }
          : {
              en: 'Her posture looks tense after the shared worries you both voiced in October. She hesitates longer than expected, watching the water below and checking carefully whether you will honor her pause instead of forcing the crossing.',
              de: 'Ihre Haltung wirkt angespannt von den gemeinsamen Sorgen im Oktober. Sie zögert lange und prüft aufmerksam, ob du ihr Zeichen wirklich abwartest, statt eigenmächtig vorzugehen.',
            },
      ];
      if (heatTier === 'high' || heatTier === 'very_high') {
        lines.push({
          en: 'Lower along the canal quay, an extra flashlight beam sweeps slow arcs across moored timber barges—signs of the heightened watch shadowing your name across the district.',
          de: 'Unten am Kai streift ein zusätzlicher Taschenlampenkegel langsam über die vertäuten Kähne – ein spürbares Zeichen der erhöhten Wachsamkeit.',
        });
      }
      return lines;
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
          resolvePromise: { id: 'promise_stay_steady', status: 'kept' },
        },
      },
      {
        id: 'camp_d_rush_before_anna',
        text: {
          en: 'Wave impatiently and move onto the open gable ridge before Anna flashes the clear signal',
          de: 'Ungeduldig winken und auf den offenen First hinaustreten, bevor Anna das Zeichen gibt',
        },
        nextNodeId: resolveCampaignDOutcome,
        effects: {
          setFlags: {
            camp_d_ignored_anna_warning: true,
            camp_d_rushed_span: true,
          },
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
      const heatTier = getHeatTier(getGlobalHeat(state));
      const lines = [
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
      if (heatTier === 'high' || heatTier === 'very_high') {
        lines.push({
          en: 'A dusty note from your uneasy autumn of 1961 still lingers inside a district precinct folder—your promotion at Treptow took two extra years of quiet, spotless attendance before personnel stopped asking polite questions about Charlottenburg.',
          de: 'Eine vergilbte Notiz aus deinem unruhigen Herbst 1961 ruht noch immer in einer Bezirksakte – im Werk Treptow kostete sie dich zwei Jahre länger tadellose Pflichterfüllung, bis die Kaderleitung keine Fragen mehr stellte.',
        });
      } else if (heatTier === 'moderate') {
        lines.push({
          en: 'For a year after 1961, a clerk from the housing office still glanced twice at your mail slot during rent rounds; only slow seasons of quiet routine softened the record.',
          de: 'Ein Jahr nach 1961 warf ein Angestellter der Hausverwaltung noch einen prüfenden Blick auf deinen Briefkasten; erst stille Jahre der Regelmäßigkeit glätteten die Akte.',
        });
      }
      return lines;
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
      const heatTier = getHeatTier(getGlobalHeat(state));
      const lines = [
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
      if (heatTier === 'high' || heatTier === 'very_high') {
        lines.push({
          en: 'Even a decade later, two letters from Anna arrive with neatly resealed envelopes—proof that somewhere in a filing room, your 1961 address never quite vanished from the index cards.',
          de: 'Noch ein Jahrzehnt später treffen zwei Briefe von Anna mit sauber nachgeklebtem Umschlag ein – Zeichen dafür, dass deine Karteikarte aus dem Jahr 1961 nie ganz verschwunden ist.',
        });
      }
      return lines;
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
      const heatTier = getHeatTier(getGlobalHeat(state));
      const lines = [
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
      if (heatTier === 'high' || heatTier === 'very_high') {
        lines.push({
          en: 'When Dieter glances toward the streetlamp outside your curtain, you both still laugh wryly about the grey file they kept on you back in 1961—a reminder that patience outlasts suspicion, even when ink fades slowly.',
          de: 'Als Dieter zur Straßenlaterne vor deinem Vorhang blickt, lächelt ihr beide leise über jene graue Akte aus dem Jahr 1961 – ein Zeichen dafür, dass Geduld am Ende länger hält als jeder Verdacht.',
        });
      }
      return lines;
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

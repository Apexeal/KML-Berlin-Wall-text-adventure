import { EndingId } from '../types/game';

export interface IntertitleSequence {
  label: string;
  outcomeLabel?: string;
  tone?: 'neutral' | 'escape' | 'loss';
  finalActionLabel: string;
  chunks: string[];
}

export const OPENING_INTERTITLE: IntertitleSequence = {
  label: 'Berlin · August 1961',
  tone: 'neutral',
  finalActionLabel: 'Begin',
  chunks: [
    '2 weeks and a day ago your girlfriend Anna went to the west to help her friend move. She stayed the night with her friend.',
    'The next day the wall went up. Your only goal: reunite with your girlfriend.',
  ],
};

export const ENDING_INTERTITLE_TEXTS: Record<EndingId, IntertitleSequence> = {
  A1: {
    label: 'Over the Wall',
    outcomeLabel: 'Pass',
    tone: 'escape',
    finalActionLabel: 'View Closing Record',
    chunks: [
      "As you climb over the Wall, a guard shouts for you to halt. But it's too late. You've made it to the other side.",
      'Somewhere you could see, but never reach. Somewhere your friends, your family, and the person you loved were waiting. And now, somehow, you are here.',
      'The streets are unfamiliar. Tomorrow may be a mystery, but you are finally free. And this time, no one can take that away from you.',
      "You make your way to Anna's apartment. As the door opens, you see her standing there. For a moment, neither of you says a word.",
      "Then she rushes forward, wraps her arms around you, and kisses you. After all this time, you're finally together again.",
    ],
  },
  A2: {
    label: 'Over the Wall',
    outcomeLabel: 'Fail',
    tone: 'loss',
    finalActionLabel: 'View Closing Record',
    chunks: [
      'As you begin to climb the Wall, a guard shouts at you. "HALT!" You don\'t stop. The guard raises his weapon. You keep climbing. He takes aim.',
      'Your footing slips. And in the darkness of the night, a single gunshot rings out.',
      'Some time later, news reaches the West. Another person has died trying to cross the Berlin Wall.',
      'Anna hears the news over the radio. She listens in silence, but when your name is confirmed, she breaks down. She had been waiting for you.',
      'Your story becomes one of many tragedies written into the history of the Berlin Wall.',
    ],
  },
  B1: {
    label: 'Car Smuggling',
    outcomeLabel: 'Pass',
    tone: 'escape',
    finalActionLabel: 'View Closing Record',
    chunks: [
      'After weeks of waiting, the day finally arrives. The man who promised to help you approaches you with a quiet smile. "It\'s time," he says. "Everything is ready."',
      'You follow him, carrying only what you can. You squeeze into the small hidden compartment. The journey feels longer than it should. Every passing moment brings you closer to the border, and closer to the possibility of seeing Anna again.',
      'Then, finally, you hear the words you have been waiting for. "You\'re across." For a moment, you don\'t quite believe it. You shimmy out of the compartment and step into West Berlin.',
      'You look around. The streets are unfamiliar, but for the first time in months, you can walk them freely. The man gives you a quick farewell before disappearing into the crowd. You barely have time to thank him. Your thoughts are already somewhere else.',
      'You make your way to Anna\'s apartment. When she opens the door, she freezes. Then she recognizes you. "You\'re here." She rushes forward and embraces you.',
      "After months of letters, uncertainty, and waiting, there is finally nothing between you. You made it. You're free. And you're finally together again.",
    ],
  },
  B2: {
    label: 'Car Smuggling',
    outcomeLabel: 'Fail',
    tone: 'loss',
    finalActionLabel: 'View Closing Record',
    chunks: [
      'After weeks of waiting, the day finally arrives. The man who promised to help you approaches you. "It\'s time," he says. "Stay calm, and everything will be fine."',
      'You follow him, carrying only what you can. You slip into the concealed compartment. For a while, everything seems normal. You begin to believe that perhaps, after all this time, you might finally make it to Anna.',
      "But your car is called for inspection. They bring a dog before long you're standing outside of the car with your hands up. The authorities have discovered the escape attempt.",
      'You are taken into custody. The man who promised to help is nowhere to be seen. You are brought to Keibelstraße. The questions begin, but you have no answers that can change what has happened.',
      'Some time later, word reaches Anna. She learns that you tried to escape, but that you never made it across. She waits for another letter, hoping that somehow you will find a way to contact her again. But no letter comes.',
      'The person she loves is still somewhere behind the Wall. And once again, all she can do is wait.',
    ],
  },
  C1: {
    label: 'Tunnel Escape',
    outcomeLabel: 'Pass',
    tone: 'escape',
    finalActionLabel: 'View Closing Record',
    chunks: [
      'You soon hear the news that the tunnel is complete. After months of rumors, uncertainty, and waiting, the opportunity you had been hoping for has finally arrived.',
      'You are approached by Michael Weber, the man coordinating the effort from the western side. "It\'s ready," he tells you. "We\'ve been waiting a long time for this. Meet us at the abandoned warehouse on Bernauer Straße at midnight."',
      'Finally the day comes, you gather the letter Anna has sent you and your small amount of personal possessions. You make your way to the tunnel.',
      'When you get there you look around at the others who have gathered. Some are strangers. Others have become friends along the way. All of them share the same hope.',
      'Tonight, you will finally leave East Berlin behind. After everything, the moment has arrived. And somewhere on the other side, a new life is waiting for you.',
      'As you emerge on the other side, you see a familiar face waiting nearby. Anna. She has been waiting for news of you, hoping that one day you would finally make it across.',
      'You take the letter from your pocket, the same one you carried with you through the tunnel. But before you can say a word, Anna rushes forward and embraces you.',
      "For the first time in months, there is no wall between you. No letters to send. No waiting for a reply. You're finally together again.",
    ],
  },
  C2: {
    label: 'Tunnel Escape',
    outcomeLabel: 'Fail',
    tone: 'loss',
    finalActionLabel: 'View Closing Record',
    chunks: [
      'You soon hear the news that the tunnel is complete. After months of rumors, uncertainty, and waiting, the opportunity you had been hoping for has finally arrived.',
      'You are approached by Michael Weber, the man coordinating the effort from the western side. "It\'s ready," he tells you. "We\'ve been waiting a long time for this. Meet us at the abandoned warehouse on Bernauer Straße at midnight."',
      'Finally, the day comes. You gather the letter Anna sent you and your few personal possessions. You make your way to the meeting place.',
      'But when you arrive, something is wrong. Instead of finding the people you expected, you are met by the authorities. Your escape has been discovered.',
      "You are arrested and taken to Keibelstraße. As you are escorted away, Anna's letters slip from your pocket and scatter across the street. You don't get to pick them up.",
      'Some time later, news reaches the West. The tunnel escape has failed, and those involved have been arrested. Anna hears the news. She recognizes your name immediately.',
      'She sits quietly, holding the last letter you sent her, knowing that the person she loves is now somewhere behind the Wall once again. She will never receive another letter from you.',
    ],
  },
  D1: {
    label: 'Zipline Escape',
    outcomeLabel: 'Pass',
    tone: 'escape',
    finalActionLabel: 'View Closing Record',
    chunks: [
      'The air rushes past your ears as you glide through the night sky. Anna is waiting for you on the other side, watching as you make your way across the Wall.',
      'The stars twinkle above you. Far below, a guard walks along, completely unaware of the escape unfolding above him.',
      'The plan goes smoothly without incident. And then, finally, your feet touch the ground on the other side.',
      'You reunite with Anna. She rushes forward, wraps her arms around you, and plants a kiss on your cheek.',
      "After all this time, after everything you've been through, you are together again. You are finally free.",
    ],
  },
  D2: {
    label: 'Zipline Escape',
    outcomeLabel: 'Fail',
    tone: 'loss',
    finalActionLabel: 'View Closing Record',
    chunks: [
      'Anna watches your progress intently as you prepare to cross. You begin your journey across the Wall. For a moment, everything seems to be going according to plan.',
      'Then your clothing catches. Suddenly, a flashlight shines on you. Then another. A guard shouts, "Runter da!"',
      'There is no choice. Your escape has been discovered.',
      'Anna watches helplessly from the other side as you are taken away. Very soon, Keibelstraße has a new inhabitant.',
    ],
  },
  E1: {
    label: 'November 9, 1989',
    outcomeLabel: 'Wait 28 Years',
    tone: 'neutral',
    finalActionLabel: 'View Closing Record',
    chunks: [
      'You decide not to escape. The risks are too great, and you have come to believe that perhaps the safest thing to do is wait.',
      'Days become weeks. Weeks become months. And eventually, the months become years. Life goes on. You continue working, meet new people, and watch East Berlin change around you.',
      'But through it all, you never forget Anna. You keep her letters. You remember the promises you made. And somewhere in the back of your mind, you still hope that one day you will be together again.',
      'Then, on November 9, 1989, everything changes. The news spreads across Berlin. The border crossings are opening. People gather at the Wall, celebrating, embracing, and finally crossing freely.',
      'After twenty-eight years, the Wall is coming down. You are finally free. You make your way to West Berlin, carrying the memories of the life you left behind.',
      'You search for Anna, following old addresses and asking anyone who might know where she went. Eventually, you find her. But things are different now.',
      'Anna moved on. She got married, built a family, and now has four children. She has a life of her own, one that began while you were separated. She remembers you. She remembers the letters, the promises, and the years before the Wall divided you. But she cannot return to the life you once shared.',
      'You stand there, finally free to go wherever you want, but with nowhere left to go. You waited twenty-eight years for the Wall to come down. And when it finally did, the person you had been waiting for was no longer waiting for you.',
    ],
  },
};

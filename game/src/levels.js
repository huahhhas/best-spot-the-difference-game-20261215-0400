// Twinlight Atelier: Grand Tour — eight paired paintings, 68 differences.
// Coordinates live in each painting's own 600x600 space; the painter draws
// the left panel plain and the right panel with each difference applied,
// so a difference's circle always sits on the thing that changed.

export const SCENE = 600;

const diff = (id, x, y, r, label) => ({ id, x, y, r, label });

export const LEVELS = [
  {
    id: 'harbor', name: 'Harbor Dawn', place: 'Painting I · the quay at first light',
    time: 80, hints: 3, sky: '#ffe3b3',
    diffs: [
      diff('gull', 118, 112, 36, 'A gull has flown off'),
      diff('cloud', 342, 88, 46, 'A cloud drifted in'),
      diff('window', 92, 318, 32, 'A window went dark'),
      diff('sail', 196, 372, 44, 'The sail changed its stripes'),
      diff('lighthouse', 508, 277, 42, 'The lighthouse was repainted'),
    ],
  },
  {
    id: 'bakery', name: 'The Cozy Bakery', place: 'Painting II · warm bread, warmer light',
    time: 95, hints: 3, sky: '#ffd9c2',
    diffs: [
      diff('lamp', 150, 92, 38, 'A lampshade changed colour'),
      diff('clock', 486, 108, 38, 'The clock tells another time'),
      diff('loaf', 128, 238, 40, 'A loaf left the shelf'),
      diff('cake', 300, 338, 42, 'The cake berries changed'),
      diff('plant', 84, 452, 38, 'The plant bloomed'),
      diff('catbow', 468, 430, 38, 'The cat lost its bow'),
    ],
  },
  {
    id: 'market', name: 'Night Market', place: 'Painting III · lanterns over the stalls',
    time: 110, hints: 3, sky: '#2b2350',
    diffs: [
      diff('moon', 512, 84, 40, 'The moon waned'),
      diff('lantern', 150, 150, 36, 'A lantern turned gold'),
      diff('banner', 330, 210, 40, 'The banner sign changed'),
      diff('awning', 170, 268, 46, 'An awning was re-striped'),
      diff('fishsign', 452, 286, 40, 'The fish sign turned around'),
      diff('fruit', 150, 448, 44, 'Oranges became green apples'),
      diff('jars', 472, 448, 40, 'A jar went missing'),
    ],
  },
  {
    id: 'alpine', name: 'Alpine Cabin', place: 'Painting IV · snow, smoke and pine',
    time: 125, hints: 3, sky: '#cfe8ff',
    diffs: [
      diff('flag', 108, 150, 36, 'A flag appeared on the peak'),
      diff('smoke', 398, 150, 42, 'The chimney smoke thinned'),
      diff('icicles', 252, 308, 36, 'The icicles melted'),
      diff('ornaments', 512, 300, 42, 'The pine lost its ornaments'),
      diff('cabinwindow', 330, 330, 36, 'A curtain closed'),
      diff('scarf', 128, 420, 40, 'The snowman changed scarves'),
      diff('bird', 196, 438, 34, 'A bird left the fence'),
      diff('sled', 452, 478, 44, 'The sled was repainted'),
    ],
  },
  {
    id: 'glasshouse', name: 'Botanical Glasshouse', place: 'Painting V · green under glass',
    time: 140, hints: 3, sky: '#dff5d8',
    diffs: [
      diff('pane', 360, 96, 42, 'A glass pane turned amber'),
      diff('hanging', 150, 128, 40, 'The hanging plant flowered'),
      diff('butterfly', 452, 150, 38, 'The butterfly changed wings'),
      diff('fountainbird', 300, 330, 42, 'A bird left the fountain'),
      diff('cushion', 452, 392, 40, 'The bench cushion changed'),
      diff('roses', 120, 430, 42, 'The roses turned white'),
      diff('can', 478, 478, 42, 'The watering can was repainted'),
      diff('potstripe', 300, 492, 40, 'A pot lost its stripe'),
      diff('mushrooms', 84, 520, 36, 'A mushroom sprouted'),
    ],
  },
  {
    id: 'library', name: 'Clockwork Library', place: 'Painting VI · books, brass and midnight',
    time: 155, hints: 3, sky: '#33254d',
    diffs: [
      diff('star', 84, 108, 36, 'A star appeared at the window'),
      diff('bigclock', 300, 128, 46, 'The great clock moved on'),
      diff('bookspine', 150, 208, 42, 'A book changed its spine'),
      diff('owl', 484, 238, 40, 'The owl lost its glasses'),
      diff('ladderbook', 408, 300, 38, 'A book left the ladder'),
      diff('globe', 112, 392, 44, 'The globe was redrawn'),
      diff('desk lamp', 392, 392, 40, 'The desk lamp warmed'),
      diff('candle', 206, 452, 36, 'A candle went out'),
      diff('gear', 492, 430, 44, 'A gear turned to copper'),
      diff('rug', 300, 522, 44, 'The rug medallion changed'),
    ],
  },
  {
    id: 'reef', name: 'Coral Reef', place: 'Painting VII · treasure under the waves',
    time: 170, hints: 3, sky: '#0b5e6b',
    diffs: [
      diff('turtle', 148, 150, 46, 'The turtle shell was repainted'),
      diff('bubbles', 386, 92, 38, 'A bubble trail vanished'),
      diff('jelly', 486, 128, 42, 'The jellyfish turned violet'),
      diff('leader', 318, 216, 40, 'The lead fish changed colour'),
      diff('coral', 92, 348, 44, 'A coral branch turned teal'),
      diff('seahorse', 528, 322, 40, 'The seahorse turned around'),
      diff('anchor', 196, 428, 42, 'The anchor lost its rope'),
      diff('anemone', 512, 452, 42, 'The anemone bloomed purple'),
      diff('pearl', 308, 486, 44, 'The pearl turned to gold'),
      diff('starfish', 104, 522, 38, 'The starfish changed colour'),
      diff('chest', 452, 528, 46, 'The treasure gems changed'),
    ],
  },
  {
    id: 'desert', name: 'Desert Caravan', place: 'Painting VIII · sunset at the oasis',
    time: 185, hints: 3, sky: '#ff9e6b',
    diffs: [
      diff('firststar', 92, 88, 38, 'The first star appeared early'),
      diff('birds', 392, 108, 40, 'A desert bird flew off'),
      diff('coconuts', 118, 214, 42, 'Coconuts ripened on the palm'),
      diff('tentflag', 478, 238, 40, 'The tent flag changed shape'),
      diff('lanternpost', 196, 312, 40, 'A caravan lantern turned blue'),
      diff('tentstripe', 478, 348, 46, 'The tent was re-striped'),
      diff('saddle', 308, 386, 46, 'The camel blanket changed'),
      diff('pondduck', 128, 442, 40, 'A duck landed on the oasis'),
      diff('cactusflower', 544, 448, 40, 'The cactus flowered'),
      diff('pots', 196, 506, 42, 'A clay pot went missing'),
      diff('rugpattern', 330, 520, 46, 'The rug pattern changed'),
      diff('crate', 452, 502, 42, 'The crate mark changed'),
    ],
  },
];

export const TOTAL_DIFFS = LEVELS.reduce((sum, level) => sum + level.diffs.length, 0);

// levels.js — the six paired paintings: where each quiet lie hides,
// how big its click target is, and the caption that names it when found.
import { paintHarbor, paintMarket } from './scenes-harbor-market.js';
import { paintAlpine, paintGlasshouse } from './scenes-alpine-glass.js';
import { paintReef, paintDesert } from './scenes-reef-desert.js';

const d = (id, x, y, r, label, alt = null) => ({ id, x, y, r, label, alt });

export const LEVELS = [
  {
    name: 'Harbor Dawn', sub: 'Painting I · first light', time: 115, paint: paintHarbor,
    diffs: [
      d('sun-ring', 452, 300, 62, 'The sun grew a halo ring'),
      d('gull', 255, 120, 30, 'A gull slipped away'),
      d('window', 241, 289, 27, 'A cottage window lit up'),
      d('lighthouse', 545, 272, 48, 'The lighthouse was repainted teal'),
      d('flag', 128, 348, 28, 'The little flag changed colour'),
      d('sail', 318, 408, 44, 'The big sail turned violet'),
      d('barrel', 150, 480, 32, 'A barrel rolled off the dock'),
      d('bunting', 318, 460, 30, 'One pennant turned violet'),
      d('cat-bow', 342, 458, 29, 'The dock cat lost her bow'),
    ],
  },
  {
    name: 'Night Market', sub: 'Painting II · lanterns & stalls', time: 130, paint: paintMarket,
    diffs: [
      d('star', 508, 62, 30, 'The brightest star winked out'),
      d('moon', 84, 78, 42, 'The crescent moon flipped'),
      d('bulb', 300, 165, 27, 'One festoon bulb turned violet'),
      d('awning', 98, 312, 48, 'The fruit stall awning turned teal'),
      d('sign', 300, 353, 33, 'The heart sign became a star'),
      d('fruit', 98, 415, 48, 'The oranges turned to plums'),
      d('lantern', 300, 288, 37, 'The grand lantern turned teal'),
      d('cat-bow', 404, 484, 29, 'The market cat swapped her bow'),
      d('balloon', 556, 452, 37, 'A red balloon floated away'),
    ],
  },
  {
    name: 'Alpine Cabin', sub: 'Painting III · aurora & ice', time: 145, paint: paintAlpine,
    diffs: [
      d('smoke', 252, 240, 33, 'A puff of chimney smoke vanished'),
      d('wreath', 176, 416, 29, 'The wreath lost its berries'),
      d('window', 228, 400, 35, 'A cabin window went dark'),
      d('sled', 352, 472, 44, 'The sled was repainted teal'),
      d('nose', 518, 384, 29, 'The snowman nose pointed skyward'),
      d('scarf', 512, 412, 35, 'The snowman scarf turned violet'),
      d('antler', 374, 349, 33, 'The deer lost an antler'),
      d('pine-star', 572, 342, 30, 'The pine-top star hopped trees', [34, 322]),
      d('prints', 282, 496, 40, 'The footprints stopped early'),
    ],
  },
  {
    name: 'Botanical Glasshouse', sub: 'Painting IV · glass & leaves', time: 155, paint: paintGlasshouse,
    diffs: [
      d('pot', 472, 190, 44, 'A hanging pot turned violet'),
      d('tulips', 88, 498, 52, 'The tulip bed turned violet'),
      d('jet', 300, 330, 40, 'The fountain jet fell silent'),
      d('parrot-wing', 469, 234, 37, 'The parrot wing turned teal'),
      d('butterfly', 392, 300, 35, 'An orange butterfly fluttered off'),
      d('bee', 108, 452, 31, 'The bee lost a stripe'),
      d('sign', 209, 442, 31, 'The garden sign bloomed bigger'),
      d('watering-can', 540, 490, 36, 'The watering can turned rose'),
      d('path-heart', 300, 496, 30, 'A heart appeared on the path stone'),
    ],
  },
  {
    name: 'Coral Reef', sub: 'Painting V · sunken treasure', time: 170, paint: paintReef,
    diffs: [
      d('coral', 462, 452, 52, 'The pink coral turned teal'),
      d('starfish', 96, 512, 31, 'The starfish turned blue'),
      d('turtle', 150, 196, 66, 'The turtle shell grew golden stars'),
      d('jelly', 330, 140, 52, 'The jellyfish turned violet'),
      d('hero-fish', 268, 268, 46, 'The lead fish turned blue'),
      d('school-fish', 396, 326, 33, 'A fish left the school'),
      d('seahorse-crown', 498, 258, 31, 'The seahorse lost its crown'),
      d('gems', 374, 440, 44, 'The chest gems swapped colours'),
      d('bubbles', 430, 212, 48, 'A bubble trail vanished'),
      d('clown-stripes', 280, 460, 31, 'The clownfish lost its stripes'),
    ],
  },
  {
    name: 'Desert Caravan', sub: 'Painting VI · oasis dusk', time: 185, paint: paintDesert,
    diffs: [
      d('sun-face', 300, 328, 54, 'The setting sun started smiling'),
      d('planet-ring', 512, 92, 40, 'The little planet grew a ring'),
      d('arch-gem', 114, 245, 31, 'The arch keystone turned teal'),
      d('dates', 406, 342, 33, 'The dates turned to violets'),
      d('tent-stripe', 215, 448, 52, 'The tent stripes turned teal'),
      d('tent-flag', 227, 396, 29, 'The tent flag turned gold'),
      d('blanket', 322, 407, 40, 'The saddle blanket turned teal'),
      d('camel-bell', 487, 373, 29, 'The far camel lost its bell'),
      d('cactus-flower', 566, 368, 29, 'The cactus flower closed'),
      d('carpet', 118, 518, 40, 'The carpet star became a heart'),
    ],
  },
];

export const MODES = {
  relaxed: { label: 'Relaxed', timeMul: 1.5, hints: 5, wrongSecs: 2, scoreMul: 1 },
  classic: { label: 'Classic', timeMul: 1, hints: 3, wrongSecs: 3, scoreMul: 1 },
  expert: { label: 'Expert', timeMul: 0.72, hints: 1, wrongSecs: 5, scoreMul: 1.5 },
};

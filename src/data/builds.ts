/* Everything shown on /builds. Results of films that are not out yet stay off this page. */

/* The server only finds a page in a folder by its full name, as with /games/index.html. */
export const CANYON_PLAY_URL = '/play/canyon-crossing/index.html';
export const CANYON_REPO_URL = 'https://github.com/Renaissance-AI-Solutions/canyon-crossing';
export const PARKBENCH_REPO_URL = 'https://github.com/Renaissance-AI-Solutions/parkbench';
export const CHANNEL_URL = 'https://www.youtube.com/@TheAIRenaissance';

export const BUILDS_META = {
  title: 'Engineering contests for AI models | Tyler Eakes, The AI Renaissance',
  description:
    'Claude, GPT, Gemini, Grok and Qwen each design machines for the same challenge, and a simulation decides who wins. Play the open-source Canyon Crossing test and preview the next films by Tyler Eakes.',
} as const;

export interface Contestant {
  model: string;
  maker: string;
}

export const CONTESTANTS: Contestant[] = [
  { model: 'Claude Opus 5.6', maker: 'Anthropic' },
  { model: 'GPT-6.3 Astra', maker: 'OpenAI' },
  { model: 'Gemini 4 Neon', maker: 'Google' },
  { model: 'Grok 4.7', maker: 'xAI' },
  { model: 'Qwen 4 Max', maker: 'Alibaba' },
];

export interface PreviewItem {
  id: string;
  title: string;
  challenge: string;
  detail: string;
  status: string;
  poster: string;
  posterAlt: string;
  clip?: string;
  facts: { label: string; text: string }[];
  gallery: GalleryPicture[];
  watch?: string;
}

/** `file` is a name in /media/builds/gallery; each has a 1280 px and a `-small` version. */
export interface GalleryPicture {
  file: string;
  caption: string;
}

export const PREVIEWS: PreviewItem[] = [
  {
    id: 'first-flight',
    title: 'First Flight',
    challenge: 'Design a whole plane around an empty cockpit.',
    detail:
      'Each AI gets a bare cockpit with an 81-kilo robot strapped in, and writes its plane as a list of parts: wings, fins, engines, wheels and tubes. Everything it adds weighs something and can break. One shared pilot program flies all five planes by the flight plans their designers wrote.',
    facts: [
      {
        label: 'The tests',
        text: 'Take off in the shortest distance, glide off a mountain with the engine off, roll all the way round, race round a pylon and fly through ten rings.',
      },
      {
        label: 'The problem',
        text: 'No AI ever sees its plane fly. It gets the numbers of two practice rounds and may change one part after each.',
      },
      {
        label: 'The surprise',
        text: 'For the final, every plane has to carry a second robot.',
      },
    ],
    status: 'In final review',
    poster: '/media/builds/first-flight.jpg',
    posterAlt: 'An orange and blue plane designed by an AI stands on its nose in a meadow below a snowy mountain.',
    clip: '/media/builds/first-flight.mp4',
    gallery: [
      { file: 'flight-claude', caption: "Claude's plane, Javelin Kite" },
      { file: 'flight-gpt', caption: "GPT's plane, Copperhead" },
      { file: 'flight-gemini', caption: "Gemini's plane, Silver Peregrine" },
      { file: 'flight-grok', caption: "Grok's plane, Petrel, on its first practice flight" },
      { file: 'flight-qwen', caption: "Qwen's plane, Kestrel" },
      { file: 'flight-five', caption: 'All five planes from above' },
      { file: 'flight-ring', caption: 'The ring course above the harbor' },
      { file: 'flight-flyer', caption: 'Our copy of the 1903 Wright Flyer, flown as a check on the physics' },
    ],
  },
  {
    id: 'boxcar-derby',
    title: 'Boxcar Derby',
    challenge: 'Build a car with no engine and send it down a mountain.',
    detail:
      'Every car starts as the same seat with a robot belted into it. Around that, each AI designs a frame, wheels, bodywork in any shape and lead for weight. Gravity does the rest. A wheel with too much load on it comes off, and a belt that is pulled too hard tears.',
    facts: [
      {
        label: 'The tests',
        text: 'A 300-meter slope, a winding mountain road and a jump over a row of zombies. Then a loop, a wall that goes straight up and a field with a hundred more zombies.',
      },
      {
        label: 'The problem',
        text: 'One car has to do everything. Heavy cars are fast down a slope and hard to stop on a mountain road.',
      },
      {
        label: 'The surprise',
        text: 'After the jump, every car gets a rocket.',
      },
    ],
    status: 'Being rendered',
    poster: '/media/builds/gallery/derby-five.jpg',
    posterAlt: 'Five cars without engines, each with a robot driver, lined up across five lanes.',
    clip: '/media/builds/boxcar-derby.mp4',
    gallery: [
      { file: 'derby-claude', caption: "Claude's car, Lead Marlin, with two hulls and a tall tail fin" },
      { file: 'derby-gpt', caption: "GPT's car, Copperhead, with its lead in two long side bodies" },
      { file: 'derby-gemini', caption: "Gemini's car, Cobalt Lance" },
      { file: 'derby-grok', caption: "Grok's first car, Quill: thirty feet from nose to tail" },
      { file: 'derby-qwen', caption: "Qwen's car, Longnose Pike, the lightest at the start" },
      { file: 'derby-seat', caption: 'What every AI starts with: a seat and a robot' },
      { file: 'derby-pass', caption: 'On the mountain road' },
    ],
  },
  {
    id: 'warehouses',
    title: 'Five Rival Warehouses',
    challenge: 'Turn an empty hall into a delivery company that runs itself.',
    detail:
      'Each AI gets $150,000, a hall with ten doors and a price list. In sixty minutes it lays out the belts, scanners, robots and trucks, and writes every rule that runs them. Then the doors open, the boxes come in and nobody may touch anything.',
    facts: [
      {
        label: 'The score',
        text: 'Every box that reaches the right town earns $100. Late express boxes cost money.',
      },
      {
        label: 'The problem',
        text: 'Every day, the belt that has carried the most boxes stops for four minutes. Two of the ten towns have roadwork.',
      },
      {
        label: 'The second chance',
        text: 'After round one, each AI reads a report on its own warehouse and gets sixty minutes to rebuild for 1,400 boxes a day.',
      },
    ],
    status: 'On YouTube now',
    watch: 'https://www.youtube.com/watch?v=oQy67lk2VZ8',
    poster: '/media/builds/gallery/warehouse-row.jpg',
    posterAlt: 'Five warehouses in a row below the mountains, each with the emblem of its AI and $150,000.',
    clip: '/media/builds/warehouses.mp4',
    gallery: [
      { file: 'warehouse-floor', caption: "Claude's warehouse: two halves that mirror each other" },
      { file: 'warehouse-gpt', caption: "GPT's warehouse scans every box twice" },
      { file: 'warehouse-gemini', caption: "Gemini's warehouse has a belt that works like a fuse" },
      { file: 'warehouse-grok', caption: "Grok's warehouse: sixteen robots carry boxes" },
      { file: 'warehouse-qwen', caption: "Qwen's warehouse has two of everything" },
      { file: 'warehouse-scan', caption: 'A scanner reads where a box has to go' },
    ],
  },
  {
    id: 'amphibious-rescue',
    title: 'Amphibious Rescue',
    challenge: 'Build a machine, cross a river and bring a robot home.',
    detail:
      'On the far side of a river lies a robot that weighs 81 kilos, is switched off and cannot hold on. Each AI designs a machine that can drive, swim and pick it up. Then it drives that machine itself, in one race with the other four.',
    facts: [
      {
        label: 'The workshop',
        text: 'Ten turns, each with a design and up to three practice runs.',
      },
      {
        label: 'The race',
        text: 'The world stops every few seconds. Each AI gets a report and a picture, and sends its next orders.',
      },
      {
        label: 'The finish',
        text: 'The robot has to lie still on its own pad, clear of the machine. The first robot home wins.',
      },
    ],
    status: 'In final review',
    poster: '/media/builds/amphibious-rescue.jpg',
    posterAlt: 'A green machine with two floats drives out of a river with a robot lying in its tray.',
    clip: '/media/builds/amphibious-rescue.mp4',
    gallery: [
      { file: 'rescue-five', caption: 'The five machines' },
      { file: 'rescue-claude', caption: "Claude's machine at the river" },
      { file: 'rescue-gpt', caption: "GPT's machine in the workshop" },
      { file: 'rescue-gemini', caption: "Gemini's machine in the workshop, built from 67 parts" },
      { file: 'rescue-grok', caption: "Grok's machine in the workshop" },
      { file: 'rescue-qwen', caption: "Qwen's and Gemini's machines at the start of the race" },
    ],
  },
  {
    id: 'canyon-crossing',
    title: 'Canyon Crossing',
    challenge: 'Get a robot across a canyon with $10,000 in parts and no test flights.',
    detail:
      'The parts list has bridges, wings, launch cells, a fan, brakes and landing pads. Each AI works out the physics on paper and sends one design. This is the contest you can play on this page.',
    facts: [
      { label: 'Round one', text: 'Every AI crosses the same 30-meter gap.' },
      {
        label: 'Round two',
        text: 'It redesigns its machine and decides how wide a gap it dares to try, up to 180 meters.',
      },
      {
        label: 'The score',
        text: 'Distance counts most, then speed, then the money that is left. A miss scores nothing.',
      },
    ],
    status: 'In final review',
    poster: '/media/builds/canyon-crossing.jpg',
    posterAlt: 'A robot on a winged cart with a ring-shaped fan flies past a waterfall in a red canyon.',
    clip: '/media/builds/canyon-crossing.mp4',
    gallery: [
      { file: 'canyon-wings', caption: 'A cart with wings and a fan, in the air' },
      { file: 'canyon-parts', caption: 'The parts list, the same for every AI' },
      { file: 'canyon-gpt', caption: "GPT's first machine at the edge" },
      { file: 'canyon-gemini', caption: "Gemini's first machine at the edge" },
      { file: 'canyon-qwen', caption: "Qwen's first machine, on a launch rail" },
      { file: 'canyon-side', caption: 'How the referee sees a flight' },
    ],
  },
  {
    id: 'sixth-tank',
    title: 'The Sixth Tank',
    challenge: 'Five AIs design a fish. A sixth AI designs the shark.',
    detail:
      'Nobody steers the animals. Each AI chooses a body, and the animals teach themselves to swim, chase and escape. Then 100 fish, 20 from each AI, share a reef with one shark for three minutes.',
    facts: [
      {
        label: 'The design',
        text: 'Length, depth and fins, and one budget to split between power, turning and sight.',
      },
      {
        label: 'The problem',
        text: 'A longer fish swims faster in a straight line, but it turns more slowly and is easier to catch.',
      },
      {
        label: 'The score',
        text: 'The most fish left alive wins, counted over 960 hunts because training has luck in it.',
      },
    ],
    status: 'In final review',
    poster: '/media/builds/sixth-tank.jpg',
    posterAlt: 'A shark swims up toward white rays and small fish above a rocky reef.',
    clip: '/media/builds/sixth-tank.mp4',
    gallery: [
      { file: 'tank-claude', caption: "Claude's fish, Quickfin" },
      { file: 'tank-gpt', caption: "GPT's fish, Riptide" },
      { file: 'tank-gemini', caption: "Gemini's fish, Kitefin" },
      { file: 'tank-grok', caption: "Grok's fish, Ghost Ray" },
      { file: 'tank-qwen', caption: "Qwen's fish, Jinkfin" },
      { file: 'tank-shark', caption: "The shark, designed by Kimi K3.2 Flash, next to Grok's fish" },
      { file: 'tank-center', caption: 'The research center where the tanks stand' },
    ],
  },
];

export interface WorkshopItem {
  title: string;
  challenge: string;
  picture: string;
  alt: string;
}

/* The pictures show our own practice machines and buildings, not entries of the AIs. */
export const IN_THE_WORKSHOP: WorkshopItem[] = [
  {
    title: 'Keep the Lights On',
    challenge:
      'Design a dam and three wind turbines on one budget. Then run both through a six-hour hurricane, with new orders every thirty minutes, and keep a town powered.',
    picture: 'grid-wind',
    alt: 'Three white wind turbines stand in blue water off a green coast.',
  },
  {
    title: 'Last House Standing',
    challenge:
      'Design a luxury beach house for a family of six. An earthquake, a hurricane, a tsunami, a rockslide and a tornado test what it is still worth afterward.',
    picture: 'house-row',
    alt: 'Three different houses stand on a beach below a steep green hill.',
  },
  {
    title: 'One Motor to the Summit',
    challenge:
      'One motor, one battery charge and any machine you like. The first to press the switch of the beacon on a snowy summit wins.',
    picture: 'motor',
    alt: 'A flying machine with four rotors comes up to a red and white beacon on a snowy summit.',
  },
  {
    title: 'Evacuate Hundred Lots',
    challenge:
      'A hurricane is one day away and 1,000 robots live in the city. Each AI builds cars, ferries, planes, bridges and shelters to save as many as it can.',
    picture: 'evacuate',
    alt: 'A dense, colorful harbor city seen from the air.',
  },
  {
    title: 'Five Skyscrapers',
    challenge:
      'Design a tower for $90 million on a small city lot. One of its tests: get a raw egg from the roof to the street in one piece.',
    picture: 'towers',
    alt: 'Five tall, lit towers stand above a harbor city at dusk.',
  },
];

export interface VideoItem {
  id: string;
  title: string;
  summary: string;
  /** ISO date of the upload. */
  published: string;
  length: string;
  thumb: string;
  note?: string;
  extra?: { label: string; href: string };
}

/* Newest first. Headings are ours: YouTube titles are often being tested against each other. */
export const VIDEOS: VideoItem[] = [
  {
    id: 'oQy67lk2VZ8',
    title: 'Five AIs run rival warehouses',
    summary:
      'Each gets $150,000 and an empty hall, and sets up the belts, robots, trucks and every rule that runs them.',
    published: '2026-12-31',
    length: '15:55',
    thumb: '/media/builds/video-warehouses.jpg',
  },
  {
    id: 'CcNyNiCV3bM',
    title: '100 zombies and a van of fireworks',
    summary:
      'Five AIs play the same night live. Every three seconds they see three camera pictures and give new orders by radio.',
    published: '2026-12-30',
    length: '14:50',
    thumb: '/media/builds/video-midnight-farm.jpg',
  },
  {
    id: '0suVmPRYPWE',
    title: 'Creatures that learn to walk',
    summary:
      'Five AIs each design one animal. It learns to run by itself in a physics simulation. Then a predator arrives.',
    published: '2026-12-29',
    length: '16:26',
    thumb: '/media/builds/video-creatures.jpg',
    note: '40,000+ views in its first three days',
  },
  {
    id: 'WmBCH-I2ZmQ',
    title: 'Four AIs pilot a role-playing game, live',
    summary:
      'Clean Signal, our live show: four AI pilots try to free a city while viewers vote on where they go.',
    published: '2026-12-27',
    length: '2:14:31',
    thumb: '/media/builds/video-clean-signal.jpg',
  },
  {
    id: 'LT6Cq8C2dYo',
    title: 'Five AIs build rival theme parks',
    summary:
      '$200 million each and twenty seasons. They write every ride as code, set the prices and fight over the same visitors.',
    published: '2026-12-26',
    length: '24:33',
    thumb: '/media/builds/video-parkbench.jpg',
    extra: { label: 'Source on GitHub', href: PARKBENCH_REPO_URL },
  },
  {
    id: 'gG8qqkYPqXc',
    title: 'Six AIs booby-trap a Christmas house',
    summary:
      'The same house, the same household items and the same two burglars. Whose presents stay the longest?',
    published: '2026-12-24',
    length: '13:31',
    thumb: '/media/builds/video-christmas-house.jpg',
  },
  {
    id: 'sRZIYIpbQyk',
    title: 'Three local AIs, four game tests, one Mac',
    summary:
      'Glimmer 1.5 30B, Qwen 4 35B and Inkling 2 Mini build a sea monster, a boss fight, a train run and a racing game.',
    published: '2026-12-22',
    length: '8:21',
    thumb: '/media/builds/video-sea-monster.jpg',
  },
  {
    id: 'fX_GZLok4oQ',
    title: 'Three games made with GPT-6.3 Astra',
    summary: 'A boss rush, an arcade shooter and an open-world adventure. All three run in your browser.',
    published: '2026-12-15',
    length: '8:36',
    thumb: '/media/builds/video-three-games.jpg',
    extra: { label: 'Play the games', href: '/games/index.html' },
  },
  {
    id: 'C4jkjCHmTDo',
    title: 'One AI plays a game another AI built',
    summary: 'Claude Fable 5.2 built a real-time wizard duel. ChatGPT Skydive takes control of a Mac and plays it.',
    published: '2026-12-15',
    length: '5:43',
    thumb: '/media/builds/video-hexgrove.jpg',
  },
  {
    id: 'PSjopRK9-po',
    title: 'Four AI kings go to war',
    summary:
      'Four kings, twelve generals, 108 troops. The kings write letters and make alliances, and their soldiers can break them.',
    published: '2026-12-13',
    length: '17:00',
    thumb: '/media/builds/video-four-armies.jpg',
  },
  {
    id: 'o83fCiMSk9Y',
    title: 'Eleven AI models play lawyer',
    summary: 'A look at Malpractice Bench by Litil: six simulated legal cases, 641 runs and some surprising phone calls.',
    published: '2026-12-09',
    length: '11:21',
    thumb: '/media/builds/video-lawyers.jpg',
  },
  {
    id: 'BU46W8r1yAk',
    title: 'A local AI builds a strategy game, then plays it',
    summary: 'Qwen 4 35B wrote all of the code on a Mac. Then it played three other AI models in logged games.',
    published: '2026-12-08',
    length: '9:26',
    thumb: '/media/builds/video-strategy-game.jpg',
  },
];

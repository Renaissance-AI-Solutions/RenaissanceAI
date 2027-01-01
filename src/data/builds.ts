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
}

export const PREVIEWS: PreviewItem[] = [
  {
    id: 'canyon-crossing',
    title: 'Canyon Crossing',
    challenge: 'Get a robot across a canyon with $10,000 in parts and no test flights.',
    detail:
      'Every AI first crosses the same 30-meter gap. Then it redesigns its machine and decides how wide a gap it dares to try, up to 180 meters.',
    status: 'In final review',
    poster: '/media/builds/canyon-crossing.jpg',
    posterAlt: 'A robot on a winged cart with a ring-shaped fan flies past a waterfall in a red canyon.',
    clip: '/media/builds/canyon-crossing.mp4',
  },
  {
    id: 'first-flight',
    title: 'First Flight',
    challenge: 'Design a whole plane around an empty cockpit.',
    detail:
      'Any shape, any size. It has to take off, glide off a mountain, roll all the way round, race and fly through ten rings in a physics simulation.',
    status: 'In final review',
    poster: '/media/builds/first-flight.jpg',
    posterAlt: 'An orange and blue plane designed by an AI stands on its nose in a meadow below a snowy mountain.',
    clip: '/media/builds/first-flight.mp4',
  },
  {
    id: 'amphibious-rescue',
    title: 'Amphibious Rescue',
    challenge: 'Build a machine, cross a river and bring a robot home.',
    detail:
      'The robot weighs 81 kilos, is switched off and cannot hold on. Each AI designs its machine and then drives it, in one race against the other four.',
    status: 'In final review',
    poster: '/media/builds/amphibious-rescue.jpg',
    posterAlt: 'A green machine with two floats drives out of a river with a robot lying in its tray.',
    clip: '/media/builds/amphibious-rescue.mp4',
  },
  {
    id: 'sixth-tank',
    title: 'The Sixth Tank',
    challenge: 'Five AIs design a fish. A sixth AI designs the shark.',
    detail:
      'Nobody steers the animals. Each AI chooses a body, and the animals teach themselves to swim, chase and escape. The most fish left alive wins.',
    status: 'In final review',
    poster: '/media/builds/sixth-tank.jpg',
    posterAlt: 'A shark swims up toward white rays and small fish above a rocky reef.',
    clip: '/media/builds/sixth-tank.mp4',
  },
  {
    id: 'boxcar-derby',
    title: 'Boxcar Derby',
    challenge: 'Build a car with no engine and send it down a mountain.',
    detail:
      'Five cars, each with a robot in the seat, face a hill, a mountain pass, a jump, a loop and a wall. Somewhere along the way, every car gets a rocket.',
    status: 'Being rendered',
    poster: '/media/builds/boxcar-derby.jpg',
    posterAlt: 'Five cars without engines, each with a robot driver and a rocket, lined up on a runway below mountains.',
  },
];

export interface WorkshopItem {
  title: string;
  challenge: string;
}

export const IN_THE_WORKSHOP: WorkshopItem[] = [
  {
    title: 'Keep the Lights On',
    challenge: 'Design a dam and a wind farm, then keep a town powered through a six-hour hurricane.',
  },
  {
    title: 'Evacuate Hundred Lots',
    challenge: 'One hurricane, one day, and 1,000 robots to get out of the city.',
  },
  {
    title: 'Last House Standing',
    challenge: 'Design a luxury beach house. Then the disasters come.',
  },
  {
    title: 'One Motor to the Summit',
    challenge: 'One motor and one battery charge to reach a beacon on a snowy peak.',
  },
  {
    title: 'Five Skyscrapers',
    challenge: 'Design a tower for a city plot and put it through a series of tests.',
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

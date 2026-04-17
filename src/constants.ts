import { Track, Direction, Point } from './types.ts';

export const GRID_SIZE = 20;
export const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
export const INITIAL_DIRECTION = Direction.UP;
export const GAME_SPEED = 150;

export const TRACKS: Track[] = [
  {
    id: '1',
    title: 'Cyber Synth Pulse',
    artist: 'AI Oracle',
    duration: 180,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/cyber/400/400',
  },
  {
    id: '2',
    title: 'Neon Dreams',
    artist: 'SynthWave AI',
    duration: 210,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/neon/400/400',
  },
  {
    id: '3',
    title: 'Digital Abyss',
    artist: 'Neural Beats',
    duration: 155,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/abyss/400/400',
  },
];

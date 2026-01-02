
import { Character, Video, GalleryImage, Story, Event, Game, Puzzle } from './types';
import MemoryMatch from './components/games/MemoryMatch';
import ShapeSorter from './components/games/ShapeSorter';
import ColorMixer from './components/games/ColorMixer';
import JigsawPuzzle from './components/puzzles/JigsawPuzzle';
import WordSearch from './components/puzzles/WordSearch';
import Sudoku from './components/puzzles/Sudoku';
import NumberBubbles from './components/games/NumberBubbles';
import AnimalSounds from './components/games/AnimalSounds';
import StoryScramble from './components/games/StoryScramble';
import ConnectTheDots from './components/games/ConnectTheDots';

export const CHARACTERS: Character[] = [
  {
    id: 1,
    name: 'Brainy Bear',
    avatar: 'https://picsum.photos/seed/brainybear/400/400',
    bio: 'A big, cute sky-blue bear who loves teaching kids about the world. He is curious, kind, and always ready for an adventure!',
    facts: ['Wears a red cap', 'Has a yellow backpack', 'Sports a shiny "B" badge'],
    bgColor: 'bg-sky-300',
    badgeColor: 'bg-red-500',
  },
  {
    id: 2,
    name: 'Lulu',
    avatar: 'https://picsum.photos/seed/lulu/400/400',
    bio: 'Lulu is super smart, confident, and caring. She loves learning new things and is always asking thoughtful questions.',
    facts: ['Loves reading books', 'Expert problem-solver', 'Always encourages her friends'],
    bgColor: 'bg-pink-300',
    badgeColor: 'bg-purple-500',
  },
  {
    id: 3,
    name: 'Sonny',
    avatar: 'https://picsum.photos/seed/sonny/400/400',
    bio: 'Energetic, playful, and adventurous, Sonny is always on the move! He loves discovering fun facts and dancing to music.',
    facts: ['Loves music and dancing', 'Tells the best jokes', 'Full of energy'],
    bgColor: 'bg-yellow-300',
    badgeColor: 'bg-orange-500',
  },
  {
    id: 4,
    name: 'Lila',
    avatar: 'https://picsum.photos/seed/lila/400/400',
    bio: 'Creative, gentle, and imaginative, Lila sees the beauty in everything. She loves stories, art, and learning about different cultures.',
    facts: ['An amazing artist', 'Loves telling stories', 'Very kind and gentle'],
    bgColor: 'bg-purple-300',
    badgeColor: 'bg-teal-500',
  },
];

export const VIDEOS: Video[] = [
    { id: 'sL2bImM22ag', title: 'Christmas In Nigeria', category: 'Holidays', description: 'Celebrate a magical Christmas in Lagos!' },
    { id: 'uHKfrz65KSU', title: 'The Magical Treehouse', category: 'Stories & Moral Lessons', description: 'A story about imagination and adventure.' },
    { id: 'v_I-z_8f-Yc', title: 'Kids Explore Nigeria', category: 'Adventure & Culture', description: 'Learn about Nigerian food, music, and culture!' },
    { id: 'l-434Q-3q30', title: 'The Alphabet Adventure', category: 'Learn with Fun', description: 'Learn your ABCs with Brainy Bear!' },
    { id: 'O-yeW4beQ_o', title: 'The Friendship Song', category: 'Sing Along & Dance', description: 'Sing about what it means to be a good friend.' },
    { id: 'L_LUpnjgPso', title: 'The Bear Who Lost His Roar', category: 'Stories & Moral Lessons', description: 'A tale about finding your voice and confidence.' },
    { id: 'q-4E3kG4x6I', title: 'Kids Explore Ancient Egypt', category: 'Adventure & Culture', description: 'Discover pyramids, pharaohs, and more!' },
    { id: '3JZ_D3ELwOQ', title: 'Counting to 10 Fun', category: 'Learn with Fun', description: 'Sing and count from one to ten!' },
    { id: 'yCjJyiqpAuU', title: 'The Shape Song', category: 'Sing Along & Dance', description: 'Learn about circles, squares, and triangles!' },
    { id: 'i-Q0g-sOaI4', title: 'Yoruba Days Of The Week', category: 'Adventure & Culture', description: 'Learn the days of the week in Yoruba!' },
    { id: 'wR_4j2gE8oY', title: 'The Kindness Rock', category: 'Stories & Moral Lessons', description: 'A story about how kindness spreads.' },
    { id: 'fBv_J8b-n2I', title: 'The Ant and The Grasshopper', category: 'Stories & Moral Lessons', description: 'A classic tale about preparing for the future.' },
];

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: 1, src: 'https://picsum.photos/seed/gallery1/500/500', caption: 'Brainy Bear and friends on a picnic adventure!', borderColor: 'border-yellow-400', category: 'Adventures' },
  { id: 2, src: 'https://picsum.photos/seed/gallery2/500/500', caption: 'Lulu loves reading under a big tree.', borderColor: 'border-pink-400', category: 'Learning Time' },
  { id: 3, src: 'https://picsum.photos/seed/gallery3/500/500', caption: 'Sonny dancing with musical notes! So much fun!', borderColor: 'border-sky-400', category: 'Fun Moments' },
  { id: 4, src: 'https://picsum.photos/seed/gallery4/500/500', caption: 'Lila painting a beautiful, colorful landscape.', borderColor: 'border-purple-400', category: 'Creative & Arts' },
  { id: 5, src: 'https://picsum.photos/seed/gallery5/500/500', caption: 'The gang exploring the pyramids in Egypt.', borderColor: 'border-red-400', category: 'Culture & Travel' },
  { id: 6, src: 'https://picsum.photos/seed/gallery6/500/500', caption: 'A Christmas celebration in Nigeria with new friends!', borderColor: 'border-green-400', category: 'Culture & Travel' },
  { id: 7, src: 'https://picsum.photos/seed/gallery7/500/500', caption: 'Building the tallest sandcastle ever!', borderColor: 'border-orange-400', category: 'Adventures' },
  { id: 8, src: 'https://picsum.photos/seed/gallery8/500/500', caption: 'Everyone gets a turn on the slide!', borderColor: 'border-teal-400', category: 'Fun Moments' },
  { id: 9, src: 'https://picsum.photos/seed/gallery9/500/500', caption: 'Learning our ABCs with colorful blocks.', borderColor: 'border-indigo-400', category: 'Learning Time' },
];

export const STORIES: Story[] = [
    { id: 1, title: "Christmas in Nigeria", description: "Join Brainy Bear and his friends as they celebrate a magical Christmas in Lagos, learning about Nigerian traditions, food, and music!", image: 'https://picsum.photos/seed/story1/600/400', bgColor: 'bg-red-400' },
    { id: 2, title: "The Kindness Rock", description: "A heartwarming story about how a simple act of kindness can create ripples of happiness throughout the entire town.", image: 'https://picsum.photos/seed/story2/600/400', bgColor: 'bg-teal-400' },
    { id: 3, title: "Lila's Lost Colors", description: "When Lila's magical paintbrush loses its colors, the gang must travel to a rainbow waterfall to get them back. An adventure about creativity and teamwork.", image: 'https://picsum.photos/seed/story3/600/400', bgColor: 'bg-purple-400' },
];

export const EVENTS: Event[] = [
    { id: 1, title: "Africa Tour Premiere: Kenya!", date: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(), image: 'https://picsum.photos/seed/event1/600/400', description: "Get ready for a safari! Join us for the premiere of our brand new episode where we explore the amazing wildlife of Kenya." },
    { id: 2, title: "Holiday Sing-Along Special", date: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000).toISOString(), image: 'https://picsum.photos/seed/event2/600/400', description: "Warm up your voices! It's time for our annual Holiday Sing-Along with all your favorite Brainy Bubbles songs." },
];

export const GAMES: Game[] = [
  {
    id: 'memory-match',
    title: 'Memory Match',
    description: 'Find all the matching pairs of your favorite characters!',
    icon: '🧠',
    bgColor: 'bg-blue-400',
    component: MemoryMatch,
  },
  {
    id: 'shape-sorter',
    title: 'Shape Sorter',
    description: 'Drag and drop the shapes into their correct homes.',
    icon: '⭐',
    bgColor: 'bg-yellow-400',
    component: ShapeSorter,
  },
  {
    id: 'color-mixer',
    title: 'Color Mixer',
    description: 'Mix primary colors to create new, beautiful colors.',
    icon: '🎨',
    bgColor: 'bg-pink-400',
    component: ColorMixer,
  },
  {
    id: 'number-bubbles',
    title: 'Number Bubbles',
    description: 'Pop the bubble with the correct answer to the math problem!',
    icon: '🫧',
    bgColor: 'bg-sky-400',
    component: NumberBubbles,
  },
  {
    id: 'animal-sounds',
    title: 'Animal Sounds',
    description: 'Listen to the sound and guess which animal made it!',
    icon: '🦁',
    bgColor: 'bg-orange-400',
    component: AnimalSounds,
  },
  {
    id: 'story-scramble',
    title: 'Story Scramble',
    description: 'Put the pictures in the right order to tell a story.',
    icon: '📖',
    bgColor: 'bg-teal-400',
    component: StoryScramble,
  },
  {
    id: 'connect-the-dots',
    title: 'Connect the Dots',
    description: 'Connect the numbers in order to reveal a surprise picture!',
    icon: '✏️',
    bgColor: 'bg-indigo-400',
    component: ConnectTheDots,
  }
];

export const PUZZLES: Puzzle[] = [
  {
    id: 'jigsaw-puzzle',
    title: 'Jigsaw Puzzle',
    description: 'Put the pieces together to reveal a fun picture!',
    icon: '🧩',
    bgColor: 'bg-green-400',
    component: JigsawPuzzle,
  },
  {
    id: 'word-search',
    title: 'Word Search',
    description: 'Can you find all the hidden words in the grid?',
    icon: '🔍',
    bgColor: 'bg-purple-400',
    component: WordSearch,
  },
  {
    id: 'sudoku',
    title: 'Number Puzzle',
    description: 'Fill the grid with numbers 1 to 4. No repeats!',
    icon: '🔢',
    bgColor: 'bg-red-400',
    component: Sudoku,
  }
];

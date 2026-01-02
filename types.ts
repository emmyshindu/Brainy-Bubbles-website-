
import React from 'react';

export type Page = 'Home' | 'Characters' | 'Videos' | 'Explore Africa' | 'Gallery' | 'Stories' | 'Events' | 'Parents' | 'Games';

export interface Character {
  id: number;
  name: string;
  avatar: string;
  bio: string;
  facts: string[];
  bgColor: string;
  badgeColor: string;
}

export type VideoCategory = 'Sing Along & Dance' | 'Learn with Fun' | 'Stories & Moral Lessons' | 'Adventure & Culture' | 'Holidays';

export interface Video {
  id: string;
  title: string;
  category: VideoCategory;
  description?: string;
}

export type GalleryCategory = 'Adventures' | 'Fun Moments' | 'Learning Time' | 'Culture & Travel' | 'Creative & Arts';

export interface GalleryImage {
  id: number;
  src: string;
  caption: string;
  borderColor: string;
  category: GalleryCategory;
}

export interface Story {
  id: number;
  title: string;
  description: string;
  image: string;
  bgColor: string;
}

export interface Event {
  id: number;
  title: string;
  date: string;
  image: string;
  description: string;
}

export interface Game {
  id: string;
  title: string;
  description: string;
  icon: string;
  bgColor: string;
  component: React.FC<{ onExit: () => void }>;
}

export interface Puzzle {
  id: string;
  title: string;
  description: string;
  icon: string;
  bgColor: string;
  component: React.FC<{ onExit: () => void }>;
}

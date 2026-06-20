// Warm Tubes — the curated library.
//
// This is the ONLY file you need to edit to change what the kids can watch.
// Each entry is one YouTube video. There is no search and no recommendations:
// whatever is in this array is the entire menu.
//
// Fields:
//   id        — the YouTube video ID (the part after `v=` in a watch URL).
//               e.g. https://www.youtube.com/watch?v=ABCdef12345  ->  id: 'ABCdef12345'
//   title     — short label shown under the thumbnail.
//   foodGroup — one of the FoodGroup values below. Cards are grouped by this.
//   profiles  — which children can see this video. Must match names in data/profiles.ts.
//
// Thumbnails are derived automatically from the id, no API key required.

export type FoodGroup = 'make' | 'learn' | 'move' | 'watch-together' | 'wind-down';

export type LibraryItem = {
  id: string;
  title: string;
  foodGroup: FoodGroup;
  profiles: string[];
};

// Human-friendly labels + display order for each food group.
export const foodGroups: { key: FoodGroup; label: string }[] = [
  { key: 'make', label: 'Make' },
  { key: 'learn', label: 'Learn' },
  { key: 'move', label: 'Move' },
  { key: 'watch-together', label: 'Watch Together' },
  { key: 'wind-down', label: 'Wind Down' },
];

// Placeholder seed content so the UI is visible. Replace with your own picks.
export const library: LibraryItem[] = [
  {
    id: 'dQw4w9WgXcQ',
    title: 'Make a Paper Boat',
    foodGroup: 'make',
    profiles: ['Gabriella', 'Sister1'],
  },
  {
    id: 'M7lc1UVf-VE',
    title: 'Finger Painting Fun',
    foodGroup: 'make',
    profiles: ['Gabriella', 'Sister1', 'Sister2'],
  },
  {
    id: 'aqz-KE-bpKQ',
    title: 'Counting to Ten',
    foodGroup: 'learn',
    profiles: ['Gabriella', 'Sister2'],
  },
  {
    id: 'YE7VzlLtp-4',
    title: 'Colours of the Rainbow',
    foodGroup: 'learn',
    profiles: ['Gabriella', 'Sister1', 'Sister2'],
  },
  {
    id: 'e-ORhEE9VVg',
    title: 'Stretch and Wiggle',
    foodGroup: 'move',
    profiles: ['Sister1', 'Sister2'],
  },
  {
    id: 'ScMzIvxBSi4',
    title: 'Dance Along',
    foodGroup: 'move',
    profiles: ['Gabriella', 'Sister1'],
  },
  {
    id: 'kJQP7kiw5Fk',
    title: 'Family Sing-Along',
    foodGroup: 'watch-together',
    profiles: ['Gabriella', 'Sister1', 'Sister2'],
  },
  {
    id: 'fHI8X4OXluQ',
    title: 'Sleepy Time Lullaby',
    foodGroup: 'wind-down',
    profiles: ['Gabriella', 'Sister1', 'Sister2'],
  },
];

// Thumbnail URL for a given video id (no API key needed).
export function thumbnailUrl(id: string): string {
  return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
}

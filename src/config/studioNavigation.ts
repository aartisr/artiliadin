import { STUDIO_TABS, StudioTab } from '../types/studio';

export interface StudioNavigationItem {
  id: StudioTab;
  label: string;
}

export const STUDIO_NAVIGATION: readonly StudioNavigationItem[] = [
  { id: 'lab', label: 'Polarity Lab' },
  { id: 'defense', label: 'Visual Proofs' },
  { id: 'applications', label: 'Applications' },
  { id: 'tutor', label: 'Tutoring' },
  { id: 'presentation', label: '30-Page Deck' },
];

export const isStudioTab = (value: string): value is StudioTab =>
  (STUDIO_TABS as readonly string[]).includes(value);


export const STUDIO_TABS = ['lab', 'defense', 'applications', 'tutor', 'presentation'] as const;

export type StudioTab = (typeof STUDIO_TABS)[number];


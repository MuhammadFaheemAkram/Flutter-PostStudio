import type { SupportedLanguage } from './types/post';

/** The two LinkedIn profiles the series is posted on. */
export type ProfileId = 'android' | 'ios';

export interface Profile {
  id: ProfileId;
  /** Shown in the studio's profile switch. */
  label: string;
  /** The footer's role line on this profile. */
  role: string;
  /** The footer's link on this profile. */
  website: string;
}

/**
 * The Flutter series goes on both profiles. The posts are the same; only the
 * byline (role and portfolio link) changes. So the content must read as the
 * series after Android and iOS, never one of them.
 */
export const PROFILES: Record<ProfileId, Profile> = {
  android: {
    id: 'android',
    label: 'Android',
    role: 'Senior Mobile Developer | Tech Lead',
    website: 'faheem-flutter.vercel.app',
  },
  ios: {
    id: 'ios',
    label: 'iOS',
    role: 'Senior iOS Developer | Tech Lead',
    website: 'faheem-ios.vercel.app',
  },
};

export const PROFILE_IDS: ProfileId[] = ['android', 'ios'];

export function parseProfile(value: string | null): ProfileId {
  return value === 'ios' ? 'ios' : 'android';
}

/**
 * Single source of truth for the studio's identity: everything constant across
 * every post (the author, the series, the header line). A project may
 * override `series` in its `project.ts`.
 */
export const BRAND = {
  author: 'Faheem Akram',

  /** The series name, top-left on every post. */
  series: 'Modern Flutter in Practice',

  /** The standing line under the series name. */
  credentials: ['Engineering Portfolio', '8 Years in Mobile Development'],

  /** Default language for new Code layouts. */
  defaultLanguage: 'dart' as SupportedLanguage,
} as const;

export type Brand = typeof BRAND;

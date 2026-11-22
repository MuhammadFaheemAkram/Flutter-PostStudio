import type { SupportedLanguage } from './types/post';

/**
 * Single source of truth for the studio's identity: everything constant across
 * every post (the byline, the series, the header line). A project may
 * override `series` in its `project.ts`.
 */
export const BRAND = {
  author: 'Faheem Akram',
  role: 'Senior Mobile Developer | Tech Lead',
  website: 'faheem-flutter.vercel.app',

  /** The series name, top-left on every post. */
  series: 'Modern Flutter in Practice',

  /** The standing line under the series name. */
  credentials: ['Engineering Portfolio', '8 Years in Mobile Development'],

  /** Default language for new Code layouts. */
  defaultLanguage: 'dart' as SupportedLanguage,
} as const;

export type Brand = typeof BRAND;

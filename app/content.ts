import type { Platform } from './logos';

/**
 * Everything on the landing page that you'd want to edit lives in this file.
 */

/**
 * Full profile addresses, starting with https://
 * A link set to `null` stays off the page until you add its address.
 * Each name needs a logo of the same name in logos.tsx.
 */
export const links: { name: Platform; url: string | null }[] = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/dustinniles' },
  { name: 'GitHub', url: 'https://github.com/dustinniles' },
  { name: 'Instagram', url: 'https://www.instagram.com/dustinniles/' },
  { name: 'Strava', url: 'https://www.strava.com/athletes/69062305' },
];

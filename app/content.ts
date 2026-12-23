/**
 * Everything on the site that you'd want to edit lives in this file.
 *
 * Anything set to `null` shows up on the page as a dashed "Add ..." slot,
 * so you can always see what's left to fill in.
 */

export interface Photo {
  /** File name inside public/images/photos, e.g. 'katz.jpg'. */
  file: string | null;
  /** Pixel size of the file. Sets the shape, so nothing gets cropped. */
  width: number;
  height: number;
  /** Describes the photo for people who can't see it. */
  alt: string;
  /** Wall label beside the photo. Leave either one as '' to hide it. */
  title: string;
  detail: string;
}

/** One or two sentences: who you are, what you make, where you are. */
export const intro: string | null = null;

/** Shown in this order. Add or remove entries freely; 6 to 10 is a good range. */
export const photos: Photo[] = [
  { file: null, width: 2400, height: 1600, alt: '', title: '', detail: '' },
  { file: null, width: 1600, height: 2400, alt: '', title: '', detail: '' },
  { file: null, width: 2400, height: 1600, alt: '', title: '', detail: '' },
  { file: null, width: 2400, height: 1600, alt: '', title: '', detail: '' },
  { file: null, width: 1600, height: 2400, alt: '', title: '', detail: '' },
  { file: null, width: 2400, height: 1600, alt: '', title: '', detail: '' },
];

/** A sentence or two on each. */
export const interests: { name: string; text: string | null }[] = [
  { name: 'Cycling', text: null },
  { name: 'Tech', text: null },
  { name: 'Volunteering', text: null },
];

/** Full profile addresses, starting with https:// */
export const links: { name: string; url: string | null }[] = [
  { name: 'Instagram', url: null },
  { name: 'Strava', url: null },
  { name: 'RideWithGPS', url: null },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/dustinniles' },
  { name: 'GitHub', url: 'https://github.com/dustinniles' },
];

/**
 * Formspree form address, e.g. 'https://formspree.io/f/abcdwxyz'.
 * Formspree forwards messages to your inbox, so your email address
 * never needs to appear on the site or in this repository.
 */
export const formEndpoint: string | null = null;

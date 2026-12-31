export const person = {
  name: 'Joonas Hiltunen',
  callSign: 'Jontzii',
  nicknames: ['Jontzi', 'Jontzii'],
  jobTitle: 'Software Engineer',
  employer: 'Finnair',
  employerUrl: 'https://www.finnair.com/',
  location: 'Helsinki, Finland',
  github: 'https://github.com/Jontzii',
  linkedin: 'https://www.linkedin.com/in/joohiltunen/',
  youtube: 'https://www.youtube.com/@jontzi',
  instagram: 'https://www.instagram.com/jontzii/',
} as const;

export const isStaging = import.meta.env.MODE === 'staging';

/** "2022-03" → "Mar 2022" */
export function formatMonth(month: string): string {
  return new Date(`${month}-01T00:00:00Z`).toLocaleDateString('en-GB', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

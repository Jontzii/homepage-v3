/** When the content of the home page last changed. Update by hand, not at every build. */
export const homeUpdated = '2026-12-25';

/** "2026-12-25" → "2026-12-25T00:00:00Z". Google warns about dates without a time and timezone. */
export const toDateTime = (day: string) => `${day}T00:00:00Z`;

export const SITE_URL = (
  process.env.APP_URL ||
  process.env.NEXT_PUBLIC_APP_URL ||
  'https://teslaindiacatalogue.in'
).replace(/\/$/, '');

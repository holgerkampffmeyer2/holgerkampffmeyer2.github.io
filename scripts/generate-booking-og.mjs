import { generateSiteOg } from './generate-site-og.mjs';

// Keep the dedicated EPK command: booking previews are always rebuilt so the
// DE/EN variants stay in sync with the booking content.
await generateSiteOg({ force: true, only: ['booking'] });

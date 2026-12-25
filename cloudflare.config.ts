import { defineConfig } from 'cf/config';

export default defineConfig(({ mode }) => {
  const isStaging = mode === 'staging';

  return {
    worker: {
      name: isStaging ? 'homepage-v3-staging' : 'homepage-v3',
      compatibilityDate: '2026-12-01',
      // Production has no domain until launch: v2 still serves joonashiltunen.fi, and
      // attaching the domain here would replace it. See phase 4 in meta/roadmap.md.
      domains: isStaging ? ['staging.jontzi.com'] : [],
      workersDev: false,
      previewUrls: false,
      assets: { notFoundHandling: '404-page', runWorkerFirst: ['/api/*'] },
    },
  };
});

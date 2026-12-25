import { defineConfig } from 'cf/config';

export default defineConfig(({ mode }) => {
  const isStaging = mode === 'staging';

  return {
    worker: {
      name: isStaging ? 'homepage-v3-staging' : 'homepage-v3',
      compatibilityDate: '2026-12-01',
      // The other production domains redirect here with Cloudflare redirect rules, not in the Worker.
      domains: [isStaging ? 'staging.jontzi.com' : 'joonashiltunen.fi'],
      workersDev: false,
      previewUrls: false,
      assets: { notFoundHandling: '404-page', runWorkerFirst: ['/api/*'] },
    },
  };
});

import { defineConfig } from 'astro/config';

const repository = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? '';
const owner = process.env.GITHUB_REPOSITORY_OWNER ?? process.env.GITHUB_REPOSITORY?.split('/')[0] ?? 'example';
const isUserOrOrgPagesRepo = repository.endsWith('.github.io');
const inferredBase = process.env.GITHUB_ACTIONS && repository
  ? (isUserOrOrgPagesRepo ? '/' : `/${repository}`)
  : '/';
const inferredSite = process.env.SITE_URL ?? `https://${owner}.github.io`;

export default defineConfig({
  site: inferredSite,
  base: process.env.SITE_BASE ?? inferredBase,
  output: 'static',
  markdown: {
    shikiConfig: {
      theme: 'github-dark'
    }
  }
});

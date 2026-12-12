import { defineConfig } from 'vite';

// GitHub Pages serves project sites from /<repository-name>/.
// For username.github.io repositories, the correct base is /.
const repository = process.env.GITHUB_REPOSITORY?.split('/')[1] || '';
const isUserSite = repository.endsWith('.github.io');
const base = process.env.GITHUB_ACTIONS && repository && !isUserSite
  ? `/${repository}/`
  : '/';

export default defineConfig({ base });

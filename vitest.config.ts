import { defineConfig, mergeConfig } from 'vitest/config';

import viteConfig from './vite.config';

const WEB_STORAGE_FLAG = '--no-experimental-webstorage';

export default mergeConfig(
  viteConfig({ command: 'serve', mode: 'test' }),
  defineConfig({
    test: {
      environment: 'jsdom',
      include: ['src/**/*.test.{ts,tsx}'],
      poolOptions: {
        forks: {
          execArgv:
            process.allowedNodeEnvironmentFlags.has(WEB_STORAGE_FLAG) ?
              [WEB_STORAGE_FLAG]
            : [],
        },
      },
    },
  }),
);

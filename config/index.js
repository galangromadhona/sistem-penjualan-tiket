import development from './development.js';
import testing from './testing.js';
import production from './production.js';

const semua = { development, testing, production };

export function getConfig(env = 'development') {
  const cfg = semua[env];
  if (!cfg) {
    throw new Error(`Environment tidak dikenal: ${env}`);
  }
  return cfg;
}
// TRUST_PROXY: un número de saltos debe reconocerse como número (/^\d+$/), no como lista de IPs.
// Independiente del recomendador.
import { describe, it, expect, afterEach, vi } from 'vitest';

const original = process.env.TRUST_PROXY;
async function appWith(value) {
  vi.resetModules();
  if (value == null) delete process.env.TRUST_PROXY;
  else process.env.TRUST_PROXY = value;
  return (await import('../../app.js')).default;
}

describe('TRUST_PROXY', () => {
  afterEach(() => {
    if (original == null) delete process.env.TRUST_PROXY;
    else process.env.TRUST_PROXY = original;
  });
  it('"1" → número de saltos 1 (antes /^d+$/ lo trataba como lista de IPs)', async () => {
    expect((await appWith('1')).get('trust proxy')).toBe(1);
  });
  it('"2" → 2 saltos', async () => {
    expect((await appWith('2')).get('trust proxy')).toBe(2);
  });
  it('"true" → true; una subred se conserva como texto; sin definir → no se confía', async () => {
    expect((await appWith('true')).get('trust proxy')).toBe(true);
    expect((await appWith('10.0.0.0/8')).get('trust proxy')).toBe('10.0.0.0/8');
    expect((await appWith(null)).get('trust proxy')).toBe(false);
  });
});

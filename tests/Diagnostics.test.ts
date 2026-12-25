import { expect, test, vi } from 'vitest';
import { createInstance } from '../src/Instance';
import { createRegistry } from '../src/Registry';
import { createRegistryHub } from '../src/RegistryHub';

const output = vi.hoisted(() => ({
  debug: vi.fn(), warning: vi.fn(), error: vi.fn()
}));
vi.mock('../src/logger.js', () => ({ default: { get: () => output } }));

test('scoped lookup preserves the selected instance and keeps both scopes out of diagnostics', () => {
  const hub = createRegistryHub();
  const registry = hub.createRegistry('type-sentinel', createRegistry);
  const scopes = ['home-sentinel'];
  const instance = createInstance<'team'>(registry, { kta: ['team'], scopes });
  registry.register(['team'], instance, { scopes });
  expect(registry.get(['team'], { scopes })).toBe(instance);
  expect(registry.get(['team'], { scopes: ['other-sentinel'] })).toBeNull();
  expect(output.warning).toHaveBeenCalledWith('No instance found matching scopes');
  expect(output.debug).toHaveBeenCalledWith('createInstance');
  for (const log of Object.values(output)) {
    for (const args of log.mock.calls) {
      expect(args).toHaveLength(1);
      expect(args[0]).toBeTypeOf('string');
      expect(args[0]).not.toContain('sentinel');
    }
  }
});

test('a duplicate registration reports the first match and preserves selection order', () => {
  vi.clearAllMocks();
  const registry = createRegistry('type-sentinel');
  const scopes = ['team-sentinel', 'year-sentinel'];
  const initial = createInstance<'team'>(registry, { kta: ['team'], scopes });
  const other = createInstance<'team'>(registry, { kta: ['team'], scopes });
  registry.register(['team'], initial, { scopes });
  registry.register(['team'], other, { scopes: [...scopes].reverse() });
  expect(registry.get(['team'], { scopes })).toBe(initial);
  expect(registry.get(['team'], { scopes: ['year-sentinel'] })).toBe(initial);
  expect(output.warning).toHaveBeenCalledExactlyOnceWith(
    'Duplicate scope registration detected — lookup returns the first match'
  );
  for (const log of Object.values(output)) {
    for (const args of log.mock.calls) {
      expect(args).toHaveLength(1);
      expect(args[0]).not.toContain('sentinel');
    }
  }
});

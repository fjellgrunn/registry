# @fjell/registry playbook

[@fjell/registry@5.0.2](https://www.npmjs.com/package/@fjell/registry/v/5.0.2) · [source v5.0.2](https://github.com/fjellgrunn/registry/tree/fac09df7c3d6397c2e3c8b497de1e243bb613523) · [field guide](https://getfjell.com/registry.html?language=typescript)

Use the verified tag for reproduction. Recheck the version in `package.json` before applying this to a newer checkout.

## 1. Decide before adding a dependency

Resolve the right reader for a kind and parent path while traversing separately stored data. Pass one fixed reader directly if callers never resolve a different implementation.

Read the [decision record](https://getfjell.com/agents/registry.json) or run `node src/cli.mjs explain registry typescript` in [Navigator v0.2.0](https://github.com/fjellgrunn/navigator/tree/v0.2.0). The decision includes a proposed test. An adviser cannot certify the environment where your application will run.

## 2. Reproduce one behavior

Follow [the consumer run](usage.md). Match the package version, source SHA-256 and observation from `node scripts/run.mjs --json registry` with the [pinned recipe](https://github.com/fjellgrunn/example-node/blob/a67a9797ed28874a4d0cb6c7c2512ea2673ae076/recipes.json). If the dependency tree differs, record it before changing any code.

This covers registry names. Test coordinate lookup and authorization separately when composing a service.

## 3. Check the source

Use Node.js 22.14+ or 24 in a fresh folder. The checked source revision is `fac09df7c3d6397c2e3c8b497de1e243bb613523`.

~~~sh
git clone --depth 1 --branch v5.0.2 https://github.com/fjellgrunn/registry.git inspect-registry
cd inspect-registry
test "$(git rev-parse HEAD)" = "fac09df7c3d6397c2e3c8b497de1e243bb613523" || exit 1
npm ci
node node_modules/vitest/vitest.mjs run tests/Diagnostics.test.ts tests/RegistryHub.test.ts tests/examples/coordinates-example.integration.test.ts
~~~

This focused run passed **36 tests** on each of Node.js 22.24 and 24.24. The consumer above runs against npm. The tests here exercise a source checkout.

- [tests/Diagnostics.test.ts](https://github.com/fjellgrunn/registry/blob/fac09df7c3d6397c2e3c8b497de1e243bb613523/tests/Diagnostics.test.ts)
- [tests/RegistryHub.test.ts](https://github.com/fjellgrunn/registry/blob/fac09df7c3d6397c2e3c8b497de1e243bb613523/tests/RegistryHub.test.ts)
- [tests/examples/coordinates-example.integration.test.ts](https://github.com/fjellgrunn/registry/blob/fac09df7c3d6397c2e3c8b497de1e243bb613523/tests/examples/coordinates-example.integration.test.ts)

## 4. Extend the exercise

Give two teams different authorized readers. Register the same kind inside each separate hub and prove that a lookup after sign-out never consults the first hub.

This is a proposed application check. Record the setup, inputs, observations and any remaining differences. State whether the backing service was real, emulated or absent.

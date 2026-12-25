# Can a second reader silently take over?

[@fjell/registry@5.0.2](https://www.npmjs.com/package/@fjell/registry/v/5.0.2) · [source v5.0.2](https://github.com/fjellgrunn/registry/tree/fac09df7c3d6397c2e3c8b497de1e243bb613523) · [field guide](https://getfjell.com/registry.html?language=typescript)

Two registries try to claim the same name. The hub rejects the duplicate and keeps the first object. A fresh hub starts empty.

## Run with a checked lockfile

Use Node.js 22.14+ or 24. In a fresh parent directory run the following. The lab's checkout contains all sixteen exercises. The standalone variant below installs just this example’s inputs.

~~~sh
git clone --depth 1 --branch v0.1.0 https://github.com/fjellgrunn/example-node.git fjell-node-lab
cd fjell-node-lab
node scripts/run.mjs --describe registry
npm ci
npm test
node scripts/run.mjs --json registry
~~~

Look for this observation in the JSON result.

> A second registration failed. The original registry still serves this hub.

This covers registry names. Test coordinate lookup and authorization separately when composing a service.

## Run only this program

Start in a new empty directory outside the lab. Save the following as `package.json`. Keep the resulting lockfile for a repeatable run. It pins transitive versions that can change on a new resolution.

~~~json
{
  "name": "club-registry",
  "private": true,
  "type": "module",
  "version": "0.0.0",
  "dependencies": {
    "@fjell/registry": "5.0.2"
  },
  "devDependencies": {
    "typescript": "5.9.3",
    "@types/node": "22.20.8"
  }
}
~~~

Save [registry.mts](https://github.com/fjellgrunn/example-node/blob/a67a9797ed28874a4d0cb6c7c2512ea2673ae076/examples/registry.mts) alongside the manifest. This listing matches its source at `a67a9797ed28`.

~~~ts
import assert from "node:assert/strict";
import {
  createRegistryHub,
  createRegistry,
  DuplicateRegistryTypeError,
} from "@fjell/registry";

const hub = createRegistryHub();
const roster = createRegistry("roster");
assert.equal(hub.getRegistry("roster"), null);
hub.registerRegistry(roster);
assert.equal(hub.getRegistry("roster"), roster);
assert.throws(
  () => hub.registerRegistry(createRegistry("roster")),
  DuplicateRegistryTypeError,
);
assert.equal(hub.getRegistry("roster"), roster);
assert.equal(createRegistryHub().getRegistry("roster"), null);
console.log(
  "A second registration failed. The original registry still serves this hub.",
);
~~~

The two compiler invocations check Bundler resolution and produce a NodeNext build. Check the audit output, including any advisories below the failure threshold.

~~~sh
npm install --package-lock-only
npm ci
npm ls --all
npm audit --audit-level=high
node node_modules/typescript/bin/tsc registry.mts --strict --noUncheckedIndexedAccess --verbatimModuleSyntax --noEmitOnError --target ES2022 --types node --outDir build --noEmit --module ESNext --moduleResolution Bundler
node node_modules/typescript/bin/tsc registry.mts --strict --noUncheckedIndexedAccess --verbatimModuleSyntax --noEmitOnError --target ES2022 --types node --outDir build --module NodeNext
node build/registry.mjs
~~~

Both variants used synthetic data. The stand-alone program prints the observation above. [Try a related failure case](playbooks.md) or [review the integration](integration.md).

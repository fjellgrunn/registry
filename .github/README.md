# @fjell/registry

Groups registries and resolves implementations by coordinate. A coordinate describes the Item type, ordered parent types and scope. Use a separate registry hub for each independent set of implementations.

[npm 5.0.3](https://www.npmjs.com/package/@fjell/registry/v/5.0.3) · [Release source](https://github.com/fjellgrunn/registry/tree/06e57fb8e8009e82ab29d927acd7faf8337d2751) · [Manifest](https://github.com/fjellgrunn/registry/blob/06e57fb8e8009e82ab29d927acd7faf8337d2751/package.json)

## Isolate two registries

Register the reader group once in its own hub. Creating a second hub gives it an independent lookup table. The caller is responsible for authorization.

Save [registry.mjs](https://github.com/fjellgrunn/registry/blob/working/docs/registry.mjs) in an empty directory. Run the following with Node.js 22.14+ or 24 and npm.

```sh
npm install --save-exact @fjell/registry@5.0.3
node registry.mjs
```

```js
import { createRegistry, createRegistryHub } from "@fjell/registry";

const a = createRegistryHub();
const b = createRegistryHub();
const entries = createRegistry("entries");
a.registerRegistry(entries);
console.log(a.getRegistry("entries") === entries, b.getRegistry("entries"));
```

Expected output

```text
true null
```

## Resolve a library by key type

Register the reader for each supported kind and parent sequence. For a reference to a merchant, resolve the merchant reader in the current application context and check access to the target.

| API | Use |
| --- | --- |
| `createRegistryHub` | Create a separate set of registries for one application scope. |
| `createRegistry` | Register implementations for the supported coordinates. |
| `DuplicateRegistryTypeError` | Handle an attempt to register an already claimed registry type. |

Coordinate resolution selects an implementation. Authorization is a separate application check. Verify what happens when a registration is missing or duplicated.

## Application checks

Register two contexts with the same coordinates. Verify that each resolves its own reader. A duplicate or missing registration must produce the documented result.

## Documentation

[API reference](https://getfjell.com/registry.html?language=typescript) · [Diagram](https://getfjell.com/diagrams.html?language=typescript#flow-registry) · [Dependencies](https://getfjell.com/architecture.html?language=typescript#part-registry) · [Tests](https://getfjell.com/registry.html?language=typescript#reference-check)

[Integration and tests](https://github.com/fjellgrunn/registry/blob/working/docs/README.md) · [More examples](https://getfjell.com/example-node.html#sample-registry) · [Agent guide](https://getfjell.com/agents.html#guide-registry)

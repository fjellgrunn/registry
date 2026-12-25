# @fjell/registry in a team roster

[@fjell/registry@5.0.2](https://www.npmjs.com/package/@fjell/registry/v/5.0.2) · [source v5.0.2](https://github.com/fjellgrunn/registry/tree/fac09df7c3d6397c2e3c8b497de1e243bb613523) · [field guide](https://getfjell.com/registry.html?language=typescript)

Use the verified tag for reproduction. Recheck the version in `package.json` before applying this to a newer checkout.

## Can a second reader silently take over?

Two registries try to claim the same name. The hub rejects the duplicate and keeps the first object. A fresh hub starts empty.

| Decision | Criterion |
| --- | --- |
| Choose this library | Resolve the right reader for a kind and parent path while traversing separately stored data. |
| Keep it simpler | Pass one fixed reader directly if callers never resolve a different implementation. |
| Responsibility of the caller | Register readers within one trusted scope. A matching kind cannot grant access to a different club. |

## Choose a starting point

- [Run one program](usage.md) from a clean consumer. Expected result — A second registration failed. The original registry still serves this hub.
- [Trace the interfaces](integration.md) to see what belongs in the surrounding application.
- [Check the source and plan a failure case](playbooks.md) against the verified release.
- [Read the field books](https://getfjell.com/books.html#route-identity) · Should this be an Item, a PItem or a CItem?

[Decision data](https://getfjell.com/agents/registry.json) · [All sixteen exercises](https://github.com/fjellgrunn/example-node/blob/a67a9797ed28874a4d0cb6c7c2512ea2673ae076/recipes.json)

# Working on @fjell/registry

[@fjell/registry@5.0.2](https://www.npmjs.com/package/@fjell/registry/v/5.0.2) · [source v5.0.2](https://github.com/fjellgrunn/registry/tree/fac09df7c3d6397c2e3c8b497de1e243bb613523) · [field guide](https://getfjell.com/registry.html?language=typescript)

Resolve the right reader for a kind and parent path while traversing separately stored data.

**When to skip it.** Pass one fixed reader directly if callers never resolve a different implementation.

## Before editing

Use the verified tag for reproduction. Recheck the version in `package.json` before applying this to a newer checkout.

1. Read the [local decision](guide/index.md) and [integration boundaries](guide/integration.md). Confirm the application's actual version and dependencies.
2. Start with the [consumer example](guide/usage.md). Can a second reader silently take over? Compare the program's last line with the expected observation.
3. Reproduce against the [focused source tests](guide/playbooks.md) and report the exact revision and Node version. Exercise any new behavior in the application as well as in the library.

Register readers within one trusted scope. A matching kind cannot grant access to a different club.

## Evidence for the change

Resolve identical coordinates in two isolated contexts. Confirm the caller sees only its approved reader.

Include the failing assertion, the smallest change, the passing check and what remains unverified. Keep synthetic fixtures separate from customer data. If you only read the [machine-readable decision](https://getfjell.com/agents/registry.json), label the result as a proposal.

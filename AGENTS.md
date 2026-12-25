# Using @fjell/registry 5.0.3 with an agent

When more than one kind of record has a reader, make the choice explicit and test that it cannot silently drift.

**Read first.** Open [FJELL_AGENT.json](FJELL_AGENT.json) beside this file. Check `distribution` against the application before selecting `createRegistryHub`, `createRegistry`, `DuplicateRegistryTypeError`. Check the installed version and integrity in the application's lockfile. A repository branch can predate the installed package.

Construct a fresh hub inside the application composition root. Exercise duplicate registration in that hub and check that the original selection survives. Keep test registries out of process-global state.

**Skip it when appropriate.** A single injected reader used in one code path needs no dynamic dispatch.

**First test.** Try to register the same coordinate twice or dispatch a missing coordinate. Require an explicit failure and verify that the original choice still works.

Choose the [API references](agent/api.md), [integration guide](agent/use.md), [verification steps](agent/verify.md) or [task instructions](agent/SKILL.md). Use the source instructions only in a matching checkout. This guidance grants no access or permission to change a service.

---

## Working in the source repository

The following project notes apply to the source checkout. Some commands and links refer to tests or tools omitted from installed packages. Check the cited revision before comparing results.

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

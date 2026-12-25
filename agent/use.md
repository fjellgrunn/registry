# Reader registry in TypeScript · @fjell/registry 5.0.3

When more than one kind of record has a reader, make the choice explicit and test that it cannot silently drift.

## Check the fit

A single injected reader used in one code path needs no dynamic dispatch.

A registry selects an implementation. It has no basis for granting account access or deciding the caller's identity.

## Locate the implementation

Look in the exact installed package directory selected by the consumer's lockfile. Multiple copies can coexist. The expected entry in the distributed project is `AGENTS.md`. If an older artifact has no guide, compare the version and revision with the [reference checkout](https://github.com/fjellgrunn/registry/tree/fac09df7c3d6397c2e3c8b497de1e243bb613523). Use the matching guide as an external reference.

Check the installed version and integrity in the application's lockfile. A repository branch can predate the installed package.

## Start with the public surface

`createRegistryHub`, `createRegistry`, `DuplicateRegistryTypeError`

Construct a fresh hub inside the application composition root. Exercise duplicate registration in that hub and check that the original selection survives. Keep test registries out of process-global state.

Find the relevant definitions in [the source map](api.md). Inspect [the source example or test](https://github.com/fjellgrunn/registry/blob/fac09df7c3d6397c2e3c8b497de1e243bb613523/tests/RegistryHub.test.ts) for concrete argument shapes. Confirm imports with the package's own exports. Avoid paths inside an implementation just because an example can reach them from its source checkout.

## Ask for a bounded change

Wire two readers to distinct coordinates in a fresh registry. Ask for an entry under the supported parent and trace which reader answers.

Keep application policy separate from what a library demonstrates. The selected reader handles the valid coordinate once. The unrelated reader receives no calls. Confirm the counterexample in [the verification guide](verify.md) before enabling the change.

## Give the agent a starting point

In a project-aware coding tool such as Claude Code, point to the exact installed directory. In ChatGPT, share the contract file, public declarations or cited test, and a small synthetic input. Omit customer data and credentials. Without a runner, ask for a test and label its result as predicted.

> Read the installed @fjell/registry manifest and FJELL_AGENT.json or the attached copies. State the revision and one reason to skip this dependency. Wire two readers to distinct coordinates in a fresh registry. Ask for an entry under the supported parent and trace which reader answers. First propose a failing check. Try to register the same coordinate twice or dispatch a missing coordinate. Require an explicit failure and verify that the original choice still works. Use only synthetic data. Ask before any external write or new service. Separate predictions from tests you actually ran. Include the registration keys, the duplicate or missing result and the two reader counts.

[Read the machine contract](../FJELL_AGENT.json) · [Open the workflow](SKILL.md)

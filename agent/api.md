# Source map · @fjell/registry 5.0.3

Resolve `@fjell/registry` in the consuming workspace. Check the exact export map, declarations and ESM entry point before generating an import.

## Start here

- [`createRegistryHub`](https://github.com/fjellgrunn/registry/blob/fac09df7c3d6397c2e3c8b497de1e243bb613523/src/RegistryHub.ts#L21) · declaration
- [`createRegistry`](https://github.com/fjellgrunn/registry/blob/fac09df7c3d6397c2e3c8b497de1e243bb613523/src/Registry.ts#L51) · declaration
- [`DuplicateRegistryTypeError`](https://github.com/fjellgrunn/registry/blob/fac09df7c3d6397c2e3c8b497de1e243bb613523/src/errors/RegistryHubError.ts#L19) · declaration

Construct a fresh hub inside the application composition root. Exercise duplicate registration in that hub and check that the original selection survives. Keep test registries out of process-global state.

Use these anchors to inspect the declarations and the relevant examples in a single revision. A file path is a reference for reading source. It does not grant a supported deep import. Confirm argument and return types before editing the caller.

## Read a check before implementing

- [`RegistryHub`](https://github.com/fjellgrunn/registry/blob/fac09df7c3d6397c2e3c8b497de1e243bb613523/tests/RegistryHub.test.ts#L7)
- [`registerRegistry`](https://github.com/fjellgrunn/registry/blob/fac09df7c3d6397c2e3c8b497de1e243bb613523/tests/RegistryHub.test.ts#L18)
- [`should register a registry using its type property`](https://github.com/fjellgrunn/registry/blob/fac09df7c3d6397c2e3c8b497de1e243bb613523/tests/RegistryHub.test.ts#L19)
- [`should throw error when registering duplicate type`](https://github.com/fjellgrunn/registry/blob/fac09df7c3d6397c2e3c8b497de1e243bb613523/tests/RegistryHub.test.ts#L26)
- [`should allow registering different types`](https://github.com/fjellgrunn/registry/blob/fac09df7c3d6397c2e3c8b497de1e243bb613523/tests/RegistryHub.test.ts#L35)
- [`should reject registering a registry already bound to another hub`](https://github.com/fjellgrunn/registry/blob/fac09df7c3d6397c2e3c8b497de1e243bb613523/tests/RegistryHub.test.ts#L43)

The [reference file](https://github.com/fjellgrunn/registry/blob/fac09df7c3d6397c2e3c8b497de1e243bb613523/tests/RegistryHub.test.ts) comes from `fac09df7c3d6397c2e3c8b497de1e243bb613523`. Its SHA-256 is `9b6b2738bd33e955ff665b2e1488438a47d8ea94d739b070764506b731aff2b9`. Compare the complete file at that commit with the recorded bytes if there is a version discrepancy.

## Catch the wrong result

Try to register the same coordinate twice or dispatch a missing coordinate. Require an explicit failure and verify that the original choice still works.

[Run the source checks](verify.md) · [Plan an integration](use.md)

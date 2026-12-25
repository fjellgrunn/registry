# Verify @fjell/registry 5.0.3

## Reproduce from source

[Baseline 5.0.2 at fac09df7c3d6](https://github.com/fjellgrunn/registry/tree/fac09df7c3d6397c2e3c8b497de1e243bb613523) · [Evidence file](https://github.com/fjellgrunn/registry/blob/fac09df7c3d6397c2e3c8b497de1e243bb613523/tests/RegistryHub.test.ts)

Run source checks only from a clean, trusted checkout. An installed package may omit the test suite. The linked baseline predates this documentation package. Repeat the check on the installed version before claiming it passed there. Read the test file, fixtures, hooks and service requirements before running any commands. Installation may download dependencies and execute project build steps.

Use Node.js 24 and the source lockfile. Run npm test separately for broader coverage. Some full test scripts also run formatting or generate output.

```sh
npm ci
npx --no-install vitest run tests/RegistryHub.test.ts
```

## Test the consumer separately

The following is a proposed application exercise. The linked source check covers one part of the problem. It cannot certify the consuming application.

1. Wire two readers to distinct coordinates in a fresh registry. Ask for an entry under the supported parent and trace which reader answers.
2. **Observe success.** The selected reader handles the valid coordinate once. The unrelated reader receives no calls.
3. **Break one assumption.** Try to register the same coordinate twice or dispatch a missing coordinate. Require an explicit failure and verify that the original choice still works.
4. **Check the boundary.** A registry selects an implementation. It has no basis for granting account access or deciding the caller's identity.

Start with an assertion that fails for the intended reason. A missing tool, permission failure or skipped case cannot serve as that failure. Restore the correct implementation, repeat both checks and keep the failing fixture in the suite.

## Handoff

Include the registration keys, the duplicate or missing result and the two reader counts.

Record the revision, runtime, command, exit status and skipped services. Separate the observed baseline, the observed application result and what remains unverified. Stop when the version or surface differs from the one reviewed. Request an updated source reference before proceeding.

[Integration](use.md) · [Machine contract](../FJELL_AGENT.json)

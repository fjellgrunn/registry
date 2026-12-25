# Connecting @fjell/registry

Use the verified tag for reproduction. Recheck the version in `package.json` before applying this to a newer checkout.

## Where it fits

Resolve the right reader for a kind and parent path while traversing separately stored data. Register readers within one trusted scope. A matching kind cannot grant access to a different club.

The [example](usage.md) makes one point observable. Two registries try to claim the same name. The hub rejects the duplicate and keeps the first object. A fresh hub starts empty. This covers registry names. Test coordinate lookup and authorization separately when composing a service.

## Two connections to consider

| Neighbor | How the application uses it |
| --- | --- |
| [@fjell/core](https://getfjell.com/core.html?language=typescript) | Choose the exact coordinate for each reader. A registration belongs to a season and a team. A player has its own root. |
| [@fjell/lib](https://getfjell.com/lib.html?language=typescript) | Resolve the correct reader first. Keep recursion tracking inside the operation that follows the reference. |

These are design choices. The actual direct Fjell relationships in the [release manifest](https://github.com/fjellgrunn/registry/blob/fac09df7c3d6397c2e3c8b497de1e243bb613523/package.json) are listed below.

[@fjell/core](https://getfjell.com/core.html?language=typescript), [@fjell/logging](https://getfjell.com/logging.html?language=typescript), [@fjell/types](https://getfjell.com/types.html?language=typescript).

## Try the boundary in your application

Resolve identical coordinates in two isolated contexts. Confirm the caller sees only its approved reader.

Check an outcome and its side effects separately. Keep the authorization decision with the application. [Read the related chapters](https://getfjell.com/books.html#route-identity) or [run the focused checks](playbooks.md).

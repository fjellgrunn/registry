import { createRegistry, createRegistryHub } from "@fjell/registry";

const a = createRegistryHub();
const b = createRegistryHub();
const entries = createRegistry("entries");
a.registerRegistry(entries);
console.log(a.getRegistry("entries") === entries, b.getRegistry("entries"));

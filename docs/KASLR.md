# KASLR

Unsolved. The AF_ROUTE stack leak was patched in r229834; 14.22 is above that
build, so there is no free base here.

The `0x8000000000` walk with `0x1000` steps is a heuristic. It will miss.

Consequences:

- attempts are capped at 6 per document and the surface halts rather than
  grinding
- a miss advances the base and reloads
- one trigger per document; re-open rather than pressing Run twice

A real leak is the single biggest unblock on this firmware. Until one exists,
every `PASS` here is conditional on a lucky base.

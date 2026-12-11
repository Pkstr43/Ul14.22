# The primitive

`getContext('bitmaprenderer')` reentrancy. The `alpha` getter runs before the
context is committed, and a nested `getContext('2d')` returns a wrapper that
survives the commit as a dangling pointer.

Confirmed triggerable on 14.10 (p692b). **Unconfirmed on 14.22.** The probe
runs first and gates everything else.

Ceiling: arb R/W. No RIP on its own — the return has to come from a plant.

## Order

1. `probe43720` — presence and ordering, nothing more.
2. `calib` — derive header offsets from sentinels.
3. `stage0` — arm, spray, confirm.
4. `stage1` — forge, arb R/W. Refuses to build without offsets.
5. `stage2` — base probe, ELF scan.
6. `stage3` — vtable plant. Needs `vtable` offsets, derived separately.

## Known shapes

| probe result | meaning | next |
| --- | --- | --- |
| `gone` | no bitmaprenderer | find what replaced it |
| `inert` | getter never fires | reentrancy closed, dead end |
| `shape-changed` | getter fires, nested call null | reclaim needs rework |
| `live` | dangling wrapper held | calibrate |

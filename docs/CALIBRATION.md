# Calibration

Offsets are per build and must be derived on the target, not copied.

## Method

Write `1234.5` to `lineWidth`, `77.25` to `miterLimit`, `0.3125` to
`globalAlpha`. These are exact IEEE-754 values; the bit patterns do not occur by
accident in a 768-byte buffer. Locate them.

`ctx_stack` is different: grow the save stack by 8, diff the header against a
snapshot, and take the offset that flipped from a small integer to a canonical
heap pointer.

## Pass condition

Exactly one hit per field. Two hits means the buffer aliases more than one
object — dump it and look rather than picking.

## After it passes

`st_dash` and `st_size` come from a `setLineDash` probe once `ctx_stack` is
solid. Then flip `calibrated: true` in `exploit/fw/14.22.js` and add a ledger
row with `cal=yes`.

Until then `stage1_arb` throws on purpose. That is the gate working, not a bug.

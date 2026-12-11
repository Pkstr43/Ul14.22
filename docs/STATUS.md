# Status

| stage | state |
| --- | --- |
| trigger 43720 on 14.22 | unconfirmed |
| header calibration | not derived |
| arb R/W | blocked on calibration |
| base probe | blocked on arb |
| ELF scan | blocked on arb |
| vtable offsets | not derived |
| controlled return | blocked |

Nothing here has been observed on 14.22 hardware. 14.10 data does not transfer:
the trigger is a different build and the 14.23 findings (`455` kills loader,
`473`/`547` return -1) are a different firmware again.

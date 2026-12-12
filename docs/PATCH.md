# Patch record: CVE-2026-43720

Fixed upstream in WebKit `040ef6e`, `316107@main`, bug 313175, backported as
`305413.763@safari-7624-branch`. Present in 14.22.

Mechanism: `m_context` is re-checked after dictionary conversion and the
existing context is returned instead of a second one being created. The
destruction that produced the dangling wrapper no longer happens.

## Signature (use this, not "does it crash")

| test | pre-patch | post-patch |
| --- | --- | --- |
| `getContext('bitmaprenderer', {get alpha(){ getContext('2d') }})` | returns a context, inner dangling | returns `null`, inner live |
| `getContext('2d', {get alpha(){ getContext('2d') }})` | two distinct objects | `outer === inner` |

Both rows matching = patched. `exploit/patchcheck.js` implements them.

## Consequence

14.22 needs a different bug. The FontFace UAF is separately reported dead from
14.20 up (generation counter on the internal state pointer, access silently
dropped). 14.20 has both paths open and is the build to be on.

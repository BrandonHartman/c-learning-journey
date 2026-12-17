# Hints for Lesson 17: Arena allocator (Phase 2 boss)

For Claude: give these one at a time, only when asked.
Try a nudging question before the first one.

## Hint: align_up
Work on the *offset* (`used`), not the pointer, as long as `base` itself is maximally aligned
(`malloc` guarantees that). `align` is a power of two, so the bit trick `(x + (a - 1)) & ~(a - 1)` works. Work out on paper why it rounds up.

## Hint: arena_alloc
```
start = align_up(used, align)
if start + size > cap: return NULL
used = start + size
return base + start
```
Careful: `start + size` can overflow `size_t` if size is huge. Check `size > cap - start`.


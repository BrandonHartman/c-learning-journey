# Hints for Lesson 13: Dynamic array

For Claude: give these one at a time, only when asked.
Try a nudging question before the first one.

## Hint: growing
```
if len == cap:
    new_cap = cap == 0 ? 4 : cap * 2
    tmp = realloc(data, new_cap * sizeof *data)
    if tmp is NULL: return false   // data is still valid! don't lose it
    data = tmp; cap = new_cap
```

## Hint: vec_insert
Make room first (same as push), then shift elements `[i, len)` one slot right. Look up
`memmove` — why not `memcpy`?


# 05 · Dynamic array (Phase 1 boss)

**Goal:** build a growable array on the heap — the data structure behind Go slices, C++
`std::vector`, Python lists. This is your first real *ownership* problem.

## Concepts
- `struct` to bundle data: a pointer + length + capacity
- `malloc` / `realloc` / `free`, and checking for `NULL`
- **Amortized growth:** double the capacity when full, so N pushes cost O(N) total
- `realloc` may *move* your data — never keep the old pointer
- **Invariant:** `len <= cap`, and `data` points at `cap` ints (or is NULL when cap == 0)

```
 IntVec (on the stack)          heap
 ┌───────────────┐             ┌────┬────┬────┬────┐
 │ data ─────────┼────────────►│ 7  │ 3  │ 9  │ ?? │
 │ len  = 3      │             └────┴────┴────┴────┘
 │ cap  = 4      │               used ──────►  spare
 └───────────────┘
```

## Your task
Implement `vec.c`. Then:
1. `make test`
2. `make valgrind` — must report **nothing**. Zero leaks is the bar from here on.

<details><summary>Hint: growing</summary>

```
if len == cap:
    new_cap = cap == 0 ? 4 : cap * 2
    tmp = realloc(data, new_cap * sizeof *data)
    if tmp is NULL: return false   // data is still valid! don't lose it
    data = tmp; cap = new_cap
```
</details>

<details><summary>Hint: vec_insert</summary>

Make room first (same as push), then shift elements `[i, len)` one slot right. Look up
`memmove` — why not `memcpy`?
</details>

## Stretch
- Make it generic: store `void *` + an `elem_size`, like `qsort` does.
- Add `vec_shrink_to_fit`. When is it worth calling?

## Go connection
A Go slice header is *literally* `{ptr, len, cap}` and `append` does what your `vec_push`
does. After this, `append(s[:2], x)` overwriting shared data will make total sense.

# 08 · Arena allocator (Phase 2 boss)

**Goal:** write your own memory allocator. An arena hands out memory by bumping a pointer
forward, and frees *everything at once*. Games, compilers and servers use arenas to make
whole categories of leaks impossible.

## Concepts
- Memory is just bytes; `malloc` is a library function, not magic
- **Alignment:** an `int64_t` must start at an address divisible by 8 (on most CPUs).
  Misaligned access is UB in C — UBSan will catch it.
- Rounding up to a power of two: `(x + (a - 1)) & ~(a - 1)`
- `uintptr_t` — an integer big enough to hold a pointer, for address math

```
 base                         used               cap
 │◄──── handed out ──────────►│◄──── free ──────►│
 ┌──────┬──┬──────────┬───────┬──────────────────┐
 │ obj1 │p │   obj2   │ obj3  │                  │   p = padding for alignment
 └──────┴──┴──────────┴───────┴──────────────────┘
```

## Your task
Implement `arena.c`, `make test`, `make valgrind`.
Then rewrite one test from 06 or 07 in your head: what would change if all nodes came from an
arena? (Answer in `notes/` — this is the "aha" of the phase.)

<details><summary>Hint: align_up</summary>

Work on the *offset* (`used`), not the pointer, as long as `base` itself is maximally aligned
(`malloc` guarantees that). `align` is a power of two, so the bit trick above works.
</details>

<details><summary>Hint: arena_alloc</summary>

```
start = align_up(used, align)
if start + size > cap: return NULL
used = start + size
return base + start
```
Careful: `start + size` can overflow `size_t` if size is huge. Check `size > cap - start`.
</details>

## Stretch
- Growing arena: when full, malloc a new block and chain it (never move old blocks — why?).
- `arena_save` / `arena_restore` to roll back to a checkpoint (scratch allocations).

## Go connection
Go has a garbage collector, so you'll rarely write this in Go — but Go's own allocator uses
size-classed spans that are cousins of this idea, and `sync.Pool` solves a related problem.

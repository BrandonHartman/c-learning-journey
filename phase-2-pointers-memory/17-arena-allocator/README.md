# Lesson 17: Arena allocator (Phase 2 boss)

**Goal:** write your own memory allocator. An arena hands out memory by bumping a pointer
forward, and frees *everything at once*. Games, compilers and servers use arenas to make
whole categories of leaks impossible.

## Concepts
- Memory is just bytes; `malloc` is a library function, not magic
- **Alignment:** an `int64_t` must start at an address divisible by 8 (on most CPUs).
  Misaligned access is UB in C — UBSan will catch it.
- Rounding a number up to a multiple of a power of two
  (you met the bit tricks for this in lesson 16)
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
Then think about the lists in 14 and the map in 15: what would change if all nodes came from an
arena? (Answer in `notes/` — this is the "aha" of the phase.)

Stuck? Say **"hint"**. Claude keeps the hints for
this lesson in `hints.md` and gives them one at a time.

## Stretch
- Growing arena: when full, malloc a new block and chain it (never move old blocks — why?).
- `arena_save` / `arena_restore` to roll back to a checkpoint (scratch allocations).

## Go connection
Go has a garbage collector, so you'll rarely write this in Go — but Go's own allocator uses
size-classed spans that are cousins of this idea, and `sync.Pool` solves a related problem.

# Lesson 14: Linked list

**Goal:** nodes scattered across the heap, connected by pointers. Master `malloc`/`free`
per node and the famous **pointer-to-pointer** trick.

## Concepts
- Self-referential structs: `struct Node { int value; struct Node *next; };`
- Each node is its own allocation → each must be freed exactly once
- Use-after-free: reading `node->next` *after* `free(node)` is a bug. ASan will tell you.
- `Node **` lets you modify "the link that points at this node" — whether that's `head` or
  some `prev->next` — with one code path and no special cases.

```
 list->head
     │
     ▼
 ┌───┬───┐   ┌───┬───┐   ┌───┬──────┐
 │ 1 │ ●─┼──►│ 2 │ ●─┼──►│ 3 │ NULL │
 └───┴───┘   └───┴───┘   └───┴──────┘
```

## Your task
Implement `list.c`, then `make test` and `make valgrind`.

Stuck? Say **"hint"**. Claude keeps the hints for
this lesson in `hints.md` and gives them one at a time.

## Stretch
- Keep a `tail` pointer so `push_back` is O(1). Which functions must now update it?
- Write `list_sort` (merge sort is the natural fit for linked lists).

## Go connection
Go's `container/list` exists but is rarely used — slices win on cache locality. Run a
benchmark later: sum 1M ints in your vec vs your list. The gap is the CPU cache.

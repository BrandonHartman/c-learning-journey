# 06 · Linked list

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

<details><summary>Hint: the Node ** trick for list_remove</summary>

```c
Node **link = &list->head;
while (*link && (*link)->value != value)
    link = &(*link)->next;
// now *link is the node to remove (or NULL). Unhook it: *link = victim->next;
```
Draw this on paper with boxes and arrows. It's worth it.
</details>

<details><summary>Hint: list_reverse</summary>

Three pointers: `prev`, `cur`, `next`. Walk once, flip each `next` to point backwards.
</details>

## Stretch
- Keep a `tail` pointer so `push_back` is O(1). Which functions must now update it?
- Write `list_sort` (merge sort is the natural fit for linked lists).

## Go connection
Go's `container/list` exists but is rarely used — slices win on cache locality. Run a
benchmark later: sum 1M ints in your vec vs your list. The gap is the CPU cache.

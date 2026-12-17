# 03 · Pointers

**Goal:** a pointer is just a number — a memory address. Get fluent with `&`, `*`, and
pointer arithmetic.

## Concepts
- `&x` = "address of x". `*p` = "the thing at address p".
- C passes everything **by value**. To let a function change your variable, pass its address.
- Arrays *decay* to a pointer to their first element when passed to a function — which is
  why you must always pass the length too.
- `p + 1` advances by `sizeof(*p)` bytes, not 1 byte. `arr[i]` is literally `*(arr + i)`.
- `const int *p` — you may not modify what p points to.

```
 stack frame of main          stack frame of swap
 ┌─────────┐                  ┌─────────────────┐
 │ a: 1    │ ◄────────────────┤ int *a = &a     │
 │ b: 2    │ ◄────────────────┤ int *b = &b     │
 └─────────┘                  └─────────────────┘
```

## Your task
Implement everything in `ptrs.c` (contracts in `ptrs.h`), then `make test`.
Then `make run` and work through the questions in `explore.c`.

<details><summary>Hint: reverse_array</summary>

Two pointers: one at the start, one at the last element. Swap, move them toward each other,
stop when they meet. You already wrote `swap`.
</details>

<details><summary>Hint: find_max returns a pointer</summary>

Returning a pointer *into the caller's array* lets the caller modify the max element in
place. Keep a pointer to the best-so-far element, not its value.
</details>

## Stretch
- Rewrite `sum_array` without using `[]` at all — only pointer arithmetic.
- In gdb: `make debug`, `break swap`, `run`, `print a`, `print *a`, `x/4dw a`.

## Go connection
Go has pointers (`&x`, `*p`) but **no pointer arithmetic** — slices carry their length, so
the "always pass the length" problem disappears. You're learning what slices replace.

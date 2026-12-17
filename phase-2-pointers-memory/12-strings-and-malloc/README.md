# Lesson 12: Strings and the heap

**Goal:** a C "string" is just a `char` array that ends with a `'\0'` byte. Rebuild the
standard string functions so you know exactly what they do — and how they go wrong.

## Concepts
- The **NUL terminator** `'\0'`. Forget it and functions read past your buffer.
- String literals (`"abc"`) are read-only. `char s[] = "abc";` makes a writable copy.
- `malloc` returns heap memory you **own** and must `free`. Off-by-one: `strlen(s) + 1`.
- Buffer overflows — the classic security bug. ASan will catch yours.

```
 char s[] = "hi";
 ┌─────┬─────┬──────┐
 │ 'h' │ 'i' │ '\0' │   sizeof s == 3, strlen(s) == 2
 └─────┴─────┴──────┘
```

## Your task
Implement `mystr.c` without using `<string.h>`. Then `make test` and `make valgrind`
(valgrind will tell you if a `my_strdup` result leaked — the tests free everything).

Stuck? Say **"hint"**. Claude keeps the hints for
this lesson in `hints.md` and gives them one at a time.

## Stretch
- Read `common/test.h`. What does `#cond` do? Why is everything wrapped in `do { } while (0)`?
- Implement `char *my_strcat_alloc(const char *a, const char *b)` returning a new heap string.

## Go connection
Go strings carry their length and are immutable, so `len(s)` is O(1) and there's no
terminator to forget. Your `my_strlen` is O(n) — every call walks the whole string.

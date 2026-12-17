# 04 · Strings (there are no strings)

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

<details><summary>Hint: my_strcmp</summary>

Walk both strings while the chars are equal and not `'\0'`. Return the difference of the
first mismatching chars — cast them to `unsigned char` first (why? think about `'\xff'`).
</details>

<details><summary>Hint: count_words</summary>

Track a boolean "am I inside a word?". A word *starts* when you see a non-space after a
space (or at the beginning).
</details>

## Stretch
- Read `common/test.h`. What does `#cond` do? Why is everything wrapped in `do { } while (0)`?
- Implement `char *my_strcat_alloc(const char *a, const char *b)` returning a new heap string.

## Go connection
Go strings carry their length and are immutable, so `len(s)` is O(1) and there's no
terminator to forget. Your `my_strlen` is O(n) — every call walks the whole string.

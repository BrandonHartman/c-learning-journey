# Lesson 07: Text

**Goal:** work with words and sentences.
**File you'll edit:** `text.c`
**Time:** 5 mini-steps.

---

## The big idea: text is an array of characters

C has no special "text" type. Text is just an
array of `char`, with a secret extra box at the
end holding `'\0'` (a zero byte), which means
"the text stops here".

```c
char word[] = "cat";
```
```
 ┌─────┬─────┬─────┬──────┐
 │ 'c' │ 'a' │ 't' │ '\0' │
 └─────┴─────┴─────┴──────┘
   [0]   [1]   [2]   [3]
```

So text functions don't need a `count`: they keep
going until they meet `'\0'`.

**Characters are secretly numbers.** Each one has a
code: `'A'` is 65, `'B'` is 66, ... `'a'` is 97.
This means you can compare and do math with them:

```c
char c = 'D';
if (c >= 'A' && c <= 'Z') { /* c is a capital */ }
```

The gap between `'a'` and `'A'` is always the same.

⚠️ On iPhone, quotes can turn "curly" (’ “).
C only understands straight ones (' "). Claude
will point it out if it happens.

---

## Steps
1. 👉 `text_length`
2. 👉 `count_letter`
3. 👉 `shout`: changes the text it's given
4. 👉 `count_vowels`
5. 👉 `is_palindrome`: same forwards and backwards.
   Hint: you already wrote something useful.

Don't use any `#include` other than what's already
there. You're building these tools yourself.

---

## When you're done
Say "check".

## Bonus (optional)
- `is_palindrome` that ignores spaces and capitals,
  so "Never odd or even" counts.

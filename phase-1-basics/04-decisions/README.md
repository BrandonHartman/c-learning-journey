# Lesson 04: Making decisions

**Goal:** functions that choose what to do.
**File you'll edit:** `decisions.c`
**Time:** 5 mini-steps (one function each).

---

## The big idea: if / else

A program can take a different path depending on
whether something is true, like a fork in the road.

```c
if (temperature > 30) {
    printf("Hot!\n");
} else if (temperature < 5) {
    printf("Cold!\n");
} else {
    printf("Nice.\n");
}
```

**Comparing things** (each is true or false):

- `==` equal (two `=`! one `=` means "put into")
- `!=` not equal
- `<  >  <=  >=`

**Combining checks:**
- `&&` means AND: both must be true
- `||` means OR: at least one must be true
- `!` means NOT: flips true and false

**Remainder:** `%` gives what's left after dividing.
`17 % 5` is `2`.

**`bool`:** a type that holds just `true` or `false`.

---

## Steps
Each function in `decisions.c` has a comment saying
what it must do. Do them in order:

1. 👉 `is_even`
2. 👉 `larger_of`
3. 👉 `sign_of`
4. 👉 `letter_grade`
5. 👉 `is_leap_year` (the rule is in the comment.
   It's trickier than it looks, so read it twice.)

🤔 A `char` result is one character in single
quotes, like `'X'`. Double quotes are for text.

---

## When you're done
Say "check".

## Bonus (optional)
- Write `is_leap_year` as a single `return` line.

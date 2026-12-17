# Lesson 06: Arrays

**Goal:** work with lists of numbers.
**File you'll edit:** `arrays.c`
**Time:** 5 mini-steps.

---

## The big idea: a row of boxes

An **array** is a row of boxes of the same type,
side by side, each with a number called its
**index**. Counting starts at **0**.

```c
int scores[4] = {70, 85, 90, 60};
//   index:       0   1   2   3

printf("%d\n", scores[0]);  // 70
scores[2] = 95;             // change a box
```

```
 scores
 ┌────┬────┬────┬────┐
 │ 70 │ 85 │ 95 │ 60 │
 └────┴────┴────┴────┘
   [0]  [1]  [2]  [3]
```

⚠️ The last index is one less than the length.
C does **not** stop you from using `scores[4]`. It
just reads whatever junk is in memory next door.
Our tests catch this and report a
"buffer-overflow". That error message means "you
went off the end of an array".

**Arrays and functions:** a function can't tell how
long an array is, so we always pass the length in
as a second input, `count`.

A loop plus an index is the natural way to visit
every box.

---

## Steps
1. 👉 `sum_all`
2. 👉 `largest`
3. 👉 `count_matches`
4. 👉 `average_all`
5. 👉 `reverse_in_place`: this one **changes** the
   array it's given instead of returning a result.
   Try it on paper with 4 boxes and with 5 first.

---

## When you're done
Say "check".

## Bonus (optional)
- `second_largest`. What if all the values are equal?

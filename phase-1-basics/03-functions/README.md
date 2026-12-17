# Lesson 03: Functions

**Goal:** write small functions that take inputs
and give back an answer.
**File you'll edit:** `functions.c`
**Time:** 4 mini-steps (one function each).

---

## The big idea: functions are recipes

A **function** takes some ingredients (inputs, called
**parameters**), follows its steps, and hands back
one result with `return`.

```c
int triple(int n) {
    return n * 3;
}
```

Read the first line like this:
- `int` (first word): the type of the result
- `triple`: the function's name
- `(int n)`: one input, an int, called `n` inside

Someone can now write `triple(5)` and get `15`.

## Header files: the menu

`functions.h` is the **menu**: it lists each
function's name, inputs and result, with a comment
saying what it must do. `functions.c` is the
**kitchen**, where you write how. Don't change the
menu: the tests order from it.

## Tests

From now on, each lesson has **tests**: a program
that calls your functions with known inputs and
checks the answers. Each one says PASS or FAIL.
All four start as FAIL. Your job is to turn
them green, one at a time.

---

## Steps
Do the functions in `functions.c` in order. Each one
has a comment saying what it should do.

1. 👉 `square`
2. 👉 `rectangle_perimeter`
3. 👉 `average_of_two`
4. 👉 `celsius_to_fahrenheit`
   (the formula: multiply by 9, divide by 5, add 32)

Send one function at a time if you like.

🤔 For step 4, try it with whole numbers and see if
the test agrees. If not, think back to `7 / 2`.

---

## When you're done
Say "check".

## Bonus (optional)
- Add `fahrenheit_to_celsius` to both files and
  ask Claude to add a test for it.

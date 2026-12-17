# Lesson 05: Loops

**Goal:** make the computer repeat work for you.
**File you'll edit:** `loops.c`
**Time:** 4 mini-steps.

---

## The big idea: repeating

A **loop** repeats some code while a condition is
true, like "keep stirring until it boils".

**while**: repeat as long as something is true.
```c
int countdown = 3;
while (countdown > 0) {
    printf("%d...\n", countdown);
    countdown = countdown - 1;
}
printf("Go!\n");
```

**for**: the same thing, with the start, the
condition and the step written on one line.
```c
for (int i = 1; i <= 5; i++) {
    printf("%d\n", i);   // prints 1 to 5
}
```
`i++` is short for "add 1 to i".

A very common pattern is a **running total**: a
variable that starts at some value and changes a
little on every trip round the loop.

⚠️ If the condition never becomes false, the loop
runs forever. If that happens, Claude will stop it.
It happens to everyone.

---

## Steps
1. 👉 `sum_up_to`
2. 👉 `factorial`
3. 👉 `count_digits`
4. 👉 `is_prime`

Each comment in `loops.h` gives examples. Read
them, especially the small and odd cases like 0
and 1.

🤔 For `count_digits`: what happens to a number
when you divide an `int` by 10?

---

## When you're done
Say "check".

## Bonus (optional)
- FizzBuzz: ask Claude for the rules, then write
  it as a `main` program.

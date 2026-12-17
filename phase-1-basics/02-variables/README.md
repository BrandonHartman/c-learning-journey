# Lesson 02: Variables and math

**Goal:** a program that works out a shopping bill.
**File you'll edit:** `receipt.c`
**Time:** 3 mini-steps.

---

## The big idea: variables are labeled boxes

A **variable** is a box with a name and a **type**.
The type says what can go in the box.

- `int`: whole numbers (`3`, `-12`, `0`)
- `double`: numbers with a decimal point (`2.5`)
- `char`: one character (`'A'`)

In C you must say the type when you make the box:

```c
int age = 41;
double height = 1.82;
```

Math works how you'd expect: `+  -  *  /`.

To print a variable, put a **placeholder** in the
text and the variable after it:

```c
printf("Age: %d\n", age);         // %d = an int
printf("Height: %.2f\n", height); // %.2f = a double,
                                  // 2 decimal places
```

---

## Step 1: The number of items and the price

👉 **Your task:** in `receipt.c`, store how many
items were bought (3) and the price of each (2.50).
Pick the right type for each, and clear names.
Print:

```
Items: 3
Price: 2.50
```

## Step 2: The total

👉 **Your task:** make the program **calculate**
the total from your two variables (don't type
7.50 in yourself!) and print it as a third line:

```
Total: 7.50
```

## Step 3: Splitting the bill

Two friends split the bill. Add a fourth line:

```
Each pays: 3.75
```

🤔 Before you send it, predict: in C, what is
`7 / 2`? Ask Claude to show you. The answer
surprises everyone once.

---

## When you're done
Say "check".

## Bonus (optional)
- Add a 6% sales tax line.
- What does `%f` print instead of `%.2f`?

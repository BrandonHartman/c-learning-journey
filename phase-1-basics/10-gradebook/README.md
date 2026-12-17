# Lesson 10: Gradebook (Phase 1 boss)

**Goal:** use everything from Phase 1 at once:
functions, decisions, loops, arrays, text and
structs. When it works, `make run` prints a class
report.
**File you'll edit:** `gradebook.c`
**Time:** 5 mini-steps.

---

## The big idea: an array of structs

Real programs keep **lists of records**: an array
where every box is a struct.

```c
Hero party[3] = {
    {"Ayla", 30, 1},
    {"Bram", 25, 2},
    {"Cass", 40, 1},
};
printf("%s\n", party[1].name);   // Bram
```

`gradebook.h` defines a `Student` with a `name` and
a `score`. `report.c` (already written) makes a
class and prints a report using **your** functions.

---

## Steps
1. 👉 `class_average`
2. 👉 `best_student`: gives back a **position**
   (index), not a score
3. 👉 `count_passing`
4. 👉 `grade_for`: you wrote this logic before.
   You may copy your own lesson 04 code. That's
   what programmers do.
5. 👉 `find_student`: compare two texts yourself,
   letter by letter (no `#include <string.h>`).
   Think about what happens when one name is
   shorter.

Then ask Claude to "run the report" and admire it.

---

## When you're done
Say "check". 🎉 That's Phase 1. Next comes
**pointers**, and with them how memory really works.

# Lesson 08: Structs

**Goal:** bundle related values into one thing.
**File you'll edit:** `shapes.c`
**Time:** 5 mini-steps.

---

## The big idea: your own types

A **struct** glues several variables together under
one name, like a form with labeled fields.

```c
typedef struct {
    char name[20];
    int hp;
    int level;
} Hero;

Hero h = {"Ayla", 30, 1};
h.hp = h.hp - 5;            // a dot reaches a field
printf("%s has %d HP\n", h.name, h.hp);
```

`typedef ... Hero;` means you can write `Hero` as a
type, just like `int`.

Structs can go **into** functions and come **back
out** of them, like any other value. A struct can
even hold another struct.

`shapes.h` defines two types for this lesson:
- `Point`: an `x` and a `y`
- `Rect`: a rectangle, made of its bottom-left
  `corner` (a Point), a `width` and a `height`

```
        ┌─────────────┐
        │             │ height
        │             │
 corner ●─────────────┘
           width
```

---

## Steps
1. 👉 `rect_area`
2. 👉 `move_point`: gives back a **new** Point
3. 👉 `midpoint`
4. 👉 `distance`: you'll need Pythagoras and a
   square root. C has `sqrt()`; it's already
   included for you via `<math.h>`.
5. 👉 `rect_contains`: draw it on paper first!

---

## When you're done
Say "check".

## Bonus (optional)
- `rects_overlap(Rect a, Rect b)`.

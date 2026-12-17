# Hints for Lesson 11: Pointers

For Claude: give these one at a time, only when asked.
Try a nudging question before the first one.

## Hint: reverse_array
Two pointers: one at the start, one at the last element. Swap, move them toward each other,
stop when they meet. You already wrote `swap`.

## Hint: find_max returns a pointer
Returning a pointer *into the caller's array* lets the caller modify the max element in
place. Keep a pointer to the best-so-far element, not its value.


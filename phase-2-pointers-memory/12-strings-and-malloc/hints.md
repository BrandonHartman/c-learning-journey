# Hints for Lesson 12: Strings and the heap

For Claude: give these one at a time, only when asked.
Try a nudging question before the first one.

## Hint: my_strcmp
Walk both strings while the chars are equal and not `'\0'`. Return the difference of the
first mismatching chars — cast them to `unsigned char` first (why? think about `'\xff'`).

## Hint: count_words
Track a boolean "am I inside a word?". A word *starts* when you see a non-space after a
space (or at the beginning).


# Hints for Lesson 16: Bits and bytes

For Claude: give these one at a time, only when asked.
Try a nudging question before the first one.

## Hint: bit tricks
- Bit `n` alone is `1u << n`.
- Set with `|`, clear with `& ~mask`, toggle with `^`.
- `x & (x - 1)` clears the lowest set bit. What does that tell you about powers of two?

## Hint: checked_add
You must detect overflow *without* causing it. Compare against `INT32_MAX - b` (when b > 0)
or `INT32_MIN - b` (when b < 0) *before* adding.


# Lesson 16: Bits and bytes

**Goal:** see memory as the machine does — bytes and bits — and meet *undefined behavior*.

## Concepts
- `sizeof`, fixed-width types from `<stdint.h>` (`uint8_t`, `int32_t`, `uint64_t`…)
- Two's complement, signed vs unsigned
- Bitwise operators: `&  |  ^  ~  <<  >>`
- **Undefined behavior (UB):** signed integer overflow is UB in C. The compiler may assume it
  never happens. UBSan (on in `make test`) will catch it.

## Your task
Implement every function in `bits.c` (the menu is `bits.h`). Then `make test`.

Also run `make run` — `explore.c` prints type sizes and a few surprises. **Predict** each
line before you run it, then explain the ones you got wrong.

Stuck? Say **"hint"**. Claude keeps the hints for
this lesson in `hints.md` and gives them one at a time.

## Stretch
- `count_set_bits` in a loop that runs once per *set* bit, not once per bit.
- Look up `__builtin_popcount` and compare the assembly (`gcc -O2 -S`).

## Go connection
Go has the same fixed-width types (`uint32`, `int64`) but signed overflow is *defined* (it
wraps). Go has no implicit conversions between them — you'll appreciate why after this.

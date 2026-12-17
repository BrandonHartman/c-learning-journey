#ifndef BITS_H
#define BITS_H

#include <stdbool.h>
#include <stdint.h>

/* Return x with bit n (0 = least significant) set to 1. 0 <= n < 32. */
uint32_t set_bit(uint32_t x, unsigned n);

/* Return x with bit n cleared to 0. */
uint32_t clear_bit(uint32_t x, unsigned n);

/* Return x with bit n flipped. */
uint32_t toggle_bit(uint32_t x, unsigned n);

/* True if bit n of x is 1. */
bool test_bit(uint32_t x, unsigned n);

/* Number of 1 bits in x ("population count"). */
int count_set_bits(uint32_t x);

/* True if x is a power of two (1, 2, 4, 8...). 0 is NOT a power of two. */
bool is_power_of_two(uint32_t x);

/*
 * Add a + b. If the true result fits in int32_t, store it in *out and return true.
 * Otherwise return false and leave *out untouched. Must never overflow itself.
 */
bool checked_add(int32_t a, int32_t b, int32_t *out);

#endif

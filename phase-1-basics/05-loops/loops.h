#ifndef LOOPS_H
#define LOOPS_H

#include <stdbool.h>

/* 1 + 2 + ... + n. sum_up_to(4) is 10. Anything below 1 gives 0. */
int sum_up_to(int n);

/* 1 * 2 * ... * n. factorial(5) is 120. factorial(0) is 1 (by definition).
   n will be between 0 and 20. */
long long factorial(int n);

/* How many digits n has. 7 -> 1, 42 -> 2, 0 -> 1, -305 -> 3. */
int count_digits(int n);

/* true if n is prime: bigger than 1, and only divisible by 1 and itself.
   2, 3, 5, 7, 11 are prime. 0, 1, 4, 9 are not. */
bool is_prime(int n);

#endif

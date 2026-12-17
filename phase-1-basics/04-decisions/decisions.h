#ifndef DECISIONS_H
#define DECISIONS_H

#include <stdbool.h>

/* true if n divides by 2 with nothing left over. 0 and -4 are even. */
bool is_even(int n);

/* The bigger of a and b (either one if they're equal). */
int larger_of(int a, int b);

/* -1 if n is negative, 0 if n is zero, 1 if n is positive. */
int sign_of(int n);

/* Score 90-100 gives 'A', 80-89 'B', 70-79 'C', 60-69 'D', 0-59 'F'.
   Anything below 0 or above 100 is a mistake: give back '?'. */
char letter_grade(int score);

/* Leap years: divisible by 4, EXCEPT years divisible by 100,
   EXCEPT years divisible by 400 (those ARE leap years).
   2024 yes, 1900 no, 2000 yes, 2023 no. */
bool is_leap_year(int year);

#endif

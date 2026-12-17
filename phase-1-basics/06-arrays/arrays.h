#ifndef ARRAYS_H
#define ARRAYS_H

/* Every function gets the array and how many boxes it has (count). */

/* Total of all the numbers. An empty array (count 0) gives 0. */
int sum_all(int nums[], int count);

/* The biggest number. count will always be at least 1. */
int largest(int nums[], int count);

/* How many boxes hold exactly `target`. */
int count_matches(int nums[], int count, int target);

/* The average, as a decimal. An empty array gives 0.
   {1, 2} gives 1.5. */
double average_all(int nums[], int count);

/* Flip the order of the boxes. {1, 2, 3} becomes {3, 2, 1}.
   Change the array you were given. Don't return anything. */
void reverse_in_place(int nums[], int count);

#endif

#ifndef PTRS_H
#define PTRS_H

#include <stdbool.h>
#include <stddef.h>

/* Exchange the values of *a and *b. */
void swap(int *a, int *b);

/* Sum of arr[0..n-1]. Returns 0 when n == 0. */
long sum_array(const int *arr, size_t n);

/* Reverse arr[0..n-1] in place. */
void reverse_array(int *arr, size_t n);

/* Pointer to the largest element (first one if tied), or NULL when n == 0. */
int *find_max(int *arr, size_t n);

/*
 * Write the smallest and largest elements to *min and *max.
 * Return false (and write nothing) when n == 0.
 */
bool min_max(const int *arr, size_t n, int *min, int *max);

#endif

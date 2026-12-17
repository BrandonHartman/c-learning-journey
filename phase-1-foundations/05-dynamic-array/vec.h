#ifndef VEC_H
#define VEC_H

#include <stdbool.h>
#include <stddef.h>

typedef struct {
    int *data;
    size_t len;
    size_t cap;
} IntVec;

/* Start empty: data = NULL, len = 0, cap = 0. Allocates nothing. */
void vec_init(IntVec *v);

/* Free the buffer and reset to the empty state. Safe to call twice. */
void vec_free(IntVec *v);

/* Append x, growing (doubling) if needed. Returns false only if allocation fails. */
bool vec_push(IntVec *v, int x);

/* Remove the last element into *out. Returns false if empty. */
bool vec_pop(IntVec *v, int *out);

/* Copy element i into *out. Returns false if i is out of range. */
bool vec_get(const IntVec *v, size_t i, int *out);

/* Overwrite element i. Returns false if i is out of range. */
bool vec_set(IntVec *v, size_t i, int x);

/* Insert x at index i (0 <= i <= len), shifting later elements right. */
bool vec_insert(IntVec *v, size_t i, int x);

/* Remove element i, shifting later elements left. Returns false if out of range. */
bool vec_remove(IntVec *v, size_t i);

#endif

#ifndef ARENA_H
#define ARENA_H

#include <stdbool.h>
#include <stddef.h>

typedef struct {
    unsigned char *base; /* start of the block (from malloc) */
    size_t cap;          /* total bytes in the block */
    size_t used;         /* bytes handed out so far (including padding) */
} Arena;

/* Round x up to a multiple of align. align must be a power of two. */
size_t align_up(size_t x, size_t align);

/* malloc a block of cap bytes. false on failure. */
bool arena_init(Arena *a, size_t cap);

/*
 * Return size bytes aligned to `align` (power of two), or NULL if they don't fit.
 * Memory is NOT zeroed.
 */
void *arena_alloc(Arena *a, size_t size, size_t align);

/* Like arena_alloc but zeroed. */
void *arena_calloc(Arena *a, size_t size, size_t align);

/* Forget every allocation (O(1)). The block is kept for reuse. */
void arena_reset(Arena *a);

/* Free the block. Arena becomes {NULL, 0, 0}. */
void arena_destroy(Arena *a);

/* Convenience: allocate one T or n Ts with correct alignment. */
#define ARENA_NEW(a, T) ((T *)arena_calloc((a), sizeof(T), _Alignof(T)))
#define ARENA_ARRAY(a, T, n) ((T *)arena_calloc((a), sizeof(T) * (n), _Alignof(T)))

#endif

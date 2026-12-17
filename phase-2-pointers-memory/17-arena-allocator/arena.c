#include "arena.h"

#include <stdint.h>
#include <stdlib.h>
#include <string.h>

size_t align_up(size_t x, size_t align) {
    // TODO
    (void)align;
    return x;
}

bool arena_init(Arena *a, size_t cap) {
    // TODO
    (void)a;
    (void)cap;
    return false;
}

void *arena_alloc(Arena *a, size_t size, size_t align) {
    // TODO
    (void)a;
    (void)size;
    (void)align;
    return NULL;
}

void *arena_calloc(Arena *a, size_t size, size_t align) {
    // TODO: reuse arena_alloc
    (void)a;
    (void)size;
    (void)align;
    return NULL;
}

void arena_reset(Arena *a) {
    // TODO
    (void)a;
}

void arena_destroy(Arena *a) {
    // TODO
    (void)a;
}

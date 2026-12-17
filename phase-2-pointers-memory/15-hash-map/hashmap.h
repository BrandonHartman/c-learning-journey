#ifndef HASHMAP_H
#define HASHMAP_H

#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>

typedef struct Entry {
    char *key;          /* owned by the map */
    int value;
    struct Entry *next; /* next entry in the same bucket */
} Entry;

typedef struct {
    Entry **buckets;    /* array of n_buckets chain heads */
    size_t n_buckets;
    size_t count;       /* number of keys stored */
} HashMap;

/* FNV-1a hash (implemented for you in hashmap.c). */
uint64_t hm_hash(const char *key);

/* Create an empty map with 8 buckets. NULL on allocation failure. */
HashMap *hm_new(void);

/* Free all entries, keys, buckets, and the map itself. hm_free(NULL) is a no-op. */
void hm_free(HashMap *m);

/* Insert or overwrite. Copies key. Grows when count/n_buckets > 0.75. */
bool hm_put(HashMap *m, const char *key, int value);

/* If key exists, write its value to *out (if out != NULL) and return true. */
bool hm_get(const HashMap *m, const char *key, int *out);

/* Remove key. Returns false if it wasn't there. */
bool hm_remove(HashMap *m, const char *key);

#endif

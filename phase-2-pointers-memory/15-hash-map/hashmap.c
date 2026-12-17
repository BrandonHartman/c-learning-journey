#include "hashmap.h"

#include <stdlib.h>
#include <string.h>

/* FNV-1a: for each byte, XOR it in then multiply by a magic prime. Simple and decent. */
uint64_t hm_hash(const char *key) {
    uint64_t h = 1469598103934665603ULL;
    for (const unsigned char *p = (const unsigned char *)key; *p; p++) {
        h ^= *p;
        h *= 1099511628211ULL;
    }
    return h;
}

HashMap *hm_new(void) {
    // TODO: allocate the HashMap AND a zeroed bucket array (calloc)
    return NULL;
}

void hm_free(HashMap *m) {
    // TODO
    (void)m;
}

bool hm_put(HashMap *m, const char *key, int value) {
    // TODO
    (void)m;
    (void)key;
    (void)value;
    return false;
}

bool hm_get(const HashMap *m, const char *key, int *out) {
    // TODO
    (void)m;
    (void)key;
    (void)out;
    return false;
}

bool hm_remove(HashMap *m, const char *key) {
    // TODO
    (void)m;
    (void)key;
    return false;
}

#include <stdlib.h>

#include "hashmap.h"
#include "test.h"

TEST(new_and_free) {
    HashMap *m = hm_new();
    CHECK(m != NULL);
    if (!m) return;
    CHECK_INT_EQ(m->count, 0);
    CHECK_INT_EQ(m->n_buckets, 8);
    hm_free(m);
    hm_free(NULL);
}

TEST(put_get) {
    HashMap *m = hm_new();
    if (!m) { CHECK(m != NULL); return; }
    int v = 0;
    CHECK(!hm_get(m, "missing", &v));
    CHECK(hm_put(m, "apple", 1));
    CHECK(hm_put(m, "banana", 2));
    CHECK(hm_get(m, "apple", &v));
    CHECK_INT_EQ(v, 1);
    CHECK(hm_get(m, "banana", &v));
    CHECK_INT_EQ(v, 2);
    CHECK(hm_get(m, "apple", NULL)); /* NULL out = just a membership test */
    CHECK_INT_EQ(m->count, 2);
    hm_free(m);
}

TEST(overwrite) {
    HashMap *m = hm_new();
    if (!m) { CHECK(m != NULL); return; }
    hm_put(m, "k", 1);
    hm_put(m, "k", 2);
    int v = 0;
    CHECK(hm_get(m, "k", &v));
    CHECK_INT_EQ(v, 2);
    CHECK_INT_EQ(m->count, 1);
    hm_free(m);
}

TEST(map_owns_its_keys) {
    HashMap *m = hm_new();
    if (!m) { CHECK(m != NULL); return; }
    char *key = malloc(8);
    strcpy(key, "temp");
    hm_put(m, key, 5);
    strcpy(key, "XXXX"); /* caller reuses its buffer... */
    free(key);           /* ...then frees it */
    int v = 0;
    CHECK(hm_get(m, "temp", &v));
    CHECK_INT_EQ(v, 5);
    hm_free(m);
}

TEST(remove_works) {
    HashMap *m = hm_new();
    if (!m) { CHECK(m != NULL); return; }
    hm_put(m, "a", 1);
    hm_put(m, "b", 2);
    hm_put(m, "c", 3);
    CHECK(hm_remove(m, "b"));
    CHECK(!hm_remove(m, "b"));
    CHECK(!hm_get(m, "b", NULL));
    CHECK(hm_get(m, "a", NULL));
    CHECK(hm_get(m, "c", NULL));
    CHECK_INT_EQ(m->count, 2);
    hm_free(m);
}

TEST(grows_and_keeps_everything) {
    HashMap *m = hm_new();
    if (!m) { CHECK(m != NULL); return; }
    char key[32];
    for (int i = 0; i < 10000; i++) {
        snprintf(key, sizeof key, "key-%d", i);
        if (!hm_put(m, key, i)) { CHECK(!"hm_put failed"); break; }
    }
    CHECK_INT_EQ(m->count, 10000);
    CHECK(m->n_buckets >= 10000 / 0.75 - 1); /* it grew */
    int bad = 0;
    for (int i = 0; i < 10000; i++) {
        int v = -1;
        snprintf(key, sizeof key, "key-%d", i);
        if (!hm_get(m, key, &v) || v != i) bad++;
    }
    CHECK_INT_EQ(bad, 0);
    for (int i = 0; i < 10000; i += 2) {
        snprintf(key, sizeof key, "key-%d", i);
        hm_remove(m, key);
    }
    CHECK_INT_EQ(m->count, 5000);
    CHECK(hm_get(m, "key-9999", NULL));
    CHECK(!hm_get(m, "key-9998", NULL));
    hm_free(m);
}

int main(void) {
    RUN(new_and_free);
    RUN(put_get);
    RUN(overwrite);
    RUN(map_owns_its_keys);
    RUN(remove_works);
    RUN(grows_and_keeps_everything);
    return TEST_SUMMARY();
}

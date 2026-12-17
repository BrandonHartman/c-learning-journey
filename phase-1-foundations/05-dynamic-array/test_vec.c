#include "test.h"
#include "vec.h"

/* Contents of v as a string like "[1 2 3]" for easy comparison. */
static const char *show(const IntVec *v) {
    static char buf[512];
    size_t pos = 0;
    buf[pos++] = '[';
    for (size_t i = 0; i < v->len && pos < sizeof buf - 16; i++) {
        int x = 0;
        vec_get(v, i, &x);
        pos += (size_t)snprintf(buf + pos, sizeof buf - pos, i ? " %d" : "%d", x);
    }
    snprintf(buf + pos, sizeof buf - pos, "]");
    return buf;
}

TEST(init_is_empty) {
    IntVec v = {(int *)1, 99, 99}; /* garbage on purpose */
    vec_init(&v);
    CHECK(v.data == NULL);
    CHECK_INT_EQ(v.len, 0);
    CHECK_INT_EQ(v.cap, 0);
    vec_free(&v);
}

TEST(push_and_get) {
    IntVec v = {0};
    vec_init(&v);
    for (int i = 0; i < 100; i++) CHECK(vec_push(&v, i * i));
    CHECK_INT_EQ(v.len, 100);
    CHECK(v.cap >= 100);
    int x = -1;
    CHECK(vec_get(&v, 0, &x));
    CHECK_INT_EQ(x, 0);
    CHECK(vec_get(&v, 99, &x));
    CHECK_INT_EQ(x, 99 * 99);
    CHECK(!vec_get(&v, 100, &x)); /* out of range */
    vec_free(&v);
}

TEST(capacity_doubles) {
    IntVec v = {0};
    vec_init(&v);
    size_t reallocs = 0, last_cap = 0;
    for (int i = 0; i < 1000; i++) {
        vec_push(&v, i);
        if (v.cap != last_cap) {
            reallocs++;
            last_cap = v.cap;
        }
    }
    CHECK(reallocs > 0 && reallocs <= 12); /* growing by +1 would be 1000 reallocs */
    vec_free(&v);
}

TEST(pop) {
    IntVec v = {0};
    vec_init(&v);
    int x = 0;
    CHECK(!vec_pop(&v, &x));
    vec_push(&v, 1);
    vec_push(&v, 2);
    CHECK(vec_pop(&v, &x));
    CHECK_INT_EQ(x, 2);
    CHECK(vec_pop(&v, &x));
    CHECK_INT_EQ(x, 1);
    CHECK(!vec_pop(&v, &x));
    CHECK_INT_EQ(v.len, 0);
    vec_free(&v);
}

TEST(set) {
    IntVec v = {0};
    vec_init(&v);
    vec_push(&v, 1);
    vec_push(&v, 2);
    CHECK(vec_set(&v, 1, 20));
    CHECK(!vec_set(&v, 2, 30));
    CHECK_STR_EQ(show(&v), "[1 20]");
    vec_free(&v);
}

TEST(insert_and_remove) {
    IntVec v = {0};
    vec_init(&v);
    CHECK(vec_insert(&v, 0, 2));   /* [2] */
    CHECK(vec_insert(&v, 0, 0));   /* [0 2] */
    CHECK(vec_insert(&v, 1, 1));   /* [0 1 2] */
    CHECK(vec_insert(&v, 3, 3));   /* [0 1 2 3] append at len is allowed */
    CHECK(!vec_insert(&v, 9, 9));  /* past len: rejected */
    CHECK_STR_EQ(show(&v), "[0 1 2 3]");
    CHECK(vec_remove(&v, 0));
    CHECK_STR_EQ(show(&v), "[1 2 3]");
    CHECK(vec_remove(&v, 1));
    CHECK_STR_EQ(show(&v), "[1 3]");
    CHECK(vec_remove(&v, 1));
    CHECK_STR_EQ(show(&v), "[1]");
    CHECK(!vec_remove(&v, 1));
    vec_free(&v);
}

TEST(free_twice_is_safe) {
    IntVec v = {0};
    vec_init(&v);
    vec_push(&v, 1);
    vec_free(&v);
    CHECK(v.data == NULL);
    CHECK_INT_EQ(v.len, 0);
    vec_free(&v);
    CHECK(vec_push(&v, 5)); /* reusable after free */
    vec_free(&v);
}

int main(void) {
    RUN(init_is_empty);
    RUN(push_and_get);
    RUN(capacity_doubles);
    RUN(pop);
    RUN(set);
    RUN(insert_and_remove);
    RUN(free_twice_is_safe);
    return TEST_SUMMARY();
}

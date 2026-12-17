#include <stdint.h>

#include "arena.h"
#include "test.h"

TEST(align_up_works) {
    CHECK_INT_EQ(align_up(0, 8), 0);
    CHECK_INT_EQ(align_up(1, 8), 8);
    CHECK_INT_EQ(align_up(8, 8), 8);
    CHECK_INT_EQ(align_up(9, 8), 16);
    CHECK_INT_EQ(align_up(13, 4), 16);
    CHECK_INT_EQ(align_up(5, 1), 5);
    CHECK_INT_EQ(align_up(17, 16), 32);
}

TEST(basic_alloc) {
    Arena a = {0};
    CHECK(arena_init(&a, 64));
    CHECK_INT_EQ(a.used, 0);
    char *p = arena_alloc(&a, 10, 1);
    char *q = arena_alloc(&a, 10, 1);
    CHECK(p != NULL && q != NULL);
    CHECK(q == p + 10); /* bump allocation: contiguous */
    CHECK_INT_EQ(a.used, 20);
    arena_destroy(&a);
}

TEST(alignment_is_respected) {
    Arena a = {0};
    CHECK(arena_init(&a, 256));
    arena_alloc(&a, 1, 1); /* knock the offset off alignment */
    int64_t *x = arena_alloc(&a, sizeof *x, _Alignof(int64_t));
    CHECK(x != NULL);
    CHECK(((uintptr_t)x % _Alignof(int64_t)) == 0);
    if (x) *x = 123; /* UBSan would complain if misaligned */
    arena_alloc(&a, 3, 1);
    void *v = arena_alloc(&a, 32, 16);
    CHECK(v != NULL && ((uintptr_t)v % 16) == 0);
    arena_destroy(&a);
}

TEST(out_of_space) {
    Arena a = {0};
    CHECK(arena_init(&a, 32));
    CHECK(arena_alloc(&a, 32, 1) != NULL); /* exactly fits */
    CHECK(arena_alloc(&a, 1, 1) == NULL);  /* full */
    arena_reset(&a);
    CHECK(arena_alloc(&a, 33, 1) == NULL);       /* too big */
    CHECK(arena_alloc(&a, SIZE_MAX, 1) == NULL); /* must not overflow */
    CHECK_INT_EQ(a.used, 0);                     /* failures don't consume space */
    arena_destroy(&a);
}

TEST(reset_reuses_memory) {
    Arena a = {0};
    CHECK(arena_init(&a, 128));
    void *first = arena_alloc(&a, 50, 8);
    arena_alloc(&a, 50, 8);
    arena_reset(&a);
    CHECK_INT_EQ(a.used, 0);
    CHECK(arena_alloc(&a, 50, 8) == first);
    arena_destroy(&a);
    CHECK(a.base == NULL && a.cap == 0 && a.used == 0);
}

typedef struct Point {
    double x, y;
    struct Point *next;
} Point;

TEST(typed_helpers) {
    Arena a = {0};
    CHECK(arena_init(&a, 4096));
    Point *head = NULL;
    for (int i = 0; i < 50; i++) { /* a linked list with zero individual frees */
        Point *p = ARENA_NEW(&a, Point);
        if (!p) { CHECK(p != NULL); break; }
        CHECK(p->x == 0.0 && p->next == NULL); /* zeroed */
        p->x = i;
        p->next = head;
        head = p;
    }
    int n = 0;
    for (Point *p = head; p; p = p->next) n++;
    CHECK_INT_EQ(n, 50);
    int *nums = ARENA_ARRAY(&a, int, 100);
    CHECK(nums != NULL && nums[99] == 0);
    arena_destroy(&a); /* one free for everything */
}

int main(void) {
    RUN(align_up_works);
    RUN(basic_alloc);
    RUN(alignment_is_respected);
    RUN(out_of_space);
    RUN(reset_reuses_memory);
    RUN(typed_helpers);
    return TEST_SUMMARY();
}

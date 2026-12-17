#include "list.h"
#include "test.h"

static const char *show(const List *l) {
    static char buf[512];
    size_t pos = 0;
    buf[pos++] = '[';
    size_t n = 0;
    for (const Node *p = l->head; p && pos < sizeof buf - 16 && n < 64; p = p->next, n++)
        pos += (size_t)snprintf(buf + pos, sizeof buf - pos, n ? " %d" : "%d", p->value);
    snprintf(buf + pos, sizeof buf - pos, "]");
    return buf;
}

TEST(empty) {
    List l = {(Node *)0x1, 42};
    list_init(&l);
    CHECK(l.head == NULL);
    CHECK_INT_EQ(l.len, 0);
    if (l.head != NULL) return; /* list_init not done yet: don't walk garbage */
    CHECK_STR_EQ(show(&l), "[]");
    list_free(&l);
}

TEST(push_front_back) {
    List l = {0};
    list_init(&l);
    CHECK(list_push_front(&l, 2));
    CHECK(list_push_front(&l, 1));
    CHECK(list_push_back(&l, 3));
    CHECK_STR_EQ(show(&l), "[1 2 3]");
    CHECK_INT_EQ(l.len, 3);
    list_free(&l);
    CHECK(l.head == NULL);
    CHECK_INT_EQ(l.len, 0);
}

TEST(push_back_on_empty) {
    List l = {0};
    list_init(&l);
    CHECK(list_push_back(&l, 7));
    CHECK_STR_EQ(show(&l), "[7]");
    list_free(&l);
}

TEST(pop_front) {
    List l = {0};
    list_init(&l);
    int x = 0;
    CHECK(!list_pop_front(&l, &x));
    list_push_back(&l, 10);
    list_push_back(&l, 20);
    CHECK(list_pop_front(&l, &x));
    CHECK_INT_EQ(x, 10);
    CHECK_INT_EQ(l.len, 1);
    CHECK(list_pop_front(&l, &x));
    CHECK_INT_EQ(x, 20);
    CHECK(l.head == NULL);
    list_free(&l);
}

TEST(contains_and_remove) {
    List l = {0};
    list_init(&l);
    for (int i = 1; i <= 5; i++) list_push_back(&l, i);
    list_push_back(&l, 3);
    CHECK(list_contains(&l, 3));
    CHECK(!list_contains(&l, 9));
    CHECK(list_remove(&l, 3));            /* middle, first match only */
    CHECK_STR_EQ(show(&l), "[1 2 4 5 3]");
    CHECK(list_remove(&l, 1));            /* head */
    CHECK_STR_EQ(show(&l), "[2 4 5 3]");
    CHECK(list_remove(&l, 3));            /* tail */
    CHECK_STR_EQ(show(&l), "[2 4 5]");
    CHECK(!list_remove(&l, 42));
    CHECK_INT_EQ(l.len, 3);
    list_free(&l);
}

TEST(reverse) {
    List l = {0};
    list_init(&l);
    list_reverse(&l); /* empty: no crash */
    list_push_back(&l, 1);
    list_reverse(&l);
    CHECK_STR_EQ(show(&l), "[1]");
    list_push_back(&l, 2);
    list_push_back(&l, 3);
    list_reverse(&l);
    CHECK_STR_EQ(show(&l), "[3 2 1]");
    list_free(&l);
}

int main(void) {
    RUN(empty);
    RUN(push_front_back);
    RUN(push_back_on_empty);
    RUN(pop_front);
    RUN(contains_and_remove);
    RUN(reverse);
    return TEST_SUMMARY();
}

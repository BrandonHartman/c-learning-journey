#include "arrays.h"
#include "test.h"

TEST(sum_all_works) {
    int a[] = {1, 2, 3, 4};
    CHECK_INT_EQ(sum_all(a, 4), 10);
    int b[] = {-5, 5, 10};
    CHECK_INT_EQ(sum_all(b, 3), 10);
    CHECK_INT_EQ(sum_all(a, 0), 0);
}

TEST(largest_works) {
    int a[] = {3, 9, 2};
    CHECK_INT_EQ(largest(a, 3), 9);
    int b[] = {-8, -2, -5};
    CHECK_INT_EQ(largest(b, 3), -2); /* careful with negative numbers */
    int c[] = {7};
    CHECK_INT_EQ(largest(c, 1), 7);
    int d[] = {1, 2, 3, 4, 50};
    CHECK_INT_EQ(largest(d, 5), 50); /* biggest in the last box */
}

TEST(count_matches_works) {
    int a[] = {1, 3, 1, 1, 2};
    CHECK_INT_EQ(count_matches(a, 5, 1), 3);
    CHECK_INT_EQ(count_matches(a, 5, 2), 1);
    CHECK_INT_EQ(count_matches(a, 5, 9), 0);
    CHECK_INT_EQ(count_matches(a, 0, 1), 0);
}

TEST(average_all_works) {
    int a[] = {1, 2};
    CHECK_DBL_EQ(average_all(a, 2), 1.5);
    int b[] = {10, 20, 30};
    CHECK_DBL_EQ(average_all(b, 3), 20.0);
    CHECK_DBL_EQ(average_all(a, 0), 0.0);
}

TEST(reverse_in_place_works) {
    int even[] = {1, 2, 3, 4};
    reverse_in_place(even, 4);
    CHECK(even[0] == 4 && even[1] == 3 && even[2] == 2 && even[3] == 1);
    int odd[] = {1, 2, 3, 4, 5};
    reverse_in_place(odd, 5);
    CHECK(odd[0] == 5 && odd[1] == 4 && odd[2] == 3 && odd[3] == 2 && odd[4] == 1);
    int one[] = {9};
    reverse_in_place(one, 1);
    CHECK_INT_EQ(one[0], 9);
}

int main(void) {
    RUN(sum_all_works);
    RUN(largest_works);
    RUN(count_matches_works);
    RUN(average_all_works);
    RUN(reverse_in_place_works);
    return TEST_SUMMARY();
}

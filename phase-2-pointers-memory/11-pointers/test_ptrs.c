#include "ptrs.h"
#include "test.h"

TEST(swap_works) {
    int a = 1, b = 2;
    swap(&a, &b);
    CHECK_INT_EQ(a, 2);
    CHECK_INT_EQ(b, 1);
    swap(&a, &a); /* same address twice must not break */
    CHECK_INT_EQ(a, 2);
}

TEST(sum) {
    int arr[] = {1, 2, 3, 4, 5};
    CHECK_INT_EQ(sum_array(arr, 5), 15);
    CHECK_INT_EQ(sum_array(arr, 2), 3);
    CHECK_INT_EQ(sum_array(arr, 0), 0);
    int neg[] = {-5, 5, -10};
    CHECK_INT_EQ(sum_array(neg, 3), -10);
}

TEST(reverse) {
    int even[] = {1, 2, 3, 4};
    reverse_array(even, 4);
    CHECK(even[0] == 4 && even[1] == 3 && even[2] == 2 && even[3] == 1);
    int odd[] = {1, 2, 3};
    reverse_array(odd, 3);
    CHECK(odd[0] == 3 && odd[1] == 2 && odd[2] == 1);
    int one[] = {9};
    reverse_array(one, 1);
    CHECK_INT_EQ(one[0], 9);
    reverse_array(one, 0); /* must not touch memory */
}

TEST(max_pointer) {
    int arr[] = {3, 9, 2, 9, 1};
    int *m = find_max(arr, 5);
    CHECK(m == &arr[1]); /* first of the tied maxima */
    if (m) {
        *m = 0; /* caller can modify through it */
        CHECK_INT_EQ(arr[1], 0);
    }
    CHECK(find_max(arr, 0) == NULL);
    int negs[] = {-3, -1, -2};
    CHECK(find_max(negs, 3) == &negs[1]);
}

TEST(minmax) {
    int arr[] = {4, -2, 8, 0};
    int lo = 99, hi = 99;
    CHECK(min_max(arr, 4, &lo, &hi));
    CHECK_INT_EQ(lo, -2);
    CHECK_INT_EQ(hi, 8);
    lo = hi = 99;
    CHECK(!min_max(arr, 0, &lo, &hi));
    CHECK(lo == 99 && hi == 99);
}

int main(void) {
    RUN(swap_works);
    RUN(sum);
    RUN(reverse);
    RUN(max_pointer);
    RUN(minmax);
    return TEST_SUMMARY();
}

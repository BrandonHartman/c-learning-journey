#include "loops.h"
#include "test.h"

TEST(sum_up_to_works) {
    CHECK_INT_EQ(sum_up_to(4), 10);
    CHECK_INT_EQ(sum_up_to(1), 1);
    CHECK_INT_EQ(sum_up_to(100), 5050);
    CHECK_INT_EQ(sum_up_to(0), 0);
    CHECK_INT_EQ(sum_up_to(-5), 0);
}

TEST(factorial_works) {
    CHECK_INT_EQ(factorial(0), 1);
    CHECK_INT_EQ(factorial(1), 1);
    CHECK_INT_EQ(factorial(5), 120);
    CHECK_INT_EQ(factorial(10), 3628800);
    CHECK_INT_EQ(factorial(20), 2432902008176640000LL);
}

TEST(count_digits_works) {
    CHECK_INT_EQ(count_digits(7), 1);
    CHECK_INT_EQ(count_digits(42), 2);
    CHECK_INT_EQ(count_digits(1000), 4);
    CHECK_INT_EQ(count_digits(0), 1);
    CHECK_INT_EQ(count_digits(-305), 3);
}

TEST(is_prime_works) {
    CHECK(is_prime(2));
    CHECK(is_prime(3));
    CHECK(is_prime(13));
    CHECK(is_prime(97));
    CHECK(!is_prime(0));
    CHECK(!is_prime(1));
    CHECK(!is_prime(4));
    CHECK(!is_prime(9));
    CHECK(!is_prime(100));
    CHECK(!is_prime(-7));
}

int main(void) {
    RUN(sum_up_to_works);
    RUN(factorial_works);
    RUN(count_digits_works);
    RUN(is_prime_works);
    return TEST_SUMMARY();
}

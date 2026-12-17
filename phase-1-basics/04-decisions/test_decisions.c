#include "decisions.h"
#include "test.h"

TEST(is_even_works) {
    CHECK(is_even(4));
    CHECK(is_even(0));
    CHECK(is_even(-4));
    CHECK(!is_even(7));
    CHECK(!is_even(-3));
}

TEST(larger_of_works) {
    CHECK_INT_EQ(larger_of(3, 9), 9);
    CHECK_INT_EQ(larger_of(9, 3), 9);
    CHECK_INT_EQ(larger_of(-2, -8), -2);
    CHECK_INT_EQ(larger_of(5, 5), 5);
}

TEST(sign_of_works) {
    CHECK_INT_EQ(sign_of(42), 1);
    CHECK_INT_EQ(sign_of(-7), -1);
    CHECK_INT_EQ(sign_of(0), 0);
}

TEST(letter_grade_works) {
    CHECK_INT_EQ(letter_grade(95), 'A');
    CHECK_INT_EQ(letter_grade(90), 'A');
    CHECK_INT_EQ(letter_grade(100), 'A');
    CHECK_INT_EQ(letter_grade(89), 'B');
    CHECK_INT_EQ(letter_grade(75), 'C');
    CHECK_INT_EQ(letter_grade(60), 'D');
    CHECK_INT_EQ(letter_grade(59), 'F');
    CHECK_INT_EQ(letter_grade(0), 'F');
    CHECK_INT_EQ(letter_grade(101), '?');
    CHECK_INT_EQ(letter_grade(-1), '?');
}

TEST(is_leap_year_works) {
    CHECK(is_leap_year(2024));
    CHECK(is_leap_year(2000));
    CHECK(is_leap_year(1600));
    CHECK(!is_leap_year(2023));
    CHECK(!is_leap_year(1900));
    CHECK(!is_leap_year(2100));
}

int main(void) {
    RUN(is_even_works);
    RUN(larger_of_works);
    RUN(sign_of_works);
    RUN(letter_grade_works);
    RUN(is_leap_year_works);
    return TEST_SUMMARY();
}

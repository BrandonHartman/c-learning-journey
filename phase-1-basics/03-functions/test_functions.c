#include "functions.h"
#include "test.h"

TEST(square_works) {
    CHECK_INT_EQ(square(4), 16);
    CHECK_INT_EQ(square(0), 0);
    CHECK_INT_EQ(square(-3), 9);
}

TEST(rectangle_perimeter_works) {
    CHECK_INT_EQ(rectangle_perimeter(3, 2), 10);
    CHECK_INT_EQ(rectangle_perimeter(5, 5), 20);
    CHECK_INT_EQ(rectangle_perimeter(0, 7), 14);
}

TEST(average_of_two_works) {
    CHECK_DBL_EQ(average_of_two(1.0, 2.0), 1.5);
    CHECK_DBL_EQ(average_of_two(-4.0, 4.0), 0.0);
    CHECK_DBL_EQ(average_of_two(7.0, 8.0), 7.5);
}

TEST(celsius_to_fahrenheit_works) {
    CHECK_DBL_EQ(celsius_to_fahrenheit(100), 212);
    CHECK_DBL_EQ(celsius_to_fahrenheit(0), 32);
    CHECK_DBL_EQ(celsius_to_fahrenheit(-40), -40);
    CHECK_DBL_EQ(celsius_to_fahrenheit(37), 98.6);
    CHECK_DBL_EQ(celsius_to_fahrenheit(21), 69.8);
}

int main(void) {
    RUN(square_works);
    RUN(rectangle_perimeter_works);
    RUN(average_of_two_works);
    RUN(celsius_to_fahrenheit_works);
    return TEST_SUMMARY();
}

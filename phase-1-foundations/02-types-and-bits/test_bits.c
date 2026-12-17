#include "bits.h"
#include "test.h"

TEST(set_clear_toggle) {
    CHECK_INT_EQ(set_bit(0, 0), 1);
    CHECK_INT_EQ(set_bit(0, 31), 0x80000000u);
    CHECK_INT_EQ(set_bit(0xF0, 4), 0xF0); /* already set */
    CHECK_INT_EQ(clear_bit(0xFF, 0), 0xFE);
    CHECK_INT_EQ(clear_bit(0xFF, 7), 0x7F);
    CHECK_INT_EQ(clear_bit(0x0F, 7), 0x0F); /* already clear */
    CHECK_INT_EQ(toggle_bit(0x0F, 0), 0x0E);
    CHECK_INT_EQ(toggle_bit(0x0F, 4), 0x1F);
}

TEST(test_bit_works) {
    CHECK(test_bit(0x8, 3));
    CHECK(!test_bit(0x8, 2));
    CHECK(test_bit(0x80000000u, 31));
}

TEST(popcount) {
    CHECK_INT_EQ(count_set_bits(0), 0);
    CHECK_INT_EQ(count_set_bits(1), 1);
    CHECK_INT_EQ(count_set_bits(0xFF), 8);
    CHECK_INT_EQ(count_set_bits(0xFFFFFFFFu), 32);
    CHECK_INT_EQ(count_set_bits(0x80000001u), 2);
}

TEST(powers_of_two) {
    CHECK(!is_power_of_two(0));
    CHECK(is_power_of_two(1));
    CHECK(is_power_of_two(2));
    CHECK(is_power_of_two(1024));
    CHECK(is_power_of_two(0x80000000u));
    CHECK(!is_power_of_two(3));
    CHECK(!is_power_of_two(1023));
}

TEST(checked_add_normal) {
    int32_t r = 0;
    CHECK(checked_add(2, 3, &r));
    CHECK_INT_EQ(r, 5);
    CHECK(checked_add(-10, 4, &r));
    CHECK_INT_EQ(r, -6);
    CHECK(checked_add(INT32_MAX, 0, &r));
    CHECK_INT_EQ(r, INT32_MAX);
    CHECK(checked_add(INT32_MAX, INT32_MIN, &r));
    CHECK_INT_EQ(r, -1);
}

TEST(checked_add_overflow) {
    int32_t r = 1234;
    CHECK(!checked_add(INT32_MAX, 1, &r));
    CHECK(!checked_add(INT32_MIN, -1, &r));
    CHECK(!checked_add(INT32_MAX, INT32_MAX, &r));
    CHECK_INT_EQ(r, 1234); /* untouched on failure */
}

int main(void) {
    RUN(set_clear_toggle);
    RUN(test_bit_works);
    RUN(popcount);
    RUN(powers_of_two);
    RUN(checked_add_normal);
    RUN(checked_add_overflow);
    return TEST_SUMMARY();
}

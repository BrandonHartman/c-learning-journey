#include "test.h"
#include "text.h"

TEST(text_length_works) {
    CHECK_INT_EQ(text_length("cat"), 3);
    CHECK_INT_EQ(text_length(""), 0);
    CHECK_INT_EQ(text_length("hello world"), 11);
}

TEST(count_letter_works) {
    CHECK_INT_EQ(count_letter("banana", 'a'), 3);
    CHECK_INT_EQ(count_letter("banana", 'b'), 1);
    CHECK_INT_EQ(count_letter("banana", 'z'), 0);
    CHECK_INT_EQ(count_letter("", 'a'), 0);
}

TEST(shout_works) {
    char a[] = "Hi, bob!";
    shout(a);
    CHECK_STR_EQ(a, "HI, BOB!");
    char b[] = "abc xyz 123";
    shout(b);
    CHECK_STR_EQ(b, "ABC XYZ 123");
    char c[] = "";
    shout(c);
    CHECK_STR_EQ(c, "");
}

TEST(count_vowels_works) {
    CHECK_INT_EQ(count_vowels("Hello World"), 3);
    CHECK_INT_EQ(count_vowels("AEIOU aeiou"), 10);
    CHECK_INT_EQ(count_vowels("rhythm"), 0);
}

TEST(is_palindrome_works) {
    CHECK(is_palindrome("racecar"));
    CHECK(is_palindrome("abba"));
    CHECK(is_palindrome("x"));
    CHECK(is_palindrome(""));
    CHECK(!is_palindrome("cat"));
    CHECK(!is_palindrome("ab"));
    CHECK(!is_palindrome("Abba"));
}

int main(void) {
    RUN(text_length_works);
    RUN(count_letter_works);
    RUN(shout_works);
    RUN(count_vowels_works);
    RUN(is_palindrome_works);
    return TEST_SUMMARY();
}

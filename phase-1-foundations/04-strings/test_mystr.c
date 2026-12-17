#include <stdlib.h>

#include "mystr.h"
#include "test.h"

TEST(strlen_works) {
    CHECK_INT_EQ(my_strlen(""), 0);
    CHECK_INT_EQ(my_strlen("a"), 1);
    CHECK_INT_EQ(my_strlen("hello world"), 11);
    char buf[] = {'a', 'b', '\0', 'c', '\0'};
    CHECK_INT_EQ(my_strlen(buf), 2); /* stops at the FIRST terminator */
}

TEST(strcpy_works) {
    char dst[16];
    memset(dst, 'X', sizeof dst);
    dst[sizeof dst - 1] = '\0'; /* so a failing test can still print dst safely */
    CHECK(my_strcpy(dst, "copy me") == dst);
    CHECK_STR_EQ(dst, "copy me");
    my_strcpy(dst, "");
    CHECK_STR_EQ(dst, "");
}

TEST(strcmp_works) {
    CHECK(my_strcmp("abc", "abc") == 0);
    CHECK(my_strcmp("", "") == 0);
    CHECK(my_strcmp("abc", "abd") < 0);
    CHECK(my_strcmp("abd", "abc") > 0);
    CHECK(my_strcmp("ab", "abc") < 0);
    CHECK(my_strcmp("abc", "ab") > 0);
    CHECK(my_strcmp("\xff", "a") > 0); /* compare as unsigned char */
}

TEST(strdup_works) {
    const char *orig = "duplicate";
    char *copy = my_strdup(orig);
    CHECK(copy != NULL);
    CHECK(copy != orig);
    CHECK_STR_EQ(copy, orig);
    free(copy);
    char *empty = my_strdup("");
    CHECK_STR_EQ(empty, "");
    free(empty);
}

TEST(strrev_works) {
    char a[] = "hello";
    CHECK(my_strrev(a) == a);
    CHECK_STR_EQ(a, "olleh");
    char b[] = "ab";
    CHECK_STR_EQ(my_strrev(b), "ba");
    char c[] = "x";
    CHECK_STR_EQ(my_strrev(c), "x");
    char d[] = "";
    CHECK_STR_EQ(my_strrev(d), "");
}

TEST(words) {
    CHECK_INT_EQ(count_words(""), 0);
    CHECK_INT_EQ(count_words("   "), 0);
    CHECK_INT_EQ(count_words("one"), 1);
    CHECK_INT_EQ(count_words("one two  three"), 3);
    CHECK_INT_EQ(count_words("  leading and trailing  "), 3);
    CHECK_INT_EQ(count_words("tabs\tand\nnewlines"), 3);
}

int main(void) {
    RUN(strlen_works);
    RUN(strcpy_works);
    RUN(strcmp_works);
    RUN(strdup_works);
    RUN(strrev_works);
    RUN(words);
    return TEST_SUMMARY();
}

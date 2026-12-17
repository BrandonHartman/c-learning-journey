/*
 * common/test.h -- a tiny unit-test "framework" (just macros).
 *
 * Usage:
 *     TEST(adds_numbers) { CHECK_INT_EQ(add(2, 2), 4); }
 *     int main(void) { RUN(adds_numbers); return TEST_SUMMARY(); }
 *
 * Reading this file is a good exercise once you reach exercise 12:
 * it uses the preprocessor (#, do/while(0), __FILE__, __LINE__).
 */
#ifndef LAB_TEST_H
#define LAB_TEST_H

#include <stdio.h>
#include <string.h>

static int lab_checks_run;
static int lab_checks_failed;
static int lab_tests_failed;
static int lab_tests_run;

#define CHECK(cond)                                                        \
    do {                                                                   \
        lab_checks_run++;                                                  \
        if (!(cond)) {                                                     \
            lab_checks_failed++;                                           \
            fprintf(stderr, "    %s:%d: expected: %s\n", __FILE__,         \
                    __LINE__, #cond);                                      \
        }                                                                  \
    } while (0)

#define CHECK_INT_EQ(actual, expected)                                     \
    do {                                                                   \
        long long lab_a = (long long)(actual);                             \
        long long lab_e = (long long)(expected);                           \
        lab_checks_run++;                                                  \
        if (lab_a != lab_e) {                                              \
            lab_checks_failed++;                                           \
            fprintf(stderr, "    %s:%d: %s\n        got %lld, want %lld\n",  \
                    __FILE__, __LINE__, #actual, lab_a, lab_e);            \
        }                                                                  \
    } while (0)

#define CHECK_DBL_EQ(actual, expected)                                     \
    do {                                                                   \
        double lab_a = (double)(actual);                                   \
        double lab_e = (double)(expected);                                 \
        double lab_d = lab_a - lab_e;                                      \
        lab_checks_run++;                                                  \
        if (lab_d > 1e-6 || lab_d < -1e-6) {                               \
            lab_checks_failed++;                                           \
            fprintf(stderr, "    %s:%d: %s\n        got %g, want %g\n",     \
                    __FILE__, __LINE__, #actual, lab_a, lab_e);            \
        }                                                                  \
    } while (0)

#define CHECK_STR_EQ(actual, expected)                                     \
    do {                                                                   \
        const char *lab_a = (actual);                                      \
        const char *lab_e = (expected);                                    \
        lab_checks_run++;                                                  \
        if (lab_a == NULL || lab_e == NULL ? lab_a != lab_e                \
                                           : strcmp(lab_a, lab_e) != 0) {  \
            lab_checks_failed++;                                           \
            fprintf(stderr,                                                \
                    "    %s:%d: %s\n        got \"%s\", want \"%s\"\n",     \
                    __FILE__, __LINE__, #actual,                           \
                    lab_a ? lab_a : "(null)", lab_e ? lab_e : "(null)");   \
        }                                                                  \
    } while (0)

#define TEST(name) static void name(void)

#define RUN(name)                                                          \
    do {                                                                   \
        int lab_before = lab_checks_failed;                                \
        lab_tests_run++;                                                   \
        name();                                                            \
        if (lab_checks_failed == lab_before) {                             \
            printf("  \033[32mPASS\033[0m  %s\n", #name);                   \
        } else {                                                           \
            lab_tests_failed++;                                            \
            printf("  \033[31mFAIL\033[0m  %s\n", #name);                   \
        }                                                                  \
        fflush(stdout);                                                    \
    } while (0)

#define TEST_SUMMARY()                                                     \
    (printf("\n%d/%d tests passed\n", lab_tests_run - lab_tests_failed,    \
            lab_tests_run),                                                \
     lab_tests_failed == 0 ? 0 : 1)

#endif /* LAB_TEST_H */

#include "gradebook.h"
#include "test.h"

static Student cls[] = {
    {"Ada", 92}, {"Linus", 78}, {"Grace", 97}, {"Ken", 64}, {"Gracie", 97},
};
#define N 5

TEST(class_average_works) {
    CHECK_DBL_EQ(class_average(cls, N), 85.6);
    CHECK_DBL_EQ(class_average(cls, 2), 85.0);
    CHECK_DBL_EQ(class_average(cls, 0), 0.0);
}

TEST(best_student_works) {
    CHECK_INT_EQ(best_student(cls, N), 2); /* Grace, ties with Gracie: first wins */
    CHECK_INT_EQ(best_student(cls, 2), 0);
    CHECK_INT_EQ(best_student(cls, 0), -1);
}

TEST(count_passing_works) {
    CHECK_INT_EQ(count_passing(cls, N, 60), 5);
    CHECK_INT_EQ(count_passing(cls, N, 90), 3);
    CHECK_INT_EQ(count_passing(cls, N, 92), 3); /* exactly the mark passes */
    CHECK_INT_EQ(count_passing(cls, N, 100), 0);
}

TEST(grade_for_works) {
    CHECK_INT_EQ(grade_for(97), 'A');
    CHECK_INT_EQ(grade_for(80), 'B');
    CHECK_INT_EQ(grade_for(78), 'C');
    CHECK_INT_EQ(grade_for(64), 'D');
    CHECK_INT_EQ(grade_for(12), 'F');
    CHECK_INT_EQ(grade_for(101), '?');
}

TEST(find_student_works) {
    CHECK_INT_EQ(find_student(cls, N, "Ada"), 0);
    CHECK_INT_EQ(find_student(cls, N, "Ken"), 3);
    CHECK_INT_EQ(find_student(cls, N, "Gracie"), 4); /* not "Grace" */
    CHECK_INT_EQ(find_student(cls, N, "Grace"), 2);  /* not "Gracie" */
    CHECK_INT_EQ(find_student(cls, N, "Gra"), -1);
    CHECK_INT_EQ(find_student(cls, N, "ada"), -1);
    CHECK_INT_EQ(find_student(cls, N, "Bob"), -1);
}

int main(void) {
    RUN(class_average_works);
    RUN(best_student_works);
    RUN(count_passing_works);
    RUN(grade_for_works);
    RUN(find_student_works);
    return TEST_SUMMARY();
}

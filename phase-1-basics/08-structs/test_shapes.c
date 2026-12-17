#include "shapes.h"
#include "test.h"

TEST(rect_area_works) {
    Rect r = {{0, 0}, 4, 3};
    CHECK_DBL_EQ(rect_area(r), 12);
    Rect s = {{-5, 2}, 2.5, 2};
    CHECK_DBL_EQ(rect_area(s), 5);
}

TEST(move_point_works) {
    Point p = {1, 2};
    Point q = move_point(p, 3, -1);
    CHECK_DBL_EQ(q.x, 4);
    CHECK_DBL_EQ(q.y, 1);
    CHECK_DBL_EQ(p.x, 1); /* the original is unchanged */
}

TEST(midpoint_works) {
    Point a = {0, 0}, b = {4, 6};
    Point m = midpoint(a, b);
    CHECK_DBL_EQ(m.x, 2);
    CHECK_DBL_EQ(m.y, 3);
    Point c = {-2, 1}, d = {1, 1};
    m = midpoint(c, d);
    CHECK_DBL_EQ(m.x, -0.5);
    CHECK_DBL_EQ(m.y, 1);
}

TEST(distance_works) {
    Point o = {0, 0}, p = {3, 4};
    CHECK_DBL_EQ(distance(o, p), 5);
    CHECK_DBL_EQ(distance(p, o), 5);
    CHECK_DBL_EQ(distance(p, p), 0);
    Point a = {1, 1}, b = {-2, -3};
    CHECK_DBL_EQ(distance(a, b), 5);
}

TEST(rect_contains_works) {
    Rect r = {{1, 1}, 4, 2}; /* x from 1 to 5, y from 1 to 3 */
    Point inside = {3, 2}, corner = {1, 1}, far_corner = {5, 3};
    Point left = {0.5, 2}, right = {5.5, 2}, below = {3, 0}, above = {3, 3.5};
    CHECK(rect_contains(r, inside));
    CHECK(rect_contains(r, corner));
    CHECK(rect_contains(r, far_corner));
    CHECK(!rect_contains(r, left));
    CHECK(!rect_contains(r, right));
    CHECK(!rect_contains(r, below));
    CHECK(!rect_contains(r, above));
}

int main(void) {
    RUN(rect_area_works);
    RUN(move_point_works);
    RUN(midpoint_works);
    RUN(distance_works);
    RUN(rect_contains_works);
    return TEST_SUMMARY();
}

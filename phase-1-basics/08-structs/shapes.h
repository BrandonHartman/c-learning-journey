#ifndef SHAPES_H
#define SHAPES_H

#include <stdbool.h>

typedef struct {
    double x;
    double y;
} Point;

typedef struct {
    Point corner; /* bottom-left */
    double width;
    double height;
} Rect;

/* Width times height. */
double rect_area(Rect r);

/* A new point: p shifted by dx sideways and dy up. p itself is unchanged. */
Point move_point(Point p, double dx, double dy);

/* The point exactly halfway between a and b. */
Point midpoint(Point a, Point b);

/* Straight-line distance between a and b. (0,0) to (3,4) is 5. */
double distance(Point a, Point b);

/* true if p is inside r. Points exactly on the edge count as inside. */
bool rect_contains(Rect r, Point p);

#endif

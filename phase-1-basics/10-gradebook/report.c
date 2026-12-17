/* Given: prints a report using your functions. Run with "make run". */
#include <stdio.h>

#include "gradebook.h"

int main(void) {
    Student cls[] = {
        {"Ada", 92}, {"Linus", 78}, {"Grace", 97},
        {"Ken", 64}, {"Dennis", 85}, {"Barbara", 55},
    };
    int n = sizeof cls / sizeof cls[0];

    printf("%-10s %5s  %s\n", "Name", "Score", "Grade");
    printf("------------------------\n");
    for (int i = 0; i < n; i++)
        printf("%-10s %5d  %c\n", cls[i].name, cls[i].score, grade_for(cls[i].score));
    printf("------------------------\n");
    printf("Average:  %.1f\n", class_average(cls, n));
    int best = best_student(cls, n);
    if (best >= 0 && best < n) printf("Top:      %s\n", cls[best].name);
    printf("Passing:  %d of %d\n", count_passing(cls, n, 60), n);
    int k = find_student(cls, n, "Ken");
    printf("Ken is at position %d\n", k);
    return 0;
}

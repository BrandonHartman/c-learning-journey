#ifndef GRADEBOOK_H
#define GRADEBOOK_H

typedef struct {
    char name[32];
    int score; /* 0 to 100 */
} Student;

/* Average score as a decimal. 0 if count is 0. */
double class_average(Student students[], int count);

/* INDEX of the student with the highest score. If there's a tie, the
   one who comes first. -1 if count is 0. */
int best_student(Student students[], int count);

/* How many students scored pass_mark or more. */
int count_passing(Student students[], int count, int pass_mark);

/* Same rule as lesson 04: 90+ 'A', 80+ 'B', 70+ 'C', 60+ 'D', else 'F'.
   Below 0 or above 100 gives '?'. */
char grade_for(int score);

/* INDEX of the student whose name matches exactly (capitals count),
   or -1 if nobody does. */
int find_student(Student students[], int count, char name[]);

#endif

/* make run -- predict each line first. Addresses will differ run to run (why? look up ASLR). */
#include <stdio.h>

int main(void) {
    int x = 42;
    int *p = &x;
    int **pp = &p;

    printf("x   = %d\n", x);
    printf("&x  = %p\n", (void *)&x);
    printf("p   = %p\n", (void *)p);
    printf("*p  = %d\n", *p);
    printf("&p  = %p   <- p lives somewhere too\n", (void *)&p);
    printf("**pp= %d\n", **pp);

    *p = 7;
    printf("after *p = 7, x = %d\n", x);

    int arr[4] = {10, 20, 30, 40};
    int *q = arr;
    printf("\narr       = %p\n", (void *)arr);
    printf("arr + 1   = %p   <- how many bytes later?\n", (void *)(arr + 1));
    printf("*(q + 2)  = %d\n", *(q + 2));
    printf("2[arr]    = %d   <- legal! why?\n", 2[arr]);
    printf("sizeof arr = %zu, sizeof q = %zu   <- why different?\n", sizeof arr, sizeof q);
    return 0;
}

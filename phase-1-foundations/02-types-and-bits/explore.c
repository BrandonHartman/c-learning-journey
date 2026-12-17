/* make run -- predict every line BEFORE you run it. */
#include <limits.h>
#include <stdint.h>
#include <stdio.h>

int main(void) {
    printf("sizeof(char)      = %zu\n", sizeof(char));
    printf("sizeof(int)       = %zu\n", sizeof(int));
    printf("sizeof(long)      = %zu\n", sizeof(long));
    printf("sizeof(void *)    = %zu\n", sizeof(void *));
    printf("sizeof(int32_t)   = %zu\n", sizeof(int32_t));

    unsigned int u = 0;
    u = u - 1; /* unsigned wraparound is well-defined */
    printf("0u - 1            = %u\n", u);

    int i = -1;
    unsigned int big = 1;
    printf("-1 < 1u ?         = %s\n", (i < big) ? "yes" : "no");
    /* ^ the compiler WARNS about this line on purpose (-Wsign-compare). Read the warning! */

    printf("INT_MAX           = %d\n", INT_MAX);
    printf("(char)300         = %d\n", (char)300);
    printf("7 / 2             = %d\n", 7 / 2);
    printf("-7 / 2            = %d\n", -7 / 2);
    printf("-7 %% 2            = %d\n", -7 % 2);

    /* Uncomment to watch UBSan catch signed overflow:
    int x = INT_MAX;
    x = x + 1;
    printf("INT_MAX + 1 = %d\n", x);
    */
    return 0;
}

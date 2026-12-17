/*
 * 01 · Hello, toolchain
 * Build & run:  make run            make run ARGS="Ada Linus"
 * Test:         make test
 */
#include <stdio.h>

int main(int argc, char *argv[]) {
    (void)argc; /* "(void)x" silences the unused-variable warning. Delete these */
    (void)argv; /* two lines once you actually use argc and argv.            */

    // TODO: greet each name given on the command line,
    //       or "systems" if no names were given.
    printf("Hello, world!\n");

    return 0;
}

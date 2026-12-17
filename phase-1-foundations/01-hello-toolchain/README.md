# 01 · Hello, toolchain

**Goal:** understand what actually happens between `hello.c` and a running program.

## Concepts
- The four stages: **preprocess → compile → assemble → link**
- `main(int argc, char *argv[])` — how a program receives its arguments
- Compiler warnings are free bug reports. We compile with `-Wall -Wextra -Wpedantic`.
- Exit codes: `return 0` means success to the shell (`echo $?`)

## Your task
1. Edit `hello.c` so that:
   - `./hello` prints `Hello, systems!`
   - `./hello Ada` prints `Hello, Ada!`
   - `./hello Ada Linus` prints `Hello, Ada!` then `Hello, Linus!` (one line each)
2. `make test` until it passes.

## Explore the toolchain (do these by hand — this is the real lesson)
```sh
gcc -E hello.c | tail -20        # 1. preprocessor output: where did #include go?
gcc -S hello.c -o hello.s        # 2. compile to assembly. Open hello.s. Find main.
gcc -c hello.c -o hello.o        # 3. assemble to an object file
nm hello.o                       #    symbols: what is 'U printf'? Why is it undefined?
gcc hello.o -o hello             # 4. link: resolves printf from libc
./hello; echo "exit code: $?"
ldd ./hello                      #    which shared libraries does it load?
```
Then: `rm hello.s hello.o hello` to clean up.

## Break it on purpose
- Remove `#include <stdio.h>` and compile. Read the warning/error. Which stage complained?
- Change `return 0;` to `return 42;`, run, then `echo $?`.
- Run `strace ./build/hello 2>&1 | tail -5`. Find the `write(1, ...)` syscall. That's printf's real work.

<details><summary>Hint 1</summary>

`argc` counts arguments *including* the program name. So `./hello Ada` has `argc == 2`,
and `argv[1]` is `"Ada"`.
</details>

<details><summary>Hint 2</summary>

A `for` loop starting at `i = 1` visits every user-supplied argument.
</details>

## Stretch
- Print to stderr with `fprintf(stderr, ...)` when there are more than 3 names, and exit 1.
- Compile with `clang` instead (`make CC=clang`). Compare the error messages.

## Go connection
In Go, `os.Args` is the same thing as `argv`, and `go build` hides all four stages from you.
After this exercise you'll know what it's hiding.

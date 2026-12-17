# Systems Lab — C now, Go next

A hands-on path from "hello world" to writing your own shell, HTTP server and key-value
store in C — then rebuilding them in Go. Small exercises first, bigger projects later.
Claude is your tutor (see `CLAUDE.md`): it gives hints, reviews your code and explains
crashes, but it won't hand you the answers unless you ask it to.

## Quick start
```sh
./lab doctor                              # check the toolchain
./lab next                                # what to work on
cd phase-1-foundations/01-hello-toolchain
cat README.md                             # read the lesson
$EDITOR hello.c                           # write code
make test                                 # until it's green
```

## The loop for every exercise
1. **Read** the exercise `README.md`. It has the concepts, the task, hints and a stretch goal.
2. **Write** code in the `.c` file with `// TODO`s. The `.h` file is the contract: don't change it.
3. **`make test`**: builds with AddressSanitizer and UBSan, then runs the tests.
4. **`make valgrind`**: a second opinion on leaks and memory errors. Done means clean.
5. **Talk to Claude**: "I'm stuck on vec_insert", "why does ASan say heap-buffer-overflow?",
   "review my 03". Ask for hints. Say "show me the solution" only when you really want it.
6. **Write a note** in `notes/`, and tick it off in `PROGRESS.md`.

## Roadmap
| Phase | Theme | Exercises | Ends with |
|-------|-------|-----------|-----------|
| 1 | Foundations | 01 toolchain · 02 types & bits · 03 pointers · 04 strings | **05 dynamic array** |
| 2 | Memory | 06 linked list · 07 hash map | **08 arena allocator** |
| 3 | The OS | 09 cat · 10 wc · 11 ls · 12 run · 14 signals | **13 a shell with pipes** |
| 4 | Concurrency & net | 15 threads · 16 races · 17 work queue · 18 echo · 19 poll | **20 an HTTP server** |
| 5 | Capstones | kvstore · mymalloc · minish 2.0 · tiny VM | |
| 6 | Go | rebuild 05/07/10/17/18–20/kvstore in Go, then cgo | |

Phases 1–2 are ready to go. From Phase 3 on, ask Claude to *"scaffold exercise NN"*. You'll
get a README, starter code and tests in the same shape.

## Commands
| Where | Command | Does |
|-------|---------|------|
| repo root | `./lab status` | pass/fail for every exercise |
| | `./lab next` | first unfinished exercise |
| | `./lab check 05` | tests + valgrind for exercise 05 |
| exercise dir | `make test` | build with sanitizers and run the tests |
| | `make valgrind` | run the tests under valgrind |
| | `make run ARGS="..."` | run the exercise's program (when it has one) |
| | `make debug` | open the tests in gdb |
| | `make CC=clang test` | same thing with clang (its error messages differ). Needs `apt-get install -y libclang-rt-18-dev` in a fresh container |

## Debugging cheat sheet
| Symptom | Reach for |
|---------|-----------|
| Crash with a long `ERROR: AddressSanitizer` report | Read the **first** stack frame in *your* file. The error type tells you the bug class. |
| `runtime error:` from UBSan | Undefined behavior on that exact line (overflow, misaligned, bad shift) |
| Wrong answer, no crash | `make debug` → `break fn` → `run` → `next`/`step` → `print x` → `bt` |
| Leaks | `make valgrind`: "definitely lost" + the line that allocated it |
| What is my program asking the OS? | `strace ./build/prog` |

## Saving your work
This environment is a cloud container that gets wiped. Commit and push at the end of every
session (Claude will remind you).

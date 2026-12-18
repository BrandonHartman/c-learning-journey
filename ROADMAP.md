# Roadmap

The big goal: understand how computers really work by
writing C close to the machine. Then learn Go and see
what it does for you.

Each lesson teaches one idea you'll reuse forever.

## Now
- **Lesson 06, step 1 (`sum_all`).** Lessons 03-05 done.
  The job is in the code pad; pad tests are set for step 1.
- 04 and 05 were done in the pad. Lesson 05's pad code
  is saved in `05-loops/pad-work.c`; 04's code wasn't saved.
- In a new chat: say "where was I?", then work in the pad.

## Phase 1: C basics
- [x] 01. Hello, C: compiling, `printf`
- [x] 02. Variables and math
- [x] 03. Functions
- [x] 04. Making decisions: `if`, `else`
- [x] 05. Loops: `while`, `for`
- [ ] 06. Arrays
- [ ] 07. Text: arrays of characters
- [ ] 08. Structs: your own types
- [ ] 09. Programs that take input
- [ ] 10. ⭐ Gradebook (Phase 1 boss)

## Phase 2: Pointers and memory
- [ ] 11. Pointers
- [ ] 12. Strings and the heap (`malloc`, `free`)
- [ ] 13. Dynamic array (how Go slices work)
- [ ] 14. Linked list
- [ ] 15. Hash map (how Go maps work)
- [ ] 16. Bits and bytes
- [ ] 17. ⭐ Arena allocator (Phase 2 boss)

## Phase 3: The operating system
- [ ] 18. mycat: files
- [ ] 19. mywc: reading any amount of input
- [ ] 20. myls: folders and permissions
- [ ] 21. run: starting other programs
- [ ] 22. ⭐ minish: your own shell
- [ ] 23. signals: Ctrl-C

## Phase 4: Concurrency and networks
- [ ] 24. Parallel sum: threads
- [ ] 25. Race lab: locks
- [ ] 26. Work queue
- [ ] 27. Echo server: sockets
- [ ] 28. Poll server: many clients
- [ ] 29. ⭐ http-lite: a web server

## Phase 5: Capstones
- [ ] kvstore (a mini Redis)
- [ ] mymalloc
- [ ] minish 2.0
- [ ] tiny VM

## Phase 6: Go
- [ ] G1 basics · [ ] G2 wc · [ ] G3 worker pool
- [ ] G4 servers · [ ] G5 kvstore · [ ] G6 cgo

---

## What I've learned
(A line per lesson, added as I finish them.)
- **01 (2026-12-17):** `printf` shows text, `\n` starts a new line. One stray character (an extra `)`) stops the whole program from building, and the error gives the line number to look at.
- **02 (2026-12-17):** C has no `var`: every box says its kind, `int` for whole numbers and `double` for numbers with a dot. Each `%` gap needs the right box after it. Let the computer do the math (`*`, `/`) from the boxes. A box must be made (with its kind) before it is used.

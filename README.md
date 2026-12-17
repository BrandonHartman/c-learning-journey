# C Learning Journey

Learning systems programming in C from zero, one
small step at a time, then moving on to Go. Built
to be done from a phone.

- **Start here:** [`ROADMAP.md`](ROADMAP.md)
- **First lesson:** [`phase-1-basics/01-hello/README.md`](phase-1-basics/01-hello/README.md)

## How it works (on my phone)
1. Open a Claude Code session on this repo and say
   **"where was I?"**
2. Read the lesson. Each step has a 👉 task.
3. Type my code into the chat. Claude puts it in the
   file, compiles it, runs the tests and explains
   any errors.
4. Say **"hint"** if stuck, **"check"** when done.
5. Everything is saved to GitHub after each try.

Claude is a tutor here (`CLAUDE.md`): it won't give
me the answers unless I say "show me the solution".

## The path
- **Phase 1 · C basics (01–10):** printing,
  variables, functions, decisions, loops, arrays,
  text, structs, input. Boss: a gradebook.
- **Phase 2 · Pointers & memory (11–17):** pointers,
  the heap, growable arrays, linked lists, hash
  maps, bits. Boss: my own memory allocator.
- **Phase 3 · The OS (18–23):** files, processes,
  signals. Boss: my own shell.
- **Phase 4 · Concurrency & networks (24–29):**
  threads, locks, sockets. Boss: a web server.
- **Phase 5 · Capstones:** a mini Redis, my own
  malloc, a tiny virtual machine.
- **Phase 6 · Go:** rebuild earlier projects in Go.

## On a computer
Install gcc and make, clone the repo, `cd` into a
lesson and run `make test`.

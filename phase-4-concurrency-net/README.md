# Phase 4: Doing many things at once, and networks

Threads, locks, sockets. This is where C gets
genuinely hard, and where Go's design starts to
make complete sense.

Claude scaffolds each lesson when you reach it.

- **24 · parallel sum**: split work across threads.
- **25 · race lab**: break a counter with two
  threads, then fix it three ways.
- **26 · work queue**: a pool of worker threads.
- **27 · echo server**: your first network server;
  test it with `nc`.
- **28 · poll server**: one thread, many clients.
- **29 · http-lite**: a web server a real browser
  can visit. ⭐ Phase boss

**Go connection:** goroutines and channels replace
24–26 in about 20 lines. `net.Listen` plus
`go handle(conn)` is 27. Go's runtime does 28 for
you.

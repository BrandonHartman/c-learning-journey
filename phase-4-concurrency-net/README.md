# Phase 4 · Concurrency and networking

Threads, locks, sockets. This is where C gets genuinely hard — and where Go's design starts
to make complete sense.

> Scaffolded on demand: ask Claude *"scaffold exercise 15"*.

| #  | Project | You learn | Size |
|----|---------|-----------|------|
| 15 | **parallel sum** — split a big array across N pthreads | `pthread_create/join`, passing args via `void *`, speedup vs cores | small |
| 16 | **race lab** — a broken counter, then fix it 3 ways | data races, `-fsanitize=thread`, mutex, atomics (`<stdatomic.h>`) | small |
| 17 | **work queue** — a thread-safe bounded queue + worker pool | condition variables, producer/consumer, shutdown | medium |
| 18 | **echo server** — TCP server, one client at a time, then thread-per-client | `socket/bind/listen/accept`, byte order, `nc` for testing | medium |
| 19 | **poll server** — same server, single thread, many clients | `poll`/`epoll`, non-blocking I/O, per-connection buffers | **big** |
| 20 | **http-lite** — serve static files over HTTP/1.0 to a real browser | request parsing, headers, `sendfile`, path-traversal security | **big** |

**Go connection:** goroutines + channels replace 15–17 in ~20 lines. `net.Listen` +
`go handle(conn)` is 18. Go's runtime does 19 for you (it *is* an epoll loop under the hood).

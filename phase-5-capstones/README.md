# Phase 5 · Capstone projects

Multi-week projects that combine everything. Each one gets its own directory, its own
`Makefile`, multiple `.c` files and an integration test script. Pick any order.

| Project | Builds on | What it is |
|---------|-----------|------------|
| **kvstore** | 07 hash map, 19 poll server | A Redis-like in-memory key-value server: `SET/GET/DEL/EXPIRE` over TCP, append-only log for persistence, a CLI client |
| **mymalloc** | 08 arena | Your own `malloc/free/realloc` on top of `mmap`, with free lists and coalescing. `LD_PRELOAD` it under real programs like `ls` |
| **minish 2.0** | 13 minish | Job control (`&`, `fg`, `bg`, Ctrl-Z), quoting, env vars, history |
| **tiny VM** | 02 bits, 05 vec | A bytecode virtual machine + assembler for a toy stack language |

Each capstone ends with a short design write-up in `notes/` — what you'd do differently.

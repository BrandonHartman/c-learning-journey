# Phase 3 · Talking to the operating system

You stop calling the C library and start calling the **kernel** directly: file descriptors,
processes, signals. Everything here is POSIX — the same API Go's `os` and `syscall`
packages wrap.

> Exercises in this phase are scaffolded when you reach them: ask Claude
> *"scaffold exercise 09"* and you'll get a README, starter code and tests in the usual shape.

| #  | Project | You learn | Size |
|----|---------|-----------|------|
| 09 | **mycat** — `cat` using only `open/read/write/close` | file descriptors, `errno`/`perror`, buffers, short reads/writes | small |
| 10 | **mywc** — `wc -l -w -c` clone, reads stdin or files | `getopt`, streaming input of any size, reuse of 04's word logic | small |
| 11 | **myls** — list a directory with sizes and permissions | `opendir/readdir`, `stat`, bit masks from 02 (`S_IRUSR`…) | medium |
| 12 | **run** — run a command, report exit status and time | `fork`, `execvp`, `waitpid`, `clock_gettime` | small |
| 13 | **minish** — a tiny shell: commands, `cd`, `exit`, `|` pipes, `>` redirect | `pipe`, `dup2`, process groups, parsing with your vec + strings | **big** |
| 14 | **signals** — a program that cleans up on Ctrl-C and reloads on SIGHUP | `sigaction`, async-signal safety, `volatile sig_atomic_t` | small |

Tools you'll start using: `strace -f`, `ltrace`, `man 2 read` (section 2 = syscalls), `/proc/<pid>/`.

**Go connection:** `os.Open` → `open(2)`; `exec.Command` → `fork`+`exec`; `os/signal` →
`sigaction`. After minish, read the source of Go's `os/exec` — you'll recognise everything.

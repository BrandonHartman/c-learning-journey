# Phase 3: Talking to the operating system

You stop asking the C library for help and start
asking the **kernel** (the core of the operating
system) directly: files, processes, signals. Go's
`os` package is built on exactly these calls.

Claude scaffolds each lesson when you reach it
(say "start lesson 18").

- **18 · mycat**: print files using raw
  `open/read/write`. *File descriptors, errors.*
- **19 · mywc**: count lines, words and bytes, like
  `wc`. *Reading input of any size.*
- **20 · myls**: list a folder with sizes and
  permissions. *`stat`, bits from lesson 16.*
- **21 · run**: start another program and time it.
  *`fork`, `exec`, `wait`.*
- **22 · minish**: your own little shell, with
  pipes `|` and `>`. ⭐ Phase boss
- **23 · signals**: clean up when someone presses
  Ctrl-C. *`sigaction`.*

**Go connection:** `os.Open` is `open`,
`exec.Command` is `fork` + `exec`, `os/signal` is
`sigaction`.

# Lesson 09: Programs that take input

**Goal:** a program that greets whoever you name
when you start it.
**File you'll edit:** `hello.c`
**Time:** 3 mini-steps.

---

## The big idea: command-line arguments

When you start a program you can hand it words,
like `./hello Ada Linus`. C gives them to `main`:

```c
int main(int argc, char *argv[])
```

- `argc` (argument count): how many words,
  **including the program's own name**.
- `argv` (argument values): an array of texts.
  `argv[0]` is the program's name, `argv[1]` the
  first word you gave it, and so on.

For `./hello Ada Linus`:
```
 argc = 3
 argv[0] = "./hello"
 argv[1] = "Ada"
 argv[2] = "Linus"
```

(The `*` in `char *argv[]` is a **pointer**, Phase
2's big topic. For now, read `argv[i]` as "the i-th
word". You print a text with `%s`.)

To try it, tell Claude something like
"run it with Ada Linus".

---

## Step 1
👉 With no names given, it prints `Hello, systems!`

## Step 2
👉 With one name, `Ada`, it prints `Hello, Ada!`

## Step 3
👉 With several names, it greets each one on its
own line, in order.

---

## Peek under the hood (optional, ask Claude)
- "Show me the assembly for main." That's what the
  compiler turns your C into.
- "strace my program." Every program ends up asking
  the operating system to do the real work. Find
  the `write` that printing turns into.
- "What does `return 42` do to the shell?"

## When you're done
Say "check".

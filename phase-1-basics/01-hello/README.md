# Lesson 01: Hello, C

**Goal:** make your first C program print a message.
**File you'll edit:** `hello.c`
**Time:** 3 mini-steps, about 10 minutes each.

---

## The big idea: source code and compiling

A C program starts as a text file of instructions,
called **source code** (`hello.c`). The computer
can't run text. A **compiler** translates it into
a **program** the computer can run.

Think of a recipe written in English (source code)
being translated into robot instructions (the
program). If the recipe has a typo, the translator
stops and tells you where. That message is a
**compile error**, and it's your friend.

You don't run the compiler yourself: send your code
to Claude, who compiles it, runs it, and shows you
what happened.

---

## Step 1: Read the starter program

Here is `hello.c`, line by line:

```c
#include <stdio.h>
```
"Let me use the standard input/output tools."
`printf` (print) lives in there.

```c
int main(void) {
```
Every C program starts running at `main`. The
code between `{` and `}` is what it does.

```c
    printf("Hello, world!\n");
```
Prints the text between the quotes. `\n` means
"new line", like pressing Enter.
Each instruction ends with a `;`.

```c
    return 0;
}
```
"Finished, and everything went fine." (0 = success.)

👉 **Your task:** ask Claude to run it as it is.
Check the output matches what you expected.

## Step 2: Make it say something else

👉 **Your task:** change the program so it prints
exactly these two lines:

```
Hello, C!
I am learning systems programming.
```

The test is fussy: every letter, space, capital
and full stop has to match.

## Step 3: Break it on purpose

Errors are less scary once you've caused a few.

👉 **Your task:** delete one `;` from your program
and send it. Read the compile error with Claude:
which line does it point at, and why that line?
Then put the `;` back.

---

## When you're done
Say "check". Claude runs the test and saves your
work to GitHub.

## Bonus (optional)
- What happens if you leave the `\n` off the last line?
- Print a little box made of `+`, `-` and `|`.

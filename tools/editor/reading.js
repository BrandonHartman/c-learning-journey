/* Reading shown before each sidebar lesson's exercise. Plain text: blank line = new block, '## ' = heading, 4-space indent = code. */
window.READING=(()=>{const R_={};
R_['hello']=String.raw`## What a program is

A program is a list of steps for the computer.
You write them in C, in a text file.

A compiler turns your text into something
the computer can run.
(compiler = the translator)

## The smallest C program

    #include <stdio.h>

    int main(void) {
        printf("hi\n");
        return 0;
    }

Line by line:
- #include <stdio.h> brings in the tools
  for input and output. printf lives there.
- main is where every C program starts.
- The { } hold the steps of main.
- printf shows text on the screen.
- return 0 says "all went well".

## Text and new lines

Text goes in double quotes: "like this".
\n inside the quotes means "go to a new line".
Without it, the next text starts on the same line.

    printf("one");
    printf("two\n");

shows: onetwo

## Watch out

Every step ends with a semicolon ;
Forget one and the compiler complains,
often on the NEXT line. So look up one line too.

C cares about capitals. Printf is not printf.

## What the book says (K&R 1.1)

The book says the only way to learn a new
language is to write programs in it.
Its first program prints "hello, world".

It shows that C is built from functions,
like main, and that main calls other
functions, like printf, to do the work.

## What the C docs say

The docs call main the "program entry point".
Returning 0 from main means success.
In modern C, if main ends with no return,
it acts like return 0.`;

R_['vars']=String.raw`## Why variables

A variable is a named box that holds a value.
You can read the box, and put new values in it.

## Every box has a type

In C you say what kind of box it is, first:

    int count = 3;       // whole numbers
    double price = 2.5;  // numbers with a dot
    char letter = 'A';   // one character

The type never changes.
An int box can never hold text.

## Showing values with printf

printf has holes in its text, marked with %.
Each hole is filled by the next value.

    int apples = 4;
    printf("I have %d apples\n", apples);

- %d fills in an int
- %f fills in a double
- %.1f a double with 1 digit after the dot
- %c fills in a char

## Watch out

The hole must match the type.
%d with a double prints junk.

The number of holes must match the
number of values after the text.

## What the book says (K&R 1.2)

The book prints a table that turns
Fahrenheit into Celsius.
It shows that variables must be declared
before use, with their type.

It uses printf with widths, like %3d,
to line up the columns.

## What the C docs say

The docs list each % code for printf
and the type it expects.
A wrong match is "undefined behavior":
C makes no promise about what happens.`;

R_['average']=String.raw`## Math in C

C has the math signs you know:

    +   add       -   subtract
    *   times     /   divide

And one more:

    %   remainder: 7 % 3 is 1

## The int division trap

When both sides of / are ints,
C gives back an int.
The part after the dot is thrown away.

    9 / 4      is 2     (not 2.25)
    9 / 4.0    is 2.25
    9.0 / 4    is 2.25

If even ONE side is a double,
the answer is a double.

## Changing a type: a cast

You can tell C to treat a value as
another type. This is called a cast.

    int a = 9;
    double d = (double)a / 4;   // 2.25

## Watch out

The cast must happen BEFORE the divide.

    (double)(9 / 4)   is 2.0

The int divide already threw away the .25.

## What the book says (K&R 2.7)

When an operator has two different types,
C turns the "smaller" one into the "bigger"
one first. So int with double becomes
double with double.

The book calls these type conversions.

## What the C docs say

The docs call this the "usual arithmetic
conversions". Dividing two ints always
cuts toward zero: -7 / 2 is -3.`;

R_['kr-table']=String.raw`## Repeating with a for loop

A table has many rows that follow a rule.
A loop writes them for you.

    for (int n = 1; n <= 3; n = n + 1) {
        printf("%d\n", n * 10);
    }

shows 10, 20, 30.

The three parts in the ( ):
- where to start: n = 1
- keep going while: n <= 3
- after each round: n = n + 1

## Lining up columns

A number between % and the letter sets the width.

    printf("%4d|\n", 7);      //    7|
    printf("%6.2f|\n", 3.5);  //   3.50|

%4d: at least 4 wide, spaces on the left.
%6.2f: at least 6 wide, 2 digits after the dot.

## Watch out

A formula with only ints throws away fractions:

    9 / 5      is 1
    9.0 / 5    is 1.8

Put a .0 on one number to keep the fraction.

## What the book says (K&R 1.2 and 1.3)

The book's first real program prints a
Fahrenheit to Celsius table.
First with a while loop, then with a for loop.

It says: pick the loop that makes the code
clearest. The for loop keeps the start,
the test and the step all in one place.

## What the C docs say

A for loop can leave any of its three
parts empty. for (;;) loops forever.`;

R_['sumto']=String.raw`## Why loops

Loops repeat code without copying it.

## The for loop

    for (int i = 0; i < 3; i++) {
        printf("round %d\n", i);
    }

Rounds: i is 0, then 1, then 2.
Then i < 3 is false, so it stops.

i++ means "add 1 to i".

## Keeping a running total

A common pattern: start a box at 0,
then add to it each round.

    int stars = 0;
    for (int i = 0; i < 5; i++) {
        stars += 2;
    }
    // stars is 10

+= is short: stars += 2 means stars = stars + 2.

## The while loop

while repeats as long as a test is true.

    int n = 3;
    while (n > 0) {
        printf("%d\n", n);
        n--;
    }

shows 3, 2, 1.

## Watch out

Off by one: < and <= are different.
i < 5 runs 5 times from 0.
i <= 5 runs 6 times from 0.

If the test never becomes false,
the loop never ends.

## What the book says (K&R 1.3 and 3.5)

The book says for and while can do the
same jobs. Use for when there is a clear
start, test and step. Use while when there isn't.

## What the C docs say

The test is checked BEFORE each round.
So a while loop may run zero times.`;

R_['kr-ex1-5']=String.raw`## Magic numbers

A number in the middle of code, like 300,
doesn't say what it means.
These are called magic numbers.
And if it's used in many places,
changing it means hunting for each one.

## Naming them with #define

    #define MAX_PLAYERS 4

Before compiling, C swaps every
MAX_PLAYERS in your code for 4.

    for (int p = 1; p <= MAX_PLAYERS; p++)

Now the code says what it means.
Change the 4 in one place, and it's changed everywhere.

## Counting down

A for loop can go backwards too:

    for (int n = 10; n >= 0; n = n - 5)

gives 10, 5, 0.

## Watch out

A #define has no = and no ; at the end.

    #define MAX 4;     // wrong

That pastes "4;" everywhere, which breaks things.

## What the book says (K&R 1.4)

The book says magic numbers tell nothing
to someone reading the program later.
A #define line gives a number a name.

Names are written in CAPITALS by habit.
That tells them apart from variables.

## What the C docs say

#define is part of the "preprocessor":
a step that edits your text before
the real compile. It knows nothing
about C. It only swaps text.`;

R_['copy']=String.raw`## Input and output, one character at a time

getchar() reads the next character typed in.
putchar(c) writes one character out.

## The end of the input

When there is nothing left to read,
getchar() gives back a special value: EOF.
(EOF = "end of file")

## A reading loop

    int c = getchar();
    while (c != EOF) {
        // use c
        c = getchar();
    }

Read one. While it isn't the end,
use it, then read the next.

## Why c is an int

EOF must be different from every real character.
A char might not have room for it.
So c is an int, which is bigger.

## Watch out

In the book's short form, the ( ) matter:

    (c = getchar()) != EOF

First store the character in c,
then compare. Without the inner ( ),
c would get the result of the compare,
which is just 1 or 0.

## What the book says (K&R 1.5)

The book says text input is just a stream
of characters, split into lines by '\n'.

It writes the copy program twice:
first long, then short. The short form
puts the read and the test together.

## What the C docs say

getchar is the same as getc(stdin).
stdin is the input every program gets.`;

R_['kr-ex1-8']=String.raw`## Characters are small numbers

A character in single quotes is a number:

    'A'    is 65
    ' '    is 32  (a blank)
    '\n'   is 10  (a new line)
    '\t'   is 9   (a tab)

So you can compare them with ==.

## Counting things

Keep one counter per thing you count.
Start each at 0. Add 1 when you see one.

    int dots = 0;
    if (c == '.') {
        ++dots;
    }

++dots adds 1 to dots.

## Several checks in a row

    if (c == 'a') {
        ...
    } else if (c == 'b') {
        ...
    }

C checks from the top.
It runs the first one that is true.

## Watch out

'a' and "a" are different.
Single quotes: one character (a number).
Double quotes: a string of text.

= puts a value in a box.
== asks "are these equal?"
if (c = ' ') is a common bug.

## What the book says (K&R 1.5)

The book counts lines by counting '\n'.
It explains that a character in single quotes
is just another way to write a small number.

## What the C docs say

The docs call 'x' a "character constant".
Its type is actually int.
Escapes like \n and \t stand for characters
that are hard to type.`;
R_['kr-ex1-9']=String.raw`## Remembering what came before

Sometimes what you do with a character
depends on the one before it.

So keep the last one in a box:

    int last = 0;
    // in the loop, after using c:
    last = c;

Next round, last holds the one before.

## A small example

Count how many times a letter is doubled,
like the "ll" in "hello":

    if (c == last) {
        ++doubles;
    }
    last = c;

## Not equal

!= means "is not equal".

    if (c != '.')   // c is anything but a dot

## Watch out

Update last at the end of each round,
AFTER you used it.
Do it too early and last equals c.

Start last at a value that can't
match, like 0.

## What the book says (K&R 1.5)

The book's input programs make small
decisions one character at a time.
This exercise is the first one where
the decision needs memory of the past.

## What the C docs say

!= and == give back 1 for true
and 0 for false. if runs when the
value is not 0.`;

R_['kr-ex1-12']=String.raw`## Words in a stream of characters

Input is only characters.
"Words" are something you work out.
A word is a run of characters
that aren't blanks, tabs or new lines.

## Being IN or OUT

The book keeps one box that says
where you are right now:

    #define IN  1
    #define OUT 0
    int state = OUT;

- OUT: between words
- IN: inside a word

Each new character can flip the state.
The moment it flips is where a word
starts or ends.

## Or: ||

|| means "or". The test is true if
either side is true.

    if (c == ',' || c == ';')

## Watch out

Two blanks in a row should not
end the same word twice.
Do something only when the state CHANGES.

## What the book says (K&R 1.5.4)

The book counts lines, words and characters.
It uses the IN/OUT state to count each
word once, at the moment it starts.

It also says: && and || are checked
left to right, and stop as soon as the
answer is known.

## What the C docs say

The docs call this "short-circuit" checking.
In a || b, if a is true, b is never looked at.`;

R_['kr-ex1-13']=String.raw`## A row of counters

Say you want to count each digit 0 to 9.
That's 10 counters.
An array makes them all at once:

    int ndigit[10];

Boxes ndigit[0] to ndigit[9].

## Start them at 0

A local array starts full of junk.
Zero it with a loop first:

    for (int i = 0; i < 10; i++) {
        ndigit[i] = 0;
    }

## Picking the right box

The trick of arrays: the index can be
worked out while the program runs.

    ++ndigit[c - '0'];

If c is '7', then c - '0' is 7.
So box 7 goes up by 1.

## Drawing a bar

A loop inside a loop: the outer one
goes over rows, the inner one draws.

    for (int k = 0; k < 3; k++) {
        putchar('#');
    }

## Watch out

An array of 10 has boxes 0 to 9.
There is no box 10.

## What the book says (K&R 1.6)

This is where the book meets arrays.
It counts digits, white space and
all other characters, with ndigit[10]
instead of ten separate counters.

## What the C docs say

Array boxes sit side by side in memory.
C does not check that an index is in range.`;

R_['kr-ex1-15']=String.raw`## Why functions

A function wraps a job in a name.
Write it once, use it many times.

    int triple(int n) {
        return n * 3;
    }

    printf("%d\n", triple(5));   // 15

## The parts

    int triple(int n)

- int: the type it gives back
- triple: its name
- (int n): what goes in, a parameter

return hands the answer back
and ends the function.

## Copies, not the real thing

A function gets COPIES of the values
you pass in. Changing n inside triple
changes nothing outside.

## Watch out

Declare a function before you use it,
or put it above main.
Otherwise C doesn't know it yet.

A function that returns double must
do the math in doubles too.

## What the book says (K&R 1.7 and 1.8)

The book writes power(base, n) as its first function.
It says a function is a handy way to hide
the details of a job. Once it works,
you can forget how it works.

Section 1.8 explains "call by value":
the function gets copies.

## What the C docs say

The docs call the line with the name and
the ( ) the "function declaration".
A declaration without the body, ending
in ;, is called a "prototype".`;

R_['strlen']=String.raw`## Text is an array of chars

C has no special "text" type.
A string is an array of characters,
with an end mark: '\0'.

    char word[] = "cat";

In memory:

    | c | a | t | \0 |

## The end mark

'\0' is the number 0.
It's how C knows where the text stops.
Functions like printf walk the chars
until they reach it.

## Walking a string

    int i = 0;
    while (word[i] != '\0') {
        putchar(word[i]);
        i++;
    }

prints each letter.

## Watch out

"cat" takes 4 boxes, not 3.
The '\0' needs room too.

If a string has no '\0', code that walks it
never stops. It reads past the end.

## What the book says (K&R 1.9 and 5.5)

The book reads lines into a char array
and keeps the longest one.
It explains that "hello\n" is stored with
a '\0' added at the end.

Section 5.5 writes strlen again with pointers.

## What the C docs say

strlen in <string.h> counts characters
before the '\0'. It does not count the '\0'.`;

R_['kr-reverse']=String.raw`## Changing a string in place

A char array can be changed box by box:

    char w[] = "cat";
    w[0] = 'b';      // now "bat"

## Two positions

Many string jobs use two indexes:
one from the left, one from the right.
They move toward each other.

    int left = 0;
    int right = 4;
    while (left < right) {
        // work with w[left] and w[right]
        left++;
        right--;
    }

## Swapping two boxes

To swap, you need a spare box,
like swapping two cups of juice
with a third cup.

    char tmp = a;
    a = b;
    b = tmp;

## Watch out

The last real letter is at length - 1.
At length is the '\0'.
Don't move the '\0'.

## What the book says (K&R 1.9)

The book's exercise asks for a reverse
function, and then a program that reverses
each line of input.

## What the C docs say

A string written in the code like "cat"
can't be changed. Copy it into a
char array first, as char w[] = "cat"; does.`;

R_['extern']=String.raw`## Where a variable lives

A variable made inside a function belongs
to that function.
It's made when the function starts,
and is gone when it ends.

## Variables outside all functions

A variable made outside every function
is "external" (also called global).
Every function in the file can use it.
It lives as long as the program runs.

    int score = 0;

    void add_point(void) {
        score++;
    }

## Good and bad

Good: functions can share data
without passing it around.

Bad: any function can change it.
When it has a wrong value, it's hard
to find out who changed it.

## Watch out

Dividing two ints gives an int.
Cast one to double when you need the fraction.

Dividing by 0 is an error. Check first.

## What the book says (K&R 1.10)

The book rewrites its longest-line program
with external variables.
It then warns: relying too much on them
makes programs hard to change.

## What the C docs say

External variables start at 0 if you
don't give a value. Local ones start with junk.`;
R_['kr-ex2-1']=String.raw`## Bits

Inside the computer, every value is bits:
little switches that are 0 or 1.

A char is 8 bits. 8 bits can make
256 different patterns.

## Signed and unsigned

unsigned char: no minus numbers.
0 to 255.

signed char: half below zero.
-128 to 127.

## Bit tools

    ~x       flip every bit
    x >> 1   slide bits right by one
             (like dividing by 2)

~0 is "all bits on".

## Watch out

Mixing signed and unsigned can surprise you.
-1 as an unsigned char is 255.
Same bits, different meaning.

## What the book says (K&R 2.2)

The book lists the basic types:
char, int, float and double.
short and long change the size of an int.
signed and unsigned say if minus numbers are allowed.

It says the exact sizes depend on the machine,
and <limits.h> tells you the limits.

## What the C docs say

A char is always 1 byte.
CHAR_BIT says how many bits a byte has.
It's 8 on almost every machine today.`;

R_['leap']=String.raw`## The remainder: %

% gives what's left over after dividing.

    10 % 3   is 1
    12 % 4   is 0

If x % n is 0, then n divides x evenly.

## And, or, not

    &&   and: both must be true
    ||   or: at least one is true
    !    not: flips true and false

    if (age >= 13 && age <= 19)
        // a teenager

## Order matters

&& is worked out before ||.

    a || b && c    means   a || (b && c)

When in doubt, add ( ).
They make your meaning clear.

## True and false are numbers

A test gives back 1 (true) or 0 (false).
So you can return a test directly:

    int is_even(int n) {
        return n % 2 == 0;
    }

## What the book says (K&R 2.5 and 2.6)

The book's example is exactly the leap year rule.
It shows % for the remainder,
and that && and || stop early
once the answer is known.

## What the C docs say

% only works on whole numbers.
For doubles, use fmod from <math.h>.`;

R_['atoi']=String.raw`## Text is not a number

"42" is two characters: '4' and '2'.
To do math, you must turn them
into the number 42.

## A digit's value

The digit characters sit in order:
'0', '1', '2' ... '9'.

So subtracting '0' gives the value:

    '7' - '0'   is 7

## Building a number

Each new digit shifts the old ones left.
Like writing on a calculator:

    press 4:   4
    press 2:   4 * 10 + 2 = 42
    press 9:   42 * 10 + 9 = 429

## Is it a digit?

    if (c >= '0' && c <= '9')

## Watch out

Stop at the first char that isn't a digit.
Don't forget to start the number at 0.

## What the book says (K&R 2.7)

The book writes atoi here to show
type conversions: a char used in math
is just a small int.

It improves atoi later (section 3.5)
to skip blanks and handle a sign.

## What the C docs say

The real atoi is in <stdlib.h>.
It can't report errors, so modern
code often uses strtol instead.`;

R_['shout']=String.raw`## Letters are numbers

Every letter has a number code.

    'A' is 65    'a' is 97
    'B' is 66    'b' is 98

Capitals and small letters are
always the same distance apart: 32.

## Is it a small letter?

    if (c >= 'a' && c <= 'z')

## Changing a char in a string

    char w[] = "dog";
    w[0] = w[0] - 32;   // "Dog"

## Safer: <ctype.h>

    #include <ctype.h>
    toupper('d')    // 'D'
    isdigit('5')    // true

These handle the details for you.

## Watch out

Only change small letters.
'!' - 32 is a different symbol, not a capital.

char w[] = "hey";  can be changed.
char *w = "hey";   must NOT be changed.

## What the book says (K&R 2.7 and B.2)

The book writes a lower function by hand,
then points to <ctype.h>,
which works on any character set.

## What the C docs say

toupper gives back the char unchanged
if it has no capital form.`;

R_['kr-htoi']=String.raw`## Other number bases

We count in base 10: ten digits, 0 to 9.

Base 16 (hexadecimal, or "hex")
has sixteen digits:
0 1 2 3 4 5 6 7 8 9 a b c d e f
a is 10 and f is 15.

## Reading a hex number

Each place is worth 16 times the one
to its right.

    "2a"  is  2 * 16 + 10  =  42

Same idea as base 10, but times 16.

## Why hex?

One hex digit is exactly 4 bits.
So hex is a short way to write bits.

    0xff  is  1111 1111

## Watch out

Letters can be small or capital: 'a' or 'A'.
Handle both.

A "0x" at the start just says "this is hex".

## What the book says (K&R 2.7)

The book shows that chars can be
used in math, like c - '0'.
This exercise uses that same trick for
the letters a to f.

## What the C docs say

In C code you can write hex numbers
directly: 0x2a is 42.
printf("%x", 42) prints 2a.`;

R_['kr-squeeze']=String.raw`## Removing chars from a string

You can't really delete a box from an array.
Instead, you copy the chars you keep
to the front, and end with '\0'.

## Two positions

One position reads. One position writes.

    read:   every char, one by one
    write:  only moves when you keep one

The write position is always
at or behind the read one, so it's safe.

## ++ before or after

    k++   use k, then add 1
    ++k   add 1, then use k

    s[k++] = c;

puts c at s[k], then moves k on.

## Watch out

Put a '\0' after the last kept char.
Otherwise the old text still shows.

## What the book says (K&R 2.8)

The book shows squeeze(s, c),
which removes one char from s.
Its exercise asks for a version
that removes any char found in a second string.

It explains that x++ and ++x do the same
thing alone on a line, but differ inside
a bigger expression.

## What the C docs say

Changing a variable twice in one
expression, like i = i++, has no
defined result. Avoid it.`;

R_['kr-any']=String.raw`## Searching in a string

To find something, walk the string
and stop when you find it.

    for (int i = 0; s[i] != '\0'; i++) {
        if (s[i] == '!') {
            return i;
        }
    }
    return -1;

## A loop inside a loop

To check if a char is in ANOTHER string,
walk that one too:

    outer: each char in the first string
      inner: each char in the second

## -1 means "not found"

Positions start at 0.
So -1 can never be a real position.
That makes it a safe "nothing" answer.

## Watch out

Return the FIRST match.
Returning early, at once, does that for you.

## What the book says (K&R 2.8)

This exercise follows squeeze.
The book says the library has a function
that does the same job: strpbrk.

## What the C docs say

strpbrk gives back a pointer to the match,
or NULL if there isn't one.
strchr finds one char in a string.`;

R_['kr-invert']=String.raw`## Bits have positions

Bits are numbered from the right, from 0.

    value 13:   1 1 0 1
    position:   3 2 1 0

## A mask

A mask is a pattern of bits you use
to pick out other bits.

    ~0         all bits on
    ~0 << 3    on, but the last 3 off
    ~(~0 << 3) only the last 3 on: 111

## The three bit tools

    x & mask   keep only the mask's bits
    x | mask   turn the mask's bits on
    x ^ mask   flip the mask's bits

^ is "exclusive or" (xor):
1 ^ 1 is 0, 1 ^ 0 is 1.

## Sliding the mask

<< moves the mask left, to the place you need:

    (1 << 4)   only bit 4 is on

## Watch out

Use unsigned numbers for bit work.
Shifting a negative number can do
surprising things.

## What the book says (K&R 2.9)

The book writes getbits(x, p, n),
which pulls out n bits ending at position p.
The exercises then ask for setbits,
invert and rightrot.

## What the C docs say

Shifting by as many bits as the type has,
or more, has no defined result.`;

R_['kr-bitcount']=String.raw`## Counting 1-bits

Every number is a row of bits.

    5   is   101    (two 1-bits)
    8   is  1000    (one 1-bit)

## A neat trick

x & (x - 1) turns off the rightmost 1-bit.

    12        is 1100
    12 - 1    is 1011
    12 & 11   is 1000

Each time, one 1-bit is gone.

## Short forms

    x &= y    means   x = x & y
    x += 2    means   x = x + 2

C has these for most operators.
The book calls them assignment operators.

## Watch out

This trick wants a number that isn't negative.
Use unsigned.

## What the book says (K&R 2.10)

The book's bitcount shifts x right
one bit at a time and checks the last bit.
The exercise asks for a faster version,
using the x & (x - 1) trick.

## What the C docs say

Short forms like x += y only work out
x once. That matters when x is
something complex, like a[i++].`;

R_['kr-lower']=String.raw`## A one-line if

C has a short way to pick between two values:

    test ? if_yes : if_no

Example:

    int bigger = (a > b) ? a : b;

Read it as: is a bigger than b?
If yes, a. If not, b.

## It gives back a value

Unlike if, it can go inside other code:

    printf("%d cat%s\n", n, n == 1 ? "" : "s");

## The gap between capitals and small letters

    'a' - 'A'   is 32

So a capital plus that gap gives the
small letter. No need to remember 32.

## Watch out

Use ? : for small choices.
Long ones get hard to read. Use if then.

## What the book says (K&R 2.11)

The book calls it the conditional expression.
It shows a loop that prints an array,
10 numbers per line, and uses ?: to pick
between a space and a new line.

## What the C docs say

Only one of the two sides is worked out:
the one that gets picked.`;
R_['grade']=String.raw`## Making choices

if runs code only when a test is true.

    if (temp > 30) {
        printf("hot\n");
    }

## else if and else

    if (temp > 30) {
        printf("hot\n");
    } else if (temp > 15) {
        printf("nice\n");
    } else {
        printf("cold\n");
    }

C checks from the top.
It runs the FIRST one that is true,
and skips the rest.

## Order matters

Put the strictest test first.
If "temp > 15" came first, 35 would say "nice".

## Comparing

    >  <  >=  <=   bigger, smaller...
    ==             equal
    !=             not equal

## Returning text

A function can give back text:

    const char *size(int n) {
        if (n > 100) return "big";
        return "small";
    }

## What the book says (K&R 3.2 and 3.3)

The book says a chain of else if is the
usual way to pick one of many choices.
The last else catches "none of the above".

## What the C docs say

An else belongs to the nearest if
that has no else yet. Use { } to make
it clear.`;

R_['kr-binsearch']=String.raw`## Finding fast in a sorted list

Guess a number from 1 to 100.
"Higher" or "lower" each time.
Smart guess: always the middle.
Each guess throws away half.

## Binary search

On a SORTED array:
- look at the middle box
- too big? search the left half
- too small? search the right half
- equal? found it

## How fast?

    100 items          about 7 looks
    1,000,000 items    about 20 looks

A plain loop could look at every box.

## Keeping track of the range

Two numbers mark the part still to search:
low and high. Each step moves one of them
past the middle.

## Watch out

The array MUST be sorted first.

Stop when low passes high.
Then the item isn't there.

## What the book says (K&R 3.3)

The book uses binary search as its
else-if example, with three ways out:
less, more or equal.

The exercise asks: can you do it with
only one test inside the loop?

## What the C docs say

<stdlib.h> has bsearch, which searches
any sorted array.`;

R_['lightname']=String.raw`## Naming a set of choices

Some values are one of a few choices:
days of the week, colors, directions.

An enum gives each choice a name:

    typedef enum { NORTH, EAST, SOUTH, WEST } Dir;

NORTH is 0, EAST is 1, and so on.

## switch: pick by value

    switch (d) {
        case NORTH:
            printf("up\n");
            break;
        case SOUTH:
            printf("down\n");
            break;
        default:
            printf("sideways\n");
    }

default catches every other value.

## Watch out

Without break or return,
C keeps going into the next case.
This is called "falling through".
Forgetting break is a famous bug.

## What the book says (K&R 3.4 and 2.3)

The book says switch tests a value
against several constant values.
It counts digits, white space and others
with one switch.

Section 2.3 shows enum as a way to give
names to a list of numbers.

## What the C docs say

case values must be constants,
known when you compile.
You can't use a variable as a case.`;

R_['nextlight']=String.raw`## Enums are numbers

Under the names, an enum is an int.

    typedef enum { SMALL, MEDIUM, LARGE } Size;

SMALL is 0, MEDIUM is 1, LARGE is 2.

## Going in a circle

Some choices loop around:
the last one leads back to the first.

A switch is a clear way to say
"this one leads to that one".

## Printing an enum

printf only sees the number:

    printf("%d\n", MEDIUM);   // 1

To show the name, you need a function
that turns each value into text.

## Watch out

Don't rely on adding 1 to an enum
unless the order is really fixed.
A switch is safer and clearer.

## What the book says (K&R 2.3 and A.8.4)

The book says enums are a handy way
to tie names to values, and a good
alternative to #define for lists.

## What the C docs say

You can set your own values:

    enum { OK = 200, MISSING = 404 };

Many compilers warn if a switch
on an enum forgets a case.`;

R_['kr-escape']=String.raw`## Hidden characters

Some characters don't show when printed:
new lines and tabs.
To SEE them, you can write them
as two visible characters instead:
a backslash and a letter.

## The backslash

In C code, a single backslash char
is written '\\'.
The first \ says "a special one follows".

## switch on a character

    switch (c) {
        case 'y':
            printf("yes\n");
            break;
        case 'n':
            printf("no\n");
            break;
        default:
            printf("what?\n");
            break;
    }

## Copying while changing

Like squeeze, use two positions:
one reads, one writes.
Here the write side can move by 2
for one char read.

## Watch out

The output may be longer than the input.
Make sure there's room.

End with '\0'.

## What the book says (K&R 3.4)

The book says falling through cases
is useful when several cases share code,
but should be commented when used.

## What the C docs say

The docs list all escapes:
\n new line, \t tab, \\ backslash,
\' and \" for quotes, \0 for the end mark.`;

R_['kr-expand']=String.raw`## Shorthand

People write a-z to mean
"every letter from a to z".
A program can expand that.

## Letters in a row

Letters and digits sit in order.
So a loop can walk from one to another:

    for (char c = 'p'; c <= 't'; c++) {
        putchar(c);
    }

prints pqrst.

## Looking ahead and behind

To decide what a - means,
look at the chars on each side of it:

    s[i - 1]   the one before
    s[i + 1]   the one after

## Watch out

Check that a neighbour exists before
reading it. At the start, i - 1
is outside the string.

A - at the very start or end
has no partner. Copy it as is.

## What the book says (K&R 3.5)

The book covers for and while loops,
and the comma operator, which lets
a for loop handle two variables.

Its examples are the shell sort
and a reverse function.

## What the C docs say

Only letters a-z and A-Z are in order
on every machine you'll use,
plus the digits 0-9, which C promises.`;

R_['digits']=String.raw`## The do-while loop

A while loop checks first, then runs.
It may run zero times.

A do-while runs first, then checks.
It always runs at least once.

    do {
        printf("menu\n");
        choice = read_choice();
    } while (choice != 0);

## Dropping digits

Dividing an int by 10 drops its last digit:

    1234 / 10   is 123
    1234 % 10   is 4 (the last digit)

## Functions again

    int last_digit(int n) {
        return n % 10;
    }

A function can have its own loop inside.

## Watch out

0 has one digit, not zero.
That's where do-while helps.

The ; after while ( ) in a do-while is needed.

## What the book says (K&R 3.6)

The book says do-while is used much less
than while and for, but is right when
the body must run at least once.
Its example is itoa, number to text.

## What the C docs say

The test of a do-while is checked
after each round, including the first.`;

R_['kr-itob']=String.raw`## Number to text

Turning 123 into "123" is the reverse
of atoi. Peel off digits from the right:

    123 % 10   is 3    then 123 / 10 is 12
    12 % 10    is 2    then 12 / 10 is 1
    1 % 10     is 1    then 1 / 10 is 0, stop

The digits come out backwards: 3, 2, 1.
So reverse at the end.

## A digit as a char

    3 + '0'   is '3'

## Other bases

Base 2 uses only 0 and 1.
Base 16 uses 0-9 and a-f.
Same peeling, but with % b and / b.

## Watch out

Handle minus numbers: remember the sign,
work with the positive number,
add '-' at the end before reversing.

End the text with '\0'.

## What the book says (K&R 3.6)

The book's itoa uses do-while,
because even 0 must make one digit.
The exercise asks for itob, any base,
and asks why the most negative number
breaks itoa.

## What the C docs say

An int has one more negative value than
positive. So -n can overflow for the
smallest int.`;

R_['trim']=String.raw`## Leaving a loop early

break jumps out of a loop right away.

    for (int i = 0; i < 100; i++) {
        if (a[i] == 0) {
            break;    // stop at the first 0
        }
    }

## Skipping a round

continue jumps to the next round.

    for (int i = 0; i < n; i++) {
        if (a[i] < 0) {
            continue;   // skip minus numbers
        }
        total += a[i];
    }

## Walking backwards

A loop can count down:

    for (int i = n - 1; i >= 0; i--)

## Cutting a string short

Put '\0' earlier, and the string ends there.

    char w[] = "hello";
    w[2] = '\0';      // now "he"

## Watch out

An empty string has no last char.
Make sure your loop handles it.

## What the book says (K&R 3.7)

The book's example is trim:
remove blanks from the end of a line.
It uses break to stop at the last
real character.

## What the C docs say

break only leaves the innermost loop
(or switch) it is in.`;
R_['kr-strrindex']=String.raw`## Small functions, each doing one job

Chapter 4 is about splitting a program
into small functions.
Each one is easy to read and test.

## Finding text inside text

To find a word in a sentence:
try each start position,
and check if the word matches there.

    "a cat"  looking for "cat"
     try 0:  'a' vs 'c', no
     try 1:  ' ' vs 'c', no
     try 2:  c a t matches!

That's a loop inside a loop.

## The rightmost match

To find the LAST match, don't stop
at the first one. Keep going,
and remember the newest match.

## Watch out

Near the end, the word may not fit.
Don't read past the '\0'.

## What the book says (K&R 4.1)

The book builds a tiny "grep":
print each line that has a pattern.
It splits it into getline, strindex
and main. Each piece is simple.

It says: a program is easier to change
when it's made of small, clear pieces.

## What the C docs say

strstr in <string.h> finds the first
place one string appears in another.`;

R_['atof']=String.raw`## Functions can return any type

So far most functions gave back int.
A function can give back a double too:

    double half(int n) {
        return n / 2.0;
    }

## Numbers with a dot

To read "3.25" as a number:
- read the digits as usual: 325
- count digits after the dot: 2
- divide by 10 that many times: 3.25

## A sign

A '-' at the start means minus.
Remember it in a box: 1 or -1.
Multiply at the end.

## Watch out

Use double for the value, not int.
Otherwise the fraction is lost.

## What the book says (K&R 4.2)

The book writes atof, text to double.
It warns: a function must be declared
before it's called, or old C assumed
it returned int, giving nonsense.

## What the C docs say

The real atof is in <stdlib.h>.
strtod does the same, and also tells
you where the number ended.`;

R_['rpn']=String.raw`## A stack

A stack is a pile of plates.
You put on the top (push).
You take from the top (pop).
Last in, first out.

## Reverse Polish

Normal math: 3 + 4
Reverse Polish: 3 4 +

Numbers first, then the operator.
No ( ) are ever needed.

    2 3 4 * +    means   2 + (3 * 4)

## Running it with a stack

Read left to right:
- a number: push it
- an operator: pop two, do the math,
  push the answer

At the end, the answer is the only
thing left on the stack.

## Watch out

For - and /, order matters.
The first one you pop is the RIGHT side.

    5 2 -    is 5 - 2, so pop 2 first

## What the book says (K&R 4.3)

The book builds this calculator over
several sections. push and pop share the
stack through external variables,
so main doesn't have to know about it.

## What the C docs say

External variables are shared by every
function in the file. The keyword static
can hide them from other files.`;

R_['static']=String.raw`## Normal local variables

A variable inside a function is made
fresh each call, and thrown away at the end.

    void f(void) {
        int n = 0;
        n++;
        printf("%d\n", n);   // always 1
    }

## static local variables

Add static, and the box is made ONCE.
It keeps its value between calls.

    void g(void) {
        static int calls = 0;
        calls++;
        printf("%d\n", calls);  // 1, 2, 3...
    }

The = 0 happens only the first time.

## Two meanings

static inside a function:
"keep this between calls".

static outside functions:
"only this file can see this name".

## Watch out

A static local is shared by every call.
That can surprise you later.

## What the book says (K&R 4.6)

The book uses static to hide the
calculator's stack from the rest of
the program. It also shows static
locals that keep their value.

## What the C docs say

static variables start at 0
if you don't give a value.`;

R_['kr-ex4-13']=String.raw`## A function that calls itself

That's recursion.
Each call does a small part,
and hands a smaller job to the next call.

## Two rules

1. A smaller job each time.
2. A point where it stops (the base case).

Without the stop, it never ends.

## Counting down

    void countdown(int n) {
        if (n == 0) {
            return;          // stop
        }
        printf("%d\n", n);
        countdown(n - 1);    // smaller job
    }

## Each call has its own boxes

Every call gets its own copy of n.
They sit in a pile (the stack) until
each call is done.

## Watch out

Too deep a pile runs out of room.
That's a "stack overflow".

## What the book says (K&R 4.10)

The book prints a number with recursion,
then shows quicksort: split the array
around a middle value, then sort each
side the same way.

It says recursion is often shorter
and easier to read than a loop.

## What the C docs say

There's no limit on depth in the language,
but every machine has a limit on stack size.`;

R_['macros']=String.raw`## #define with inputs

A #define can take values in ( ):

    #define DOUBLE(x) ((x) * 2)

DOUBLE(5) becomes ((5) * 2).

## It's only text swapping

The preprocessor pastes text.
It doesn't understand math.

    #define BAD(x) x * 2
    BAD(1 + 1)   becomes   1 + 1 * 2   which is 3

That's why the good version has ( )
around each x, and around the whole thing.

## Watch out

An input can be pasted twice:

    #define TWICE(x) ((x) + (x))
    TWICE(i++)   adds 1 to i TWICE

A function doesn't have this problem.

## Where macros help

- short, fast helpers
- names for constants
- #include pastes in a whole file
- #if and #ifdef leave code in or out

## What the book says (K&R 4.11)

The book covers #include, #define with
arguments, and conditional code.
It shows the SQUARE trap and warns
about inputs that are worked out twice.

## What the C docs say

Since C99, small "inline" functions
are often a safer choice than macros.`;
R_['addten']=String.raw`## Every box has an address

Memory is a long street of boxes.
Each box has a house number: its address.

## A pointer holds an address

    int x = 5;
    int *p = &x;

- &x means "the address of x"
- int *p means "p holds the address of an int"

Now p points at x.

## Going to the address

*p means "the box p points at".

    *p = 9;     // x is now 9
    printf("%d\n", *p);   // 9

## Why bother?

A function gets copies of its inputs.
It can't change your variables...
unless you give it their address.

    void reset(int *n) {
        *n = 0;
    }
    reset(&score);   // score is now 0

## Watch out

int *p alone points nowhere useful.
Using *p before setting p can crash.

NULL means "points to nothing".

## What the book says (K&R 5.1)

The book says a pointer is a variable
that holds the address of another variable.
& gives the address. * follows it.

It says pointers and arrays are closely
linked, which the next sections show.

## What the C docs say

Following a NULL pointer, or one that
was never set, has no defined result.
Often the program crashes.`;

R_['swap']=String.raw`## Functions get copies

    void wrong(int a) {
        a = 100;
    }

Calling wrong(x) changes the copy.
x outside stays the same.

## Passing addresses

To let a function change your variables,
pass their addresses:

    void set_both(int *a, int *b) {
        *a = 1;
        *b = 2;
    }

    set_both(&x, &y);

## Swapping needs a spare

Like swapping the drinks in two glasses,
you need a third glass.

Hold one value in a spare box,
then move the values around.

## Watch out

Write *a, not a, to reach the value.
a = b changes which address a holds,
not the values.

## What the book says (K&R 5.2)

The book shows exactly this:
swap(a, b) can't work, but swap(&a, &b) can.

It says pointer inputs let a function
change things in the caller, and also
"return" more than one value.

## What the C docs say

All C function inputs are passed by
value. Passing a pointer is still by
value: the address is copied.`;

R_['arrays']=String.raw`## Arrays and pointers

An array is a row of boxes side by side.

    int nums[3] = {4, 8, 15};

The name nums, used in code, acts like
the address of the first box.

## Moving along with a pointer

    int *p = nums;    // points at nums[0]
    p + 1             // address of nums[1]
    *(p + 2)          // 15

+ 1 moves one whole BOX, not one byte.

So nums[i] and *(nums + i) mean the same.

## Passing an array to a function

The function gets the address of
the first box. That's all.
So it can't know the length.
Pass the length too.

    void show(int *a, int len)

## Watch out

C never checks if you're inside the array.
nums[10] on a 3-box array reads junk.

sizeof on the pointer inside a function
does NOT give the array's size.

## What the book says (K&R 5.3 and 5.4)

The book says any work done with
array indexes can also be done with
pointers. It shows strlen written both ways.

Section 5.4 explains pointer math:
adding, subtracting and comparing.

## What the C docs say

Pointer math only makes sense inside one
array, or one box past its end.`;

R_['kr-strcat']=String.raw`## Walking a string with a pointer

Instead of s[i], move a pointer along:

    char *p = word;
    while (*p != '\0') {
        putchar(*p);
        p++;
    }

p++ moves to the next char.

## Copying text

To copy one string into another,
copy chars one by one,
including the '\0' at the end.

## Joining text

Joining means: find the end of the first,
then copy the second there.

## The short form

The book squeezes a copy into one line:

    while ((*s++ = *t++))
        ;

Copy a char, move both, stop after '\0'.
Read it slowly.

## Watch out

The first string's array must have room
for both. C won't check.
Writing past the end is a buffer overflow.

## What the book says (K&R 5.5)

The book rewrites strcpy and strcmp
with pointers, getting shorter each time.
It says the short forms are hard at first,
but common in real C code.

## What the C docs say

strcat assumes the target has room.
strncat lets you set a limit.`;

R_['kr-strend']=String.raw`## Jumping to a spot

A pointer can jump forward by a number:

    char *p = s + 3;    // points at s[3]

## Comparing two strings

Walk two pointers side by side.
If any chars differ, they're not equal.

    while (*a != '\0' && *a == *b) {
        a++;
        b++;
    }

## Lengths first

To check the end of a string,
you need both lengths.
If the part is longer than the whole,
it can't be at the end.

## Watch out

Don't jump to a spot before the start.
Check the lengths first.

## What the book says (K&R 5.5)

The book shows character pointers:
char *p = "text" points at text that
must not change.
char a[] = "text" is your own copy.

It writes strcmp with pointers:
it gives 0 when two strings are the same.

## What the C docs say

strcmp gives back less than 0, 0, or more
than 0, like ordering words in a dictionary.`;

R_['ptrptr']=String.raw`## A pointer to a pointer

A pointer is a box too, with its own address.
So you can point at a pointer.

    int x = 5;
    int *p = &x;
    int **pp = &p;

- *pp is p
- **pp is x

## Why?

To change an int, a function needs int *.
To change a POINTER, it needs int **.

    void point_at_x(int **out) {
        *out = &x;     // changes the caller's pointer
    }

## Reading types right to left

    int **pp

"pp is a pointer to a pointer to an int".

## Memory that lasts

malloc gives memory that stays after
the function ends. Handing its address back
through an ** is a common pattern.

## Watch out

Count the *s. One too many or too few
is a common mistake. The compiler often warns.

## What the book says (K&R 5.6)

The book sorts lines of text by sorting
an array of pointers to them.
Moving pointers is faster than moving text.

## What the C docs say

There's no limit on levels: int *** is
allowed, but rarely needed.`;

R_['kr-dayofyear']=String.raw`## Tables: arrays of arrays

A 2D array is like a grid.

    int grid[2][3] = {
        {1, 2, 3},
        {4, 5, 6}
    };

grid[1][2] is 6: row 1, column 2.

## Using a 0 or 1 to pick a row

If a value is 0 or 1, it can pick a row:

    grid[is_big][col]

## Adding up the months

To find "day of the year",
add the days of every month before,
then add the day.

## Checking input

Good functions check their inputs.
Is the month 1 to 12?
Is the day inside that month?
If not, report an error, like -1.

## Watch out

Arrays start at 0. If you want months
1 to 12, leave slot 0 unused.

## What the book says (K&R 5.7)

The book writes day_of_year and month_day
with a table of days per month, one row
for normal years and one for leap years.

## What the C docs say

A 2D array is stored as one long row,
row after row. Passing it to a function
needs the column count: int t[][13].`;

R_['monthname']=String.raw`## An array of pointers

An array can hold addresses of strings:

    char *colors[] = { "red", "green", "blue" };

colors[1] is "green".

## Why not a 2D char array?

In a 2D array, every row takes the same room.
With pointers, each string is only as long
as it needs to be.

## static inside a function

    static char *names[] = { ... };

static means it's made once and stays.
That's important when you hand back a
pointer into it: it must still exist
after the function returns.

## Checking the range

If someone asks for item 99,
give back a safe "bad input" answer
instead of reading past the end.

## Watch out

The text in "..." must not be changed.
These are read-only.

## What the book says (K&R 5.8)

The book's month_name keeps an array of
pointers to names, with "Illegal month"
in slot 0 for bad input.

## What the C docs say

An array of pointers can be filled with
{ } when it's made, like any array.`;

R_['echo']=String.raw`## Words after the program name

When you run a program, you can type
words after its name:

    greet Sam Lee

main can get them:

    int main(int argc, char *argv[])

- argc: how many words, counting the name
- argv: the words, as strings

Here argc is 3,
argv[0] is "greet", argv[1] is "Sam",
argv[2] is "Lee".

## Looping over them

    for (int i = 1; i < argc; i++) {
        printf("%s\n", argv[i]);
    }

Start at 1 to skip the program's name.

## Watch out

A space BETWEEN words, not after the last.
Check if you're at the last one.

## What the book says (K&R 5.10)

The book writes echo a few ways.
First with indexes, then with pointers.
It also shows a program that takes
options like -x and -n.

## What the C docs say

argv[argc] is always NULL.
argv[0] is the program's name,
but it can be empty on some systems.`;

R_['funcptr']=String.raw`## Functions have addresses too

You can store a function in a variable,
and call it later.

    int add(int a, int b) { return a + b; }

    int (*op)(int, int) = add;
    op(2, 3);     // 5

## Reading the type

    int (*op)(int, int)

"op is a pointer to a function that takes
two ints and gives back an int".

The ( ) around *op matter.

## Why?

One function can do many jobs,
if you give it the small part to change.

A sort that takes a "compare" function
can sort numbers, names, anything.

## Watch out

int *op(int, int) without the ( )
means something else: a function that
returns an int pointer.

## What the book says (K&R 5.11 and 5.12)

The book's sort takes a compare function,
so it can sort as numbers or as text.

Section 5.12 shows how to read very
tricky declarations, from the name outward.

## What the C docs say

qsort and bsearch in <stdlib.h> both
take a compare function.`;
R_['coord']=String.raw`## Grouping values

A point on a map has an x and a y.
Keeping them in two loose variables
is messy. A struct groups them:

    struct Point {
        int x;
        int y;
    };

## Making one and using it

    struct Point p;
    p.x = 3;
    p.y = 7;

The dot reaches a field inside.

You can also fill it at once:

    struct Point q = {3, 7};

## Structs and functions

A function can take a struct
and give one back:

    struct Point origin(void) {
        struct Point o = {0, 0};
        return o;
    }

## Watch out

The struct definition ends with };
The ; is easy to forget.

Passing or returning a struct copies it.

## What the book says (K&R 6.1)

The book says a struct groups variables
under one name, so a set of related values
can be treated as one unit.
Its examples are points and rectangles.

## What the C docs say

Fields are stored in the order you list them.
The compiler may add empty bytes between
them (padding).`;

R_['ptinrect']=String.raw`## Structs inside structs

A field can be another struct:

    struct Point { int x; int y; };
    struct Box {
        struct Point corner1;
        struct Point corner2;
    };

Reach in with two dots:

    b.corner1.x

## Is it inside?

A point is inside a box when it's
between the edges, for x AND for y.
That's four tests joined with &&.

## Near edge in, far edge out

Many programs count the near edges
as inside, and the far edges as outside.
Then two boxes that touch never both
own the same point.

## Watch out

Check both x and y.
Mixing up < and <= changes the edges.

## What the book says (K&R 6.2)

The book writes makepoint, addpoint and
ptinrect. It shows three ways to work with
structs in functions: pass the parts,
pass the whole struct, or pass a pointer.

## What the C docs say

Two structs can't be compared with ==.
Compare their fields one by one.`;

R_['keytab']=String.raw`## Arrays of structs

A table where each row has several parts:

    struct Item {
        char *name;
        int price;
    };
    struct Item shop[3];

shop[1].name is the name in row 1.

## Comparing text

== on two strings compares ADDRESSES,
not the text. Use strcmp:

    strcmp("apple", "banana")   less than 0
    strcmp("pear", "pear")      0
    strcmp("zoo", "ant")        more than 0

## Searching a sorted table

If the rows are in order,
binary search works on text too:
use strcmp instead of < and >.

## How many rows?

    sizeof shop / sizeof shop[0]

The whole size divided by one row's size.
It stays right when you add rows.

## Watch out

The table must be sorted for binary search.

## What the book says (K&R 6.3)

The book counts how often each C keyword
appears, with a table of words and counts.
It finds each word with binary search.

## What the C docs say

sizeof is worked out when compiling,
so it costs nothing when running.`;

R_['arrow']=String.raw`## Pointers to structs

Big structs are slow to copy.
Pass a pointer instead.

    struct Point *pp = &p;

## The arrow

To reach a field through a pointer:

    pp->x = 5;

It means the same as (*pp).x = 5,
but is easier to read.

## Changing the caller's struct

With a pointer, a function changes
the real struct, not a copy.

    void reset(struct Point *pp) {
        pp->x = 0;
        pp->y = 0;
    }

## Watch out

Use . on a struct.
Use -> on a pointer to a struct.
The compiler tells you if you mix them.

## What the book says (K&R 6.4)

The book says pointers to structs are
so common that C has the -> shortcut.
It rewrites the keyword counter with pointers.

## What the C docs say

const struct Point *pp promises not to
change the struct. The compiler stops you
if you try.`;

R_['list']=String.raw`## A chain of boxes

An array is one block of boxes.
A linked list is boxes spread around,
each holding the address of the next.

    [5] -> [9] -> [2] -> NULL

## A node

    struct Node {
        int value;
        struct Node *next;
    };

next points at the next node.
The last one's next is NULL.

## Walking the chain

    for (struct Node *n = head; n != NULL; n = n->next) {
        printf("%d\n", n->value);
    }

Start at head. Follow next until NULL.

## Arrays vs lists

Arrays: jump to any box fast,
but hard to grow.

Lists: easy to add and remove,
but you must walk to reach a node.

## Watch out

An empty list is just head == NULL.
Your loop should handle that.

## What the book says (K&R 6.5)

The book says a struct can't contain
itself, but it CAN contain a pointer to
its own kind. That's how lists and trees
are built.

## What the C docs say

A struct can point at its own type
before the struct is finished.`;

R_['kr-tree']=String.raw`## A tree of words

A binary tree is like a list,
but each node has TWO next pointers:
left and right.

           m
         /   \
        d     t

Everything left is smaller.
Everything right is bigger.

## Finding a spot

To add a word, start at the top:
- smaller? go left
- bigger? go right
- empty spot? put it there

Each step goes one level down.

## Recursion fits trees

A tree's left side is a smaller tree.
So a function can call itself on it.

## Memory for each node

Each new node needs memory that lasts:
malloc it. And copy the word into it,
so the node owns its own text.

## Watch out

Always set new children to NULL.

## What the book says (K&R 6.5)

The book counts every word in its input
with a tree. Words stay in order,
so printing the tree in order prints
them sorted.

## What the C docs say

strdup, which copies a string with malloc,
is now part of standard C (C23).`;

R_['copystr']=String.raw`## Stack memory ends

Variables in a function vanish
when it returns.
So a function can't hand back
the address of its own local array.

## Heap memory lasts

malloc asks for memory that stays
until you free it:

    char *buf = malloc(20);

It gives back an address, or NULL
if there's no room.

## How much room for text?

Text needs one box per char,
PLUS one for the '\0'.

    "dog"  needs 4

## Copying

    strcpy(dest, src);

copies src into dest, '\0' included.

## Watch out

Forgetting the + 1 is the classic bug.
Always check malloc didn't give NULL.

## What the book says (K&R 6.5 and 5.5)

The book writes strdup: it gets room with
malloc and copies the string in.
It says to check for NULL.

## What the C docs say

Every malloc should be matched by one free.`;

R_['hash']=String.raw`## Finding things fast

Searching every item is slow.
A hash table jumps straight to the
right spot.

## The hash

A hash function turns text into a number.
The same text always gives the same number.

    "cat"  ->  some big number
    % SIZE ->  a slot from 0 to SIZE - 1

## Mixing in each char

A good hash mixes every char,
so small changes give different numbers.
Multiplying by a number like 31 each step
does this.

## Collisions

Two words can land on the same slot.
The book keeps a short list in each slot.

## Watch out

Use unsigned for the hash, so it stays
positive when it gets huge.

## What the book says (K&R 6.6)

The book builds a table for #define names
with hash, lookup and install.
Its table has 101 slots.
(A prime size often spreads names out
more evenly.)

## What the C docs say

When an unsigned number grows past its
largest value, it wraps around to 0.
That's defined behavior, so it's safe here.`;

R_['typedef']=String.raw`## Shorter type names

Writing struct Point everywhere is long.
typedef gives a type a new name:

    typedef struct {
        int x;
        int y;
    } Point;

Now you can write Point.

## It also works for other types

    typedef unsigned char Byte;

Byte now means unsigned char.

## Copies again

Passing a struct to a function copies it.
Changing the copy doesn't change the caller's.

## Watch out

typedef makes a new NAME,
not a new type. Point and the struct
are the same thing.

## What the book says (K&R 6.7)

The book says typedef helps in two ways:
it makes code easier to read,
and easier to move to other machines,
since you change one line to change a type.

## What the C docs say

sizeof(Point) tells how many bytes it takes.
It may be more than the fields add up to,
because of padding.`;

R_['number']=String.raw`## A union: one box, many shapes

A struct holds ALL its fields.
A union holds ONE at a time.
All its fields share the same memory.

    union Value {
        int i;
        double d;
    };

It's as big as its biggest field.

## Which one is inside?

The union can't tell you.
So keep a tag next to it:

    typedef enum { IS_INT, IS_DOUBLE } Kind;

    typedef struct {
        Kind kind;
        union { int i; double d; } as;
    } Value;

Check kind before reading.

## Watch out

Reading the wrong field gives garbage:
raw bytes seen as the wrong type.

## What the book says (K&R 6.8)

The book says a union holds values of
different types at different times,
like a compiler's table of constants.
It's up to you to track which is inside.

## What the C docs say

This "tagged union" pattern is how many
languages store values of any type.`;
R_['kr-ex7-1']=String.raw`## Input and output streams

Every program gets input (stdin)
and output (stdout) for free.
By default they're the keyboard and screen.

## Chaining programs

On many systems you can join programs:

    prog1 | prog2

prog1's output becomes prog2's input.
Small programs that read and write text
can be combined like building blocks.

## Character helpers

<ctype.h> has helpers:

    isupper(c)   is it a capital?
    isdigit(c)   is it 0-9?
    isspace(c)   blank, tab, new line?
    toupper(c)   capital form
    tolower(c)   small form

## Watch out

These take an int. Pass the value from
getchar, or an unsigned char.

## What the book says (K&R 7.1)

The book says input and output are not
part of C itself. They come from the
standard library.
Its example lower converts input to
lowercase, one char at a time.

## What the C docs say

<ctype.h> functions work for the
current "locale" (language settings).`;

R_['printf-fields']=String.raw`## Lining things up

A number between % and the letter
sets the minimum width:

    printf("[%5d]\n", 42);     // [   42]

## Left or right

By default values line up on the right.
A - lines them up on the left:

    printf("[%-5d]\n", 42);    // [42   ]

## Strings too

    printf("[%8s]\n", "hi");    // [      hi]
    printf("[%-8s]\n", "hi");   // [hi      ]
    printf("[%.2s]\n", "hello"); // [he]

## Other codes

    %x    hex
    %e    scientific: 1.5e+03
    %c    one char
    %%    a real % sign

## Watch out

The width is a MINIMUM.
Longer values are never cut off
(except strings with %.N).

## What the book says (K&R 7.2)

The book has a table of printf codes
and shows how width and precision
work with %s.
It also shows sprintf, which writes
into a string instead of the screen.

## What the C docs say

snprintf is the safe version of sprintf:
it takes the size of the target,
so it can't write past the end.`;

R_['sscanf']=String.raw`## Reading with a pattern

scanf is printf backwards.
It reads values, using a format:

    int age;
    scanf("%d", &age);

sscanf reads from a string instead:

    sscanf("12 34", "%d %d", &a, &b);

## Why the &?

scanf needs to STORE into your boxes.
So it needs their addresses.

A char array is already an address,
so it needs no &.

## How many did it fill?

scanf gives back how many values it
filled in. Check it to spot bad input:

    if (sscanf(s, "%d", &n) != 1) {
        // not a number
    }

## Watch out

Forgetting & is the classic bug.
%s stops at the first blank.

## What the book says (K&R 7.4)

The book shows scanf and sscanf, and a
date reader that tries one format,
then another.

## What the C docs say

%s with no width can write past the end
of your array. Give a width: %19s.`;

R_['filecopy']=String.raw`## Opening a file

    FILE *fp = fopen("notes.txt", "r");

"r" means read. "w" means write
(and wipes the file). "a" means add to the end.

If it fails, fopen gives back NULL.

## Reading and writing

    int c = getc(fp);     // like getchar
    putc(c, out);         // like putchar
    fclose(fp);           // done

## Three files you get for free

    stdin    input
    stdout   output
    stderr   errors

Errors go to stderr, so they still show
when output is sent into a file.

    fprintf(stderr, "can't open %s\n", name);

## Watch out

Always check for NULL after fopen.
A missing file is normal, not a crash.

Close every file you open.

## What the book says (K&R 7.5 and 7.6)

The book writes cat, which prints the files
named on the command line.
It adds error messages to stderr and
exit codes in 7.6.

## What the C docs say

A program can only have so many files open.
fclose frees one.`;

R_['range']=String.raw`## Two kinds of memory

The stack: local variables.
Fast and automatic, but they vanish
when the function returns.

The heap: memory you ask for.
It stays until you give it back.

## Asking for memory

    #include <stdlib.h>
    double *v = malloc(5 * sizeof(double));

Room for 5 doubles.
sizeof gives the size of one.

Use it like an array: v[0], v[1]...

## Giving it back

    free(v);

## Watch out

malloc gives NULL if there's no room. Check.

Never return the address of a local variable.
It's gone after return.

Every malloc needs exactly one free.
Forget: a memory leak. Twice: a crash.

## What the book says (K&R 7.8.5)

The book lists malloc, calloc and free.
It warns: using memory after freeing it
is a mistake, and so is freeing memory
that didn't come from malloc or calloc.

## What the C docs say

malloc's memory isn't zeroed.
It holds whatever bytes were there.`;

R_['grow']=String.raw`## Arrays can't grow by themselves

A block from malloc has a fixed size.
To make room for more, ask for a bigger one.

## realloc

    p = realloc(p, new_count * sizeof(int));

realloc gets a bigger block,
copies your old values across,
and gives back the new address.

## The new part

Only the old values are copied.
The new boxes at the end hold junk
until you fill them.

## calloc

    int *z = calloc(10, sizeof(int));

Like malloc, but all zeros.

## Watch out

After realloc, the old address may be gone.
Always use the one it gives back.

If realloc fails it gives NULL,
but the old block is still there.

## What the book says (K&R 7.8.5)

The book covers malloc and calloc,
and warns not to use memory after
it has been freed.

## What the C docs say

realloc(NULL, n) works like malloc(n).`;

R_['voidptr']=String.raw`## A pointer to anything

    void *p;

void * holds an address of ANY type:
an int, a double, a struct.

## You can't look through it

*p doesn't work: C doesn't know how
many bytes are there.
You turn it into a real type first,
or treat it as raw bytes.

## Copying raw bytes

    #include <string.h>
    memcpy(dest, src, n);

copies n bytes, whatever they mean.

## Why?

Code that works for every type.
qsort sorts any array: you give it
the address, the item size,
and a compare function.

## Watch out

You must pass the right size.
sizeof(x) is your friend.

memcpy must not copy between blocks
that overlap. memmove can.

## What the book says (K&R 5.11 and A.6.8)

The book's general sort uses void *
so it can work on any kind of data.
It says any pointer can be turned into
void * and back without losing anything.

## What the C docs say

size_t is the type for sizes:
an unsigned number big enough for
any object.`;

R_['kr-calloc']=String.raw`## How malloc works inside

Chapter 8 builds malloc itself.
It keeps a list of free blocks.
malloc walks the list to find one big enough.
free puts a block back on the list.

## calloc on top of malloc

calloc is malloc plus zeroing.
So you can build it with malloc.

## Touching single bytes

A char is exactly 1 byte.
So a char pointer can walk memory
one byte at a time:

    unsigned char *b = block;
    b[0] = 0xFF;

## Watch out

Check malloc's answer for NULL first.

n * size can be too big to fit in a number
and wrap around. A real calloc checks this.

## What the book says (K&R 8.7)

The book's storage allocator is its
hardest example. It shows how memory
is split into blocks with a small header
that holds each block's size.

The exercise asks you to write calloc
on top of malloc.

## What the C docs say

memset(p, 0, n) fills n bytes with 0.`;
R_['push']=String.raw`## A stack again

A stack is a pile: add on top (push),
take from the top (pop).
Last in, first out.

## A stack that grows

Keep the items in a heap array,
with two numbers:
- count: how many are in it
- capacity: how many fit right now

When count reaches capacity, it's full.
Make the array bigger with realloc.

## How much bigger?

Growing by 1 each time means
a realloc on every push: slow.
Doubling means realloc runs rarely.

    capacity: 1, 2, 4, 8, 16...

## A struct holds it all

    typedef struct {
        int count;
        int capacity;
        int *data;
    } Stack;

## Watch out

Check realloc's answer before using it.
Update capacity after growing.

## Where this comes from

The book's calculator (K&R 4.3) uses a
fixed-size stack. This version grows,
like the stacks inside real languages.

Your program itself runs on a stack:
every function call pushes a frame
with its local variables.

## What the C docs say

realloc may move the block. Use the new address.`;

R_['pop']=String.raw`## Taking from the top

Pop takes the top item off and gives it back.
The top item is at data[count - 1].

## The value isn't erased

Popping just moves count down.
The old value is still in memory,
but the next push writes over it.

## An empty stack

If count is 0, there's nothing to pop.
You must handle that, with a special answer.

## Signalling errors

C has no exceptions.
Common ways to say "it failed":
- a special value like -1
- a 0/1 result, with the real value
  handed back through a pointer

## Watch out

Check for empty BEFORE reading data.
data[-1] is outside the array.

## Where this comes from

The book's pop (K&R 4.3) prints
"error: stack empty" and gives back 0.

## What the C docs say

Reading outside an array has no
defined result. The tests catch it.`;

R_['newobj']=String.raw`## Objects in C

C has no objects or classes.
But you can build them:
a struct with a tag, and a union for the value.

    typedef struct {
        Kind kind;
        union { int v_int; char *v_string; } data;
    } Object;

This is how many languages store values.

## Making one on the heap

An object must outlive the function
that makes it, so malloc it:

    Object *o = malloc(sizeof(Object));

sizeof(Object) gives the right size.

## Owning your data

If an object holds text, it should keep
its OWN copy.
If it only kept the caller's pointer,
the caller could change or free that text.

## Watch out

Text needs strlen + 1 bytes.
Check every malloc for NULL.

## Where this comes from

This lesson follows the idea of the
book's tagged unions (K&R 6.8),
taken further to build a tiny language.

## What the C docs say

Memory from malloc is suitably lined up
for any type, so it can hold a struct.`;

R_['objadd']=String.raw`## Working on two objects

To "add" two objects, check their kinds first.
Each pair of kinds may need a different job.

    int + int        add the numbers
    string + string  join the text
    anything else    not allowed

## Making a new object

The result is a NEW object.
The two inputs stay the same.

## Joining text

Room for both lengths, plus 1 for '\0'.
Copy the first in, then add the second.

    strcpy(buf, "sn");
    strcat(buf, "ek");   // "snek"

## Watch out

Forgetting the + 1 for '\0'
writes past the end.

Nobody frees the old objects yet.
That's the next chapter: garbage collection.

## Where this comes from

This is roughly what happens when a
language like Python runs "a" + "b".

The book covers strcpy and strcat
in its string functions (K&R 7.8.1).

## What the C docs say

strcat finds the '\0' of its target first,
so the target must already be a string.`;

R_['refcount']=String.raw`## Who still needs this?

Memory should be freed when nobody
uses it anymore. But how do you know?

## Counting users

Give each object a counter:
how many places hold it.

- someone new holds it: count up
- someone lets go: count down
- count reaches 0: free it

New objects start at 1:
whoever made it holds it.

## Freeing at once

The good part: memory is freed the
moment it's no longer needed.

## The weak spot: loops

If A holds B and B holds A,
both counts stay at 1 forever,
even if nothing else can reach them.
They leak.

## Watch out

Handle NULL safely: do nothing.
Don't touch an object after freeing it.

## Where this comes from

Python counts references like this.
The book's allocator (K&R 8.7) shows
how free gives memory back.

## What the C docs say

After free(p), p still holds the old
address, but using it is an error.`;

R_['mark']=String.raw`## Another way to collect garbage

Mark and sweep works in two steps.
This lesson is step 1: mark.

## Roots

Roots are the objects the program
can see right now, like its variables.

## Marking what's reachable

Start at each root.
Mark it, then follow its pointers
and mark what they reach, and so on.

Anything left unmarked can't be reached.
It's garbage.

## Recursion fits again

Marking an object, then its child,
then its child's child, is recursion.

## Stopping on loops

If A points at B and B at A,
you could go round forever.
Stop when you reach an object
that's already marked.

## Watch out

Check NULL before following a pointer.

## Where this comes from

Unlike counting, mark and sweep handles loops.
Go, Java and JavaScript use smarter
versions of this idea.

Self-referencing structs come from K&R 6.5.

## What the C docs say

Recursion uses the stack. A very long
chain could run out of room.`;

R_['sweep']=String.raw`## Step 2: sweep

After marking, walk EVERY object:
- unmarked: garbage, free it
- marked: keep it, and clear the mark
  for next time

## Removing from an array while walking

The trick from squeeze, again:
one position reads every item,
one position writes only the keepers.

At the end, the write position is the
new count.

## Putting it together

A full collector:
1. mark every root
2. sweep

Run it when too many objects pile up.

## Watch out

Clear the marks on survivors,
or the next collection is wrong.

Free each garbage object exactly once.

## Where this comes from

The book's allocator (K&R 8.7) shows
the other side: how freed memory is
kept for reuse.

You've gone from printf to a
garbage collector. That's the heart
of how languages manage memory.

## What the C docs say

free(NULL) is allowed and does nothing.`;
return R_})();

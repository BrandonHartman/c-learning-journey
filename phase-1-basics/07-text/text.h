#ifndef TEXT_H
#define TEXT_H

#include <stdbool.h>

/* How many characters come before the '\0'. "cat" is 3, "" is 0. */
int text_length(char text[]);

/* How many times `letter` appears. count_letter("banana", 'a') is 3. */
int count_letter(char text[], char letter);

/* Turn every lowercase letter a-z into a capital. Leave everything else
   (capitals, digits, spaces, punctuation) alone. "Hi, bob!" -> "HI, BOB!" */
void shout(char text[]);

/* How many of a e i o u, lowercase or capital. "Hello World" is 3. */
int count_vowels(char text[]);

/* true if the text reads the same backwards. "racecar", "abba", "x", ""
   are palindromes; "cat" is not. Exact match: capitals count. */
bool is_palindrome(char text[]);

#endif

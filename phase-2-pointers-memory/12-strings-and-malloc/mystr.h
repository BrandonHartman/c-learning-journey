#ifndef MYSTR_H
#define MYSTR_H

#include <stddef.h>

/* Number of chars before the terminating '\0'. */
size_t my_strlen(const char *s);

/* Copy src (including '\0') into dst. dst must be big enough. Returns dst. */
char *my_strcpy(char *dst, const char *src);

/* <0, 0, >0 if a is less than, equal to, greater than b (byte-wise, as unsigned char). */
int my_strcmp(const char *a, const char *b);

/* New heap copy of s. Caller must free(). Returns NULL if malloc fails. */
char *my_strdup(const char *s);

/* Reverse s in place. Returns s. */
char *my_strrev(char *s);

/* Number of words: runs of non-space chars separated by ' ', '\t' or '\n'. */
size_t count_words(const char *s);

#endif

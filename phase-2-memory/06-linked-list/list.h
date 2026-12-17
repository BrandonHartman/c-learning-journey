#ifndef LIST_H
#define LIST_H

#include <stdbool.h>
#include <stddef.h>

typedef struct Node {
    int value;
    struct Node *next;
} Node;

typedef struct {
    Node *head;
    size_t len;
} List;

void list_init(List *list);                 /* empty list */
void list_free(List *list);                 /* free every node; list becomes empty */
bool list_push_front(List *list, int value);
bool list_push_back(List *list, int value);
bool list_pop_front(List *list, int *out);  /* false if empty */
bool list_contains(const List *list, int value);
bool list_remove(List *list, int value);    /* remove FIRST match; false if none */
void list_reverse(List *list);              /* in place, no allocation */

#endif

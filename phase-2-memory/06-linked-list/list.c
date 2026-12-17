#include "list.h"

#include <stdlib.h>

void list_init(List *list) {
    // TODO
    (void)list;
}

void list_free(List *list) {
    // TODO: careful -- don't read node->next after free(node)
    (void)list;
}

bool list_push_front(List *list, int value) {
    // TODO
    (void)list;
    (void)value;
    return false;
}

bool list_push_back(List *list, int value) {
    // TODO
    (void)list;
    (void)value;
    return false;
}

bool list_pop_front(List *list, int *out) {
    // TODO
    (void)list;
    (void)out;
    return false;
}

bool list_contains(const List *list, int value) {
    // TODO
    (void)list;
    (void)value;
    return false;
}

bool list_remove(List *list, int value) {
    // TODO
    (void)list;
    (void)value;
    return false;
}

void list_reverse(List *list) {
    // TODO
    (void)list;
}

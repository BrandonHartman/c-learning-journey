# Hints for Lesson 14: Linked list

For Claude: give these one at a time, only when asked.
Try a nudging question before the first one.

## Hint: the Node ** trick for list_remove
```c
Node **link = &list->head;
while (*link && (*link)->value != value)
    link = &(*link)->next;
// now *link is the node to remove (or NULL). Unhook it: *link = victim->next;
```
Draw this on paper with boxes and arrows. It's worth it.

## Hint: list_reverse
Three pointers: `prev`, `cur`, `next`. Walk once, flip each `next` to point backwards.


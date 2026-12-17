# Hints for Lesson 15: Hash map

For Claude: give these one at a time, only when asked.
Try a nudging question before the first one.

## Hint: hm_put
Look for the key in its bucket first. Found → overwrite value, done. Not found → make a new
entry (with a *copy* of the key), push it at the bucket's head, `count++`, then grow if
needed.

## Hint: growing
Allocate a new zeroed bucket array (`calloc`) twice the size. Walk every old chain; for each
entry, save `next`, recompute its index in the new array, push it onto that chain.
Free the old array (not the entries!).


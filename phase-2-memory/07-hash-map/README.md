# 07 · Hash map

**Goal:** combine everything so far — arrays, linked lists, strings, ownership — into the
most useful data structure in programming. You'll reuse this in the Phase 5 key-value store.

## Concepts
- Hash function: string → number. We use **FNV-1a** (given — read it).
- Buckets: an array of linked lists ("separate chaining")
- `index = hash % bucket_count`
- **Load factor** = count / buckets. When it passes 0.75, double the buckets and **rehash**
  every entry (you can move nodes — no need to reallocate them).
- **Ownership rule:** the map stores its *own copy* of each key (`strdup`), so the caller
  may free or reuse their string. The map frees keys in `hm_remove` and `hm_free`.

```
 buckets[0] ─► NULL
 buckets[1] ─► ["cat":3] ─► ["dog":7] ─► NULL     (collision: same bucket)
 buckets[2] ─► ["owl":1] ─► NULL
 buckets[3] ─► NULL
```

## Your task
Implement `hashmap.c`, `make test`, `make valgrind`.

<details><summary>Hint: hm_put</summary>

Look for the key in its bucket first. Found → overwrite value, done. Not found → make a new
entry (with a *copy* of the key), push it at the bucket's head, `count++`, then grow if
needed.
</details>

<details><summary>Hint: growing</summary>

Allocate a new zeroed bucket array (`calloc`) twice the size. Walk every old chain; for each
entry, save `next`, recompute its index in the new array, push it onto that chain.
Free the old array (not the entries!).
</details>

## Stretch
- Add an iterator: `bool hm_next(HashMap *m, HmIter *it, const char **key, int *val)`.
- Use your map to count word frequencies in a text file (preview of Phase 3).
- Open addressing with linear probing instead of chaining. Benchmark both.

## Go connection
Go's `map[string]int` is a hash map like this one (with a smarter bucket layout). Go
iterates maps in *random* order on purpose — after writing yours, guess why.

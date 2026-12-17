# Lesson 15: Hash map

**Goal:** combine everything so far — arrays, linked lists, strings, ownership — into the
most useful data structure in programming. You will reuse this in the Phase 5 key-value store.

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

Stuck? Say **"hint"**. Claude keeps the hints for
this lesson in `hints.md` and gives them one at a time.

## Stretch
- Add an iterator: `bool hm_next(HashMap *m, HmIter *it, const char **key, int *val)`.
- Use your map to count word frequencies in a text file (preview of Phase 3).
- Open addressing with linear probing instead of chaining. Benchmark both.

## Go connection
Go's `map[string]int` is a hash map like this one (with a smarter bucket layout). Go
iterates maps in *random* order on purpose — after writing yours, guess why.

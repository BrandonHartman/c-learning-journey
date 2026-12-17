# Phase 6 · Bridge to Go

You rewrite things you already built in C, in Go, and compare. Because you know what's
underneath, Go will feel like a language that made sensible decisions *for* you.

Toolchain: `go version` → go1.24 is installed. Each project is a Go module (`go mod init`).

| #  | Project | Compare against |
|----|---------|-----------------|
| G1 | Tour basics: slices, maps, structs, methods, interfaces, errors | 05 vec, 07 hash map |
| G2 | `wc` in Go, with tests (`go test`) and a benchmark (`go test -bench`) | 10 mywc |
| G3 | Worker pool with goroutines and channels | 17 work queue |
| G4 | Echo server and HTTP server using `net` and `net/http` | 18, 19, 20 |
| G5 | kvstore in Go — same protocol, so your C client talks to your Go server | kvstore capstone |
| G6 | cgo: call your C hash map from Go. Learn why people avoid cgo | 07 |

Tools: `go vet`, `go test -race` (same idea as `-fsanitize=thread`), `pprof`.

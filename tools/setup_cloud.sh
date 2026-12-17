#!/usr/bin/env bash
# Optional: the sanitizer runtime that `make CC=clang` needs.
# gcc (the default) works in a fresh container without this.
set -euo pipefail
if [ ! -d /usr/lib/llvm-18/lib/clang/18/lib/linux ] || \
   ! ls /usr/lib/llvm-18/lib/clang/18/lib/linux/libclang_rt.asan-x86_64.a >/dev/null 2>&1; then
  apt-get install -y -q libclang-rt-18-dev >/dev/null
fi
echo "clang sanitizers ready"

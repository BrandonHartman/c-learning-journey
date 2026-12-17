#!/bin/sh
actual="$(./build/hello)"
expected="$(printf 'Hello, C!\nI am learning systems programming.')"
if [ "$actual" = "$expected" ]; then
    printf '  \033[32mPASS\033[0m  output matches\n'
else
    printf '  \033[31mFAIL\033[0m  output differs\n'
    printf -- '--- got:\n%s\n--- want:\n%s\n' "$actual" "$expected"
    exit 1
fi

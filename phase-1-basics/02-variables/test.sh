#!/bin/sh
actual="$(./build/receipt)"
expected="$(printf 'Items: 3\nPrice: 2.50\nTotal: 7.50\nEach pays: 3.75')"
if [ "$actual" = "$expected" ]; then
    printf '  \033[32mPASS\033[0m  receipt matches\n'
else
    printf '  \033[31mFAIL\033[0m  receipt differs\n'
    printf -- '--- got:\n%s\n--- want:\n%s\n' "$actual" "$expected"
    exit 1
fi

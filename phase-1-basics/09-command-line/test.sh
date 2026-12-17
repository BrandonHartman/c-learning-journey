#!/bin/sh
# Checks ./build/hello output. Run via `make test`.
bin=./build/hello
fail=0
check() {
    expected="$1"; shift
    actual="$($bin "$@")"
    if [ "$actual" = "$expected" ]; then
        printf '  \033[32mPASS\033[0m  hello %s\n' "$*"
    else
        printf '  \033[31mFAIL\033[0m  hello %s\n    got:  %s\n    want: %s\n' "$*" "$actual" "$expected"
        fail=1
    fi
}
check "Hello, systems!"
check "Hello, Ada!" Ada
check "$(printf 'Hello, Ada!\nHello, Linus!')" Ada Linus
exit $fail

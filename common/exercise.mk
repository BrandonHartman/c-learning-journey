# common/exercise.mk -- shared build rules, included by every exercise Makefile.
#
# An exercise Makefile sets some of these, then includes this file:
#   PROG      name of a runnable program        (optional)
#   PROG_SRC  .c files that build PROG
#   TEST_SRC  .c files that build the test binary (optional)
#   LDLIBS    extra libraries, e.g. -lpthread    (optional)
#
# Targets:
#   make run       build and run PROG       (make run ARGS="a b c")
#   make test      build tests with AddressSanitizer + UBSan and run them
#   make valgrind  run the tests under valgrind (leak + memory-error check)
#   make debug     open the tests in gdb
#   make clean     delete build/

LAB_ROOT := $(abspath $(dir $(lastword $(MAKEFILE_LIST)))/..)
BUILD    := build

CFLAGS   ?= -std=c17 -g -O0 -Wall -Wextra -Wpedantic -Wshadow -Wstrict-prototypes
CFLAGS   += $(EXTRA_CFLAGS)
CPPFLAGS += -I$(LAB_ROOT)/common
# Sanitizers turn silent memory bugs into loud, precise crashes. Your best friend.
SAN      := -fsanitize=address,undefined -fno-sanitize-recover=undefined -fno-omit-frame-pointer

HEADERS  := $(wildcard *.h) $(LAB_ROOT)/common/test.h

.PHONY: all run test valgrind debug clean
all: $(if $(PROG),$(BUILD)/$(PROG)) $(if $(TEST_SRC),$(BUILD)/test)

$(BUILD):
	@mkdir -p $@

ifneq ($(PROG),)
$(BUILD)/$(PROG): $(PROG_SRC) $(HEADERS) | $(BUILD)
	$(CC) $(CPPFLAGS) $(CFLAGS) $(SAN) -o $@ $(PROG_SRC) $(LDLIBS)

$(BUILD)/$(PROG)-nosan: $(PROG_SRC) $(HEADERS) | $(BUILD)
	$(CC) $(CPPFLAGS) $(CFLAGS) -o $@ $(PROG_SRC) $(LDLIBS)

run: $(BUILD)/$(PROG)
	./$(BUILD)/$(PROG) $(ARGS)
endif

ifneq ($(TEST_SRC),)
$(BUILD)/test: $(TEST_SRC) $(HEADERS) | $(BUILD)
	$(CC) $(CPPFLAGS) $(CFLAGS) $(SAN) -o $@ $(TEST_SRC) $(LDLIBS)

$(BUILD)/test-nosan: $(TEST_SRC) $(HEADERS) | $(BUILD)
	$(CC) $(CPPFLAGS) $(CFLAGS) -o $@ $(TEST_SRC) $(LDLIBS)

test: $(BUILD)/test
	./$(BUILD)/test

valgrind: $(BUILD)/test-nosan
	valgrind -q --leak-check=full --show-leak-kinds=all --error-exitcode=1 ./$(BUILD)/test-nosan

debug: $(BUILD)/test-nosan
	gdb -q ./$(BUILD)/test-nosan
endif

clean:
	rm -rf $(BUILD)

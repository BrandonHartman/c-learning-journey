EXTRA_CFLAGS := -Wno-unused-parameter
PROG     := hello
PROG_SRC := hello.c
include ../../common/exercise.mk

test: $(BUILD)/$(PROG)
	@sh ./test.sh

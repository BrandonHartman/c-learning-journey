/*
  YOUR JOB (step 1 of 3)

  Someone buys 3 items.
  Each one costs 2.50.

  1. Make a box for the
     number of items.
  2. Make a box for the price.
  3. Show these 2 lines,
     using your boxes:

    Items: 3
    Price: 2.50

  Pick a good type and a
  clear name for each box.
*/

#include <stdio.h>

int main(void) {
    // your code goes here
    int items = 3;
    double price = 2.50;
    
    printf("Items: %d\n", items);
    printf("Price: %.2f\n", price);
    

    return 0;
}

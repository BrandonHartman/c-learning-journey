/*
  YOUR JOB (step 2 of 3)

  Step 1 is done! ✔

  Now add a 3rd line:

    Total: 7.50

  Make the computer work out
  the total from your 2 boxes.
  Don't type 7.50 yourself!

  Math signs in C:
    +  add       -  take away
    *  times     /  divide
*/

#include <stdio.h>

int main(void) {
    int items = 3;
    double price = 2.50;
    double total = items + price;
    
    printf("Items: %d\n", items);
    printf("Price: %.2f\n", price);
    printf("Total: %.2f\n", total);
    

    return 0;
}

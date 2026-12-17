/*
  YOUR JOB (step 3 of 3)

  Steps 1 and 2 are done! ✔

  2 friends split the bill
  evenly. Add a 4th line:

    Each pays: 3.75

  Again, let the computer
  work it out.

  Math signs in C:
    +  add       -  take away
    *  times     /  divide
*/

#include <stdio.h>

int main(void) {
    int items = 3;
    double price = 2.50;
    double total = items * price;
    double amount_of_friends = 2;
    
    printf("Items: %d\n", items);
    printf("Price: %.2f\n", price);
    printf("Total: %.2f\n", total);
    printf("Each pays: %.2f\n", total / amount_of_friends);
    

    return 0;
}

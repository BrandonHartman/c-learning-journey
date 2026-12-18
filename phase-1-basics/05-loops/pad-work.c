/* Lesson 05 as done in the code pad (pad version of the lesson). */
#include <stdio.h>
#include "loops.h"

int sum_to(int n) {
    int total = 0;
    for (int i = 1; i <= n; i++) {
        total = total + i;
    }
    return total;
}

int sum_evens(int n) {
    int total = 0;
    for (int i = 1; i <= n; i++) {
        if (i % 2 == 0) {
            total = total + i;
        }
    }
    return total;
}

int count_digits(int n) {
    int count = 0;
    do {
        n /= 10;
        count++;
    } while (n != 0);
    return count;
}

int smallest_factor(int n) {
    int answer = n;
    for(int i=2; i <= n; i++){
        if(n % i == 0) {
            answer = i;
            break;
        }
    }
    // your loop here
    return answer;
}

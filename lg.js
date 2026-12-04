//                               ------------- For Loop Assignment ------------


// // Q - 01 — Display "Hello World" 5 times
// for (var i = 1; i <= 5; i++) {
//     console.log("Hello World");
// }

// // Q - 02 — Print numeric counting from 1 to 10
// for (var i = 1; i <= 10; i++) {
//     console.log(i);
// }

// // Q - 03 — Multiplication table of any number (number & length from user)
// var num = Number(prompt("Enter any number you want to multiply: "));
// var num2 = Number(prompt("Enter length: "));
// for (var i = 1; i <= num2; i++) {
//     console.log(num + " X " + i + " = " + (num * i));
// }

// // Q - 04 — Print each element of the array on a new line
// var A = ["Nokia", "Samsung", "Apple", "Sony", "Huawei"];
// for (var i = 0; i < A.length; i++) {
//     console.log(A[i]);
// }

// // Q - 05 — Print items of the fruits array with their index
// var fruits = ["apple", "banana", "mango", "orange", "strawberry"];
// for (var i = 0; i < fruits.length; i++) {
//     console.log("Element at index " + i + " is " + fruits[i]);
// }

// // Q - 06 — Initialize an array of N items by using prompt
// var N = [];
// var items = Number(prompt("How many items do you have: "));
// console.log("You have " + items + " products");
// for (var i = 1; i <= items; i++) {
//     var prd = prompt("Enter your product name: ");
//     N.push(prd);
//     console.log(prd);
// }
// console.log("Your total products are: ", N);

// // Q - 07 A — Counting: 1 to 15
// console.log("Q - 07 A");
// for (var i = 1; i <= 15; i++) {
//     console.log(i);
// }

// // Q - 07 B — Reverse counting: 10 to 1
// console.log("Q - 07 B");
// for (var i = 10; i >= 1; i--) {
//     console.log(i);
// }

// // Q - 07 C — Even: 0 to 20
// console.log("Q - 07 C");
// for (var i = 0; i <= 20; i++) {
//     if (i % 2 === 0) {
//         console.log(i);
//     }
// }

// // Q - 07 D — Odd: 1 to 19
// console.log("Q - 07 D");
// for (var i = 0; i <= 20; i++) {
//     if (i % 2 !== 0) {
//         console.log(i);
//     }
// }

// // Q - 07 E — Series: 2k, 4k, 6k ... 20k
// console.log("Q - 07 E");
// for (var i = 2; i <= 20; i += 2) {
//     console.log(i + "k");
// }

// // Q - 08 — Search by user input in the bakery array
// var bakery = ["cake", "apple pie", "cookie", "chips", "patties"];
// var order = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");
// var found = false;
// for (var i = 0; i < bakery.length; i++) {
//     if (order === bakery[i]) {
//         found = true;
//         console.log(order + " is available at index " + i + " in our bakery");
//         break;
//     }
// }
// if (!found) {
//     console.log("We are sorry. " + order + " is not available in our bakery");
// }

// // Q - 09 — Identify the largest number in the array
// var numbers = [24, 53, 78, 91, 12];
// var largest = numbers[0];
// for (var i = 1; i < numbers.length; i++) {
//     if (numbers[i] > largest) {
//         largest = numbers[i];
//     }
// }
// console.log("The largest number is " + largest);

// // Q - 10 — Identify the smallest number in the array
// var numbers2 = [24, 53, 78, 91, 12];
// var smallest = numbers2[0];
// for (var i = 1; i < numbers2.length; i++) {
//     if (numbers2[i] < smallest) {
//         smallest = numbers2[i];
//     }
// }
// console.log("The smallest number is " + smallest);

// // Q - 11 — Identify the largest & the smallest number in the array
// var numbers3 = [24, 53, 78, 91, 12];
// var largestNum = numbers3[0];
// var smallestNum = numbers3[0];
// for (var i = 1; i < numbers3.length; i++) {
//     if (numbers3[i] > largestNum) {
//         largestNum = numbers3[i];
//     }
//     if (numbers3[i] < smallestNum) {
//         smallestNum = numbers3[i];
//     }
// }
// console.log("The largest number is " + largestNum);
// console.log("The smallest number is " + smallestNum);

// // Q - 12 — Print multiples of 5 ranging 1 to 100
// for (var i = 5; i <= 100; i += 5) {
//     console.log(i);
// }

// // Q - 13 — console students & scores using JS
// var students = ["Ali", "Sami", "Taha", "Inam"];
// var scores = [58, 73, 89, 90];
// console.log(students);
// console.log(scores);

// // Q - 14 — Print from the start of the array to the desired stop value
// var scores2 = [12, 45, 3, 22, 34, 50];
// var stopValue = Number(prompt("Enter the stop value: "));
// for (var i = 0; i < scores2.length; i++) {
//     console.log(scores2[i]);
//     if (scores2[i] === stopValue) {
//         break;
//     }
// }

// // Q - 15 — Print each element of a nested array with nested for loops
// var nested = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
// for (var i = 0; i < nested.length; i++) {
//     for (var j = 0; j < nested[i].length; j++) {
//         console.log(nested[i][j]);
//     }
// }

// // Q - 16 — Print num repeatedly, decreasing by 0.5 while it stays positive
// var num3 = Number(prompt("Enter a number: "));
// for (var i = num3; i > 0; i -= 0.5) {
//     console.log(i);
// }

// // Q - 17 — The even/odd reporter: 0 to 20
// for (var i = 0; i <= 20; i++) {
//     if (i % 2 === 0) {
//         console.log(i + " is even");
//     } else {
//         console.log(i + " is odd");
//     }
// }

// // Q - 18 — Product of the odd integers from 1 to 7
// var product = 1;
// for (var i = 1; i <= 7; i++) {
//     if (i % 2 !== 0) {
//         product = product * i;
//     }
// }
// console.log("The product of odd integers from 1 to 7 is " + product);

// // Q - 19 — Wedge of stars (each line has one star fewer)
// var stars = Number(prompt("Enter the initial number of stars: "));
// for (var i = stars; i >= 1; i--) {
//     var line = "";
//     for (var j = 1; j <= i; j++) {
//         line += "*";
//     }
//     console.log(line);
// }

// // Q - 20 — Patterns (number of lines from user)
// // a. Rectangle of stars
// var lines = Number(prompt("Enter number of lines: "));
// console.log("Q - 20 a");
// for (var i = 1; i <= lines; i++) {
//     console.log("*****");
// }

// // b. Increasing triangle
// console.log("Q - 20 b");
// for (var i = 1; i <= lines; i++) {
//     var row = "";
//     for (var j = 1; j <= i; j++) {
//         row += "*";
//     }
//     console.log(row);
// }

// // c. Decreasing triangle
// console.log("Q - 20 c");
// for (var i = lines; i >= 1; i--) {
//     var row2 = "";
//     for (var j = 1; j <= i; j++) {
//         row2 += "*";
//     }
//     console.log(row2);
// }

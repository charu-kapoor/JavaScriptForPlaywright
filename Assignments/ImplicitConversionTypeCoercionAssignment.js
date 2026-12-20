/*

-----------------------------------------------------------------
JavaScript Practice: Type Coercion & Explicit Conversion
===========================================================
*/

/*
Problem 1 — UI Price and Quantity
A product page returns the following values as strings:
let price = "500";
let quantity = "3";
Calculate the total price.

Expected Output:
1500
*/
let price = "500";
let quantity = "3";
let total = price * quantity;
console.log('Q1')
console.log(total);
console.log(typeof total);

/*
Problem 2 — UI Price + Tax
The UI returns:
let price = "1000";
let tax = "200";
Calculate the final price.

Expected Output:
1200
*/
let price2 = "1000";
let tax = "200";
let finalPrice = Number(price2)+ Number(tax);
console.log('Q2');
console.log(finalPrice);
console.log(typeof finalPrice);

/*
Problem 3 — Understand + Coercion
Consider:
let actual = "100";
let expected = 20;
//What will be the output of:
console.log(actual + expected);   // actual + expected => "100" + 20 => "100" + "20" => "10020"
*/

/*
Problem 4 — Understand - Coercion
Consider:
let actual = "100";
let expected = 20;
//What will be the output of:
console.log(actual - expected); // actual - expected => "100" - 20 => 100 - 20 => 80
*/

/*
Problem 5 — UI Value and Assertion
A UI displays:
100
The automation code receives it as:
let actualPrice = "100";
let expectedPrice = 100;
//Check the result of:
console.log(actualPrice == expectedPrice); // "100" == 100 => 100 == 100 => true
console.log(actualPrice === expectedPrice); // "100" === 100 => false
*/

/*
Problem 6 — Fix the Assertion
The following automation code is failing:
let actualPrice = "500";
let expectedPrice = 500;
console.log(actualPrice === expectedPrice);

Modify the code so that the assertion gives:
true
*/
let actualPrice = "500";
let expectedPrice = 500;
console.log(actualPrice == expectedPrice);


/*
Problem 7 — Environment Variable
An automation framework reads the timeout from an environment variable:
let timeout = "30000";
Convert it into a number and print:
The value
Its data type

Expected Output:
30000
number
*/
let timeout = "30000";
let timeoutNumber = Number(timeout);
console.log(timeoutNumber);
console.log(typeof timeoutNumber)


/*
Problem 8 — Order ID
An API returns:
let orderId = 12345;
Convert the order ID into a string and create:
ORDER-12345
*/
let orderId = 12345;
let orderIdString = String(12345);
console.log('ORDER-' + orderIdString);


/*
Problem 9 — Boolean API Value
An API returns:
let status = "true";
Convert this value into an actual Boolean.

Expected Output:
true
boolean
*/
let status = "true";
let statusBoolean = Boolean(status);
console.log(statusBoolean);
console.log(typeof statusBoolean);

/*
Problem 10 — Input Field Value
A Playwright test retrieves a quantity from an input field:
let quantity = "5";
The expected quantity is:
let expectedQuantity = 5;
*/
let quantity10 = "5";
let quantity10Number = Number(quantity10);
console.log(typeof quantity10Number);
console.log('The expected quantity is: ' + quantity10Number);


/*
Problem 11 — Calculate Cart Total
An e-commerce application provides:
let price = "799";
let quantity = "2";
let discount = "100";
Calculate:
(price × quantity) - discount

Expected Output:
1498
*/
let price3 = "799";
let quantity3 = "2";
let discount = "100";
let discountedTotalPrice  = (price3 * quantity3) - discount;
console.log(discountedTotalPrice);
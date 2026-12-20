/*Assignments On Operators
=============================
Guess the output?
---------------------
1.console.log(1 + "2" + 3); // "123"
//1 + "2" = "12"
//"12" + 3 = "123"

2.console.log(1 + 2 + "3"); //33
//1 + 2 = 3
//3 + "3" = "33"

3.console.log("5" * true);//5
//"5" * true = 5 * 1 = 5

4.console.log(10 > 5 > 1);//false
//10 > 5 = true
//true > 1 => 1 > 1 = false

5.let a = 2;
    let b = a++ + ++a;
    console.log(a, b); // 4 6
//a=2
//b = 2 + ++a , a=3
//b = 2 + 4, a=4
//b=6, a=4

6.let a = 3;
console.log(a++ + a++ + ++a); //13
//a=3
//a++ + a++ + ++a
//3 + a++ + ++a , a=4
//3 + 4 + ++a, a=5
//3 + 4 + 6 , a=6
//13

7.console.log(5 * 2 == "10"); //true
//5 * 2 = 10
// 10 == "10" => true

8.
let x = 1;
let y = ++x + x++ + x;
console.log(x, y); //3 7
//x=1
// y = ++x + x++ + x
// y = 2 + x++ + x , x=2
// y = 2 + 2 + x, x=3
// y = 2 + 2 + 3, x=3
// y=7, x=3

9.console.log(10 > 5 && 20 < 30);// true
//10 > 5 && 20 < 30
//10 > 5 = true
//20 < 30 = true
// true && true = true

10.console.log(null || undefined || "Playwright");//"Playwright"
//null => false
// undefined => false
// "Playwright" => true
// || returns the first truthy operand , if no truthy operand it returns the last operand 
*/
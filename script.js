// Task-1

// function one(){
//     console.log("Hello World");
// }
// one()

// Task-2

// function two(name){
//     console.log(`welcome ${name}`);
    
// }
// two("Sridhar")

// Task-3

// function add(a,b){
//     return a+b
// }
// let value1 = add(5,6)
// console.log(value1);


// Task-4

// let number1 = prompt("type any number")

// function num1(a){
//     if(a%2 === 0){
//         console.log("even number");
        
//     }else{
//         console.log("odd number");
        
//     }
// }
// num1(number1)

// Task-5

// let givenval = 5

// function square(b) {
//      return b * b
    
// }
// let value2 = square(givenval)
// console.log(value2);

// Task-6

// function largestvalue(a,b,c){
//     if(a >= b && a >= c){
//         console.log(a);
//     }else if( b >= a && b >= c){
//         console.log(b);
//     }else{
//         console.log(c); 
//     }
// }
// largestvalue(10,8,12);

// Task-7

// function default1(age = 18){
//     return age
// }
// console.log(default1());

// Task-8

// function fullname(firstname,lastname){
//     return ` ${firstname} ${lastname}`
// }
// console.log(fullname("Sridhar","Sri"));

// -------------------------------- Section-2 --------------------------------

// Task-9

// function multiply(a,b,c){
//     return a*b*c;
// }
// console.log(multiply(2,3,4));

// Task-10

// function demo(){
//     if(true){
//         var a = 10
//         let b = 20
//         const c = 30
//     }
//     console.log(a);
//     console.log(b);
//     console.log(c);
// }
// demo()

// Task-11

// function nested(){
//     console.log("nested");
//     function inner(){
//         console.log("inner");
//     }
//     inner()
// }
// nested()

// function outerfunction(name){
//     function innerfunction(){
//         return `welcome ${name}`
//     }
     
//     return innerfunction()
// }
// console.log(outerfunction("sridhar"));

// Task-12

// var value3 = 5

// function global(){
//     return value3
// }
// console.log(global());

// Task-13

// function block(){
//     if(true){
//         let b = 20
//     }
//     console.log(b);
    
// }
// block()

// Task-14

// console.log(x);
// var x = "global scope"

// let y = "block scope"
// console.log(y);

// ----------------------------- Section-3 ---------------------------------

// Task-15

// let anonymous = function(name){
//     return name
// }
// console.log(anonymous("sridhar"));

// Task-16

// let arrow = (name) => {
//     return name
// }
// console.log(arrow("sri") );

// Task-17

// let singlereturn = (name) =>  name
// console.log(singlereturn("sridharSri") );

// Task-18

// let function1 = function (name1){
//     return name1
// }
// console.log(function1("spike"));

// Task-19

// function normal(){
//     console.log("normal function");
// }
// normal()

// let arr = () => {
//     console.log("arrow function");
// }
// arr()

// Task-20

// (function() {
//     console.log("Executed immediately");  
// })()

// -------------------------------------- Section-4 ------------------------------------------

// Task-21

// function one(inside,a,b){

//     console.log(a+b);
//     inside(10,20);
// }

// function two(c,d){
//     console.log(c+d);
    
// }
// one(two,5,3);

// Task-22

// function add(a , b){
//     return a + b;
// }

// function sub(a , b) {
//     return a-b;
// }

// function multi(a, b) {
//     return a * b;
// }

// function calculator(a,b, operation){
//     return operation(a, b)
// }

// let num1 = 10
// let num2 = 3

// console.log("addition :",calculator(num1,num2,add));
// console.log("subctraction :",calculator(num1,num2,sub));
// console.log("multiplication :",calculator(num1,num2,multi));

// Task-23

// function fun1(){
//     console.log("function-1");
// }


// function fun2(){
//     console.log("function-2");
// }
// fun1(fun2())

// Task-24

// Task-25

// ------------------------------- Section-5 --------------------------

// Task-26

function addition(e) {
  return function(f) {
      return function(g) {
          console.log(e+f+g);
          
        };
    };
}
addition(1)(4)(5);

// Task-27

function multiply(h) {
  return function(i) {
      return function(j) {
          console.log(h*i*j);
          
        };
    };
}
multiply(1)(4)(5);

// Task-28

function greet (f){
    return function(g){
        return function(h){
            console.log(`${f} ${g} ${h}`);
            
        }
    }
}
greet("hello")("sri")("good morning")

// ------------------ Section-6 ----------------------

// Task-29

function* generator(){
    yield "hii"
    yield "hello"
    yield "welcome"
}

let genMsg = generator()

// console.log(genMsg.next().value);
// console.log(genMsg.next().value);
// console.log(genMsg.next().value);

// Task-30

for ( let msg of genMsg){
    console.log(msg);
    
}

// Task-31

function* infinite(){
    let num=1
    while (true) {
        yield num++;
    }
}
const numbers = infinite()
console.log(numbers);
let count = 0
for (let  b of numbers){
    console.log(b);
    count++;
    if (count === 5) break;
}

// Task-32

let box1 = [1,2,3]
let box2 = [4,5,6]

let mrg = [...box1,...box2]
console.log(mrg);

// Task-33

let box3 = {
    brand : "BMW",
    model  : "s1000rr",
    price: 240000
}
let box4 = {
    brand : "BMW",
    model  : "M1000rr",
    price: 300000
}

let update = {...box3,...box4}

console.log(update);

// Task-34

let box5 = [1,2,3]
let box6 = [4,5,6]

let merge = [...box1,...box2,7,8,9]
console.log(mrg);

// Task-35

function rest1(a,b,...c){
    return a+b
}
console.log(rest1(1,2,3,4,5,6));



// Task-36

function rest2(a,b,...c){
    return c
}
console.log(rest2(1,2,3,4,5,6));

// Task-37

// Task-38

let day = 7

switch(day){
    case 1 : alert("sunday") ;  break;
    case 2 : alert("monday") ;  break;
    case 3 : alert("tueday") ;  break;
    case 4 : alert("wedday") ;  break;
    case 5 : alert("thursday") ;  break;
    case 6 : alert("friday") ;  break;
    case 7 : alert("saturday") ;  break;

    default : alert("good day")
}

// Task-39

function calc(a,b,operator){
let result;

switch(operator){
    case '+' : result = a + b ;  break;
    case '-' : result = a - b ;  break;
    case '*' : result = a * b ;  break;
    case '/' : result = a / b ;  break;

    default : return "invalid operator"
}
return result
}

console.log(calc(10,5,'*'));


// Task-40

function Grade(score) {
    if (score >= 90) {
        return "A";
    } else if (score >= 75) {
        return "B";
    } else if (score >= 50) {
        return "C";
    } else {
        return "Fail";
    }
}

console.log(Grade(95)); 
console.log(Grade(80));
console.log(Grade(60)); 
console.log(Grade(40)); 
// var, let or const

// global scope

// a = 30;

// console.log(a)

// var a = 10;

// let

// console.log(a)

// let a = 10;

// function sayHello(){
//     console.log("helloo!!!!")
// }

// sayHello()

// // function expressions
// var sayHello = function (){
//     console.log("helloo!!!!")
// }

// console.log(c)

// const c = "hello"

//differences between let, var and const

// Scope

// var -> function scoped
// let, const -> block scoped

// {
//   const a = 10;
// //   console.log(a)
// }

// console.log(a);

// function printInfo(){
//     var a = 10;

//     if(a === 10){
//         console.log(a);
//         let b = 10
//     }

//     console.log(b)
// }

// printInfo();

// var a = 20;

// function printSomething(){
//     let name = "Abhay";
//     console.log("Hi", name)
// }

// printSomething()

// function outer(){
//     let name = "Hi I am outer"

//     // console.log("outer fn context",name)
//     console.log(username)

//     function a(){
//         var username = "lpu"
//         console.log("a",name);
//     }

//     console.log("after function scope", username)

//     // function b(){

//     //    console.log("b",name)
//     // }

//     a()
//     // b()

// }

// outer()

// let vs const

// const a;

// console.log(a)

// let a = 10;
// let b = "10";

// // first if block
// if(a == b){
//     console.log(" == Yes")
// }else{
//     console.log("== NO")
// }
// // second if block
// if(a === b){
//     console.log("=== YES")
// }else{
//     console.log("=== NO")
// }

// WEBAPIS -> functions given by browsers

// console.log("A")

// setTimeout(() => {
//     // task
//     console.log("Settimeout called")
// }, 0)

// // promises

// Promise.resolve().then(() => {
//     console.log("Promise Called")
// })

// console.log("B")

// const arr1 = [1,2,3];

// // const arr2 = [4,5,6]

// const arr3 = [...arr1, 4, 5, 6]

// // [1,2,3,4,5,6]

// console.log(arr3)

// rest operator

// function printDetails(name, age, ...details){
//     console.log(name);
//     console.log(age)
//     console.log(details)
// }

// printDetails("John", 20, "nyc", "doe")

// You want to log in a user

// user details

// const user = {
//     username : "John",
//     lastName : "Doe",
//     city: "NYC",
//     password : "123"
// }

// const {password, ...rest} = user;

// console.log(rest)

//closures

// function outer(){
//     let name = "john doe";

//     function inner(){
//         console.log(name)
//     }

//     return inner()
// }

// const printName = outer()

// console.log(printName)

// function makeFunc() {
//   const name = "John";

//   function displayName() {

//     console.log(name);

//   }
//   return displayName;
// }

// const myFunc = makeFunc();
// myFunc();

// array

// const arr = [1,2,3,4,5];

// arr.map(function(item) {
//     console.log(item)
// })

// callback -> when we pass function as a parameter or argument to
// another func

// Pure functions

// Not a pure function

// const nums = [1,2,3,4,5];

// const alterNums = () => {
//     const result = [...nums, 6,7,8,9,10]
//     console.log("result from alterNums", result)
// }

// console.log("Before calling alterNums()", nums)

// alterNums()

// console.log("After Calling alterNums()", nums)

const person1 = {
  name: "Akshay",
  age: 20,
  city: "Gurgaon",
};

const person2 = {
  name: "Aryan",
  age: 21,
  city: "Kolkata",
};

function printDetails(bloodGroup) {
  console.log(`Hi my name is ${this.name} and my age is ${this.age} and I am
        from ${this.city} having bloog Group : ${bloodGroup}`);
}

// how call() works

// printDetails.call(person2, "B+");
// printDetails.apply(person2, ["B+"]);

const printInfo = printDetails.bind(person1, ["B+"])
// console.log(printInfo)
printInfo()
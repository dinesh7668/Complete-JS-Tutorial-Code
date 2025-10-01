



// let a = 390;
// if (1) {

//     let a = 10;  // this a is only accessible in this scope not the outside of thiss scope
//     const b = 20;
//     // console.log("inner a", a);


//     // var c = 30;    // so we don't use var as its cons
// }

// // console.log(a);   // a is not defined
// // console.log(b);  // b is not defined
// // console.log(c);    // the value of c will be shown on console which will create very confusion in developing phase

// // console.log(a); // 


// // nested scope
// function func1() {
//     const username = "Dinesh"

//          function func2() {
//              const website = "youtube "
//              console.log(username);  // yeah username is accessible because it is used inside its scope
//          }

//     console.log(website);  // here it will sohow an error -> website is not defined because we area accessing the website in the outside of it's scope
//     func2();
// }

// // func1();

// if(true){
//     const username = "Dinesh"
//     if(username === "Dinesh")
//     {
//         const website = " Youtube ";
//         console.log(website + username);
//     }
//     // console.log(website); 
    
// }

// console.log(username);

// // ************************************************************ Interesting *********************************************************
// console.log(addone(5));   // it will execute without any error because it is the right syntax, we can call fns before declaring them

// function addone(num){
//     return num + 1;
// }


// console.log(addtwo);   // here it wil show an error because we are storing the value of the function in a variable and we can't access the variables before declaration
// const addtwo = function(num){       // it is a concept related to hoisting
//     return num + 2;
// }

// Arrow function
const chai = ()=>{
    let username ="Dinesh"
    console.log(username);
    
}
chai()

// basic format of arrow function : () => {}

// const addTwo = (num1, num2) => {
//     return num1+num2;
// }

console.log(addTwo(3,4));

const addTwo = (num1, num2) => num1 + num2 // implicite return, no need to use paranthesis



function sayMyName() {
    console.log("D");
    console.log("I");
    console.log("N");
    console.log("E");
    console.log("S");
    console.log("H");
}

// sayMyName();
// function sum(num1, num2){         // here num1 & num2 are the parameters
//     console.log(num1 + num2);
    
// }

// sum(3,4);  // the values passed by a function call are called the arguments
// sum(3,"4");  // gives 34 because 4 is treated as sa string
// sum(3,"a");

  function sum2(num1, num2) {
    let result = num1 + num2;
    return result;
  }

// const result = sum(5,6);  
// console.log("Result",result);  // here the function is not returning any value so the value in result var will be indefined

const result = sum2(5,6);  //

// console.log("Result ",result);

// function loginUserMessage(username){
//    if(username === undefined){
//       console.log("Please pass the username as an argument");
//    }
//    else{
//        return `${username} just logged-in`
//    }
function loginUserMessage(username){
   if(username === undefined){       // we can also write the condition as (!username)
      console.log("Please pass the username as an argument");
      return;  // will go out of the function block
   }
    return `${username} just logged-in`
}
// console.log(loginUserMessage("Dinesh"));
// console.log(loginUserMessage());  // here undefined will be shown due to not passing any value


// rest operator for passing multiple values through a function arguments

function restFunc(val1, val2, ...num1){     //Here (...) works as a rest operator that is used to handle multiple parameters passes on the function call
  return num1;
}

// console.log(restFunc(100,200,300,500,5000));  // The rest operator converts the rest of the parameters into an array

// Passing object through a function in js

const obj4 = {
  username: "Dinesh",
  price:595
}

function objecthab(anyObject){    
  console.log(`Username is ${anyObject.username} and the price is ${anyObject.price}`);
  
}

// objecthab(obj4);  // passing a predefined function 

// objecthab({username:"Hitesh",price:345})  // creating an object and passing through a function

// same as objects we can pass the arrays too

const arr = [12,34,45,65,7,45];
function arrHandle(array){
   console.log(array[3])
}

// arrHandle(arr)  // predefined array by the name of the array
arrHandle([10,20,30,40,50,60])   // we can also pass a new array as direct passing


console.log("Hello");

/* there are two types of memory 
   1.Stack memory -> used in premitive data types.
                  -> when a variable is declared then a copy of that is given to you.


   2.Heap memory  -> used in all the non primitive data types.
                  -> when we define a object or any other non primitive data type then in heap memory the actual memory reference is given. (the original values will we directly affected while making changes)
*/


let myName = "Dinesh Pal";
let anotherName = myName;

// here the copy of myName var is given to anotheName so while making the changes in anotheName ariable will not affect the myName Variables value.

anotherName = "Arjun the LLM"
console.log(anotherName);
console.log(myName);

let userOne = {
    user: "abc@gmail.com",
    name: "sohit",
    age: 21
}

let userTwo = userOne;   // here the actual reference is given to userTwo from userOne.

userTwo.user = "xyz@gmail.com";    // here the we are updating the value of userTwo but userTwo has actual the reference of userOne so the value of user one will also be affected.
console.log(userOne.user);
console.log(userTwo.user);


/* 5. String */
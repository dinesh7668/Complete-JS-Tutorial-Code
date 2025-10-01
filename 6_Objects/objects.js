// ******************* PART 1 ******************* 
// // started from 3:45:00 ++
// // there are two ways of declaring an object

// //1. Singleton
// //2. object literals , we'll discuss about it in this lecture

// const js_user = {
//     name : "Dinesh",      // here the name is treated as a string by default
//     "full name": "Dinesh Pal sanatani",  // there is no way to access this value by the dot operator
//     age: 20,
//     is_present: true,
//     location: "Bareilly"
// }
// // Accessing data from object 

// console.log(js_user.name);  // is correct but outdated.
// // console.log(js_user[name]) // here it will show an error because the name is being trerated as a string
// console.log(js_user["name"]);
// // console.log(js_user.full name); not valid
// console.log(js_user["full name"]);  // correct and only valid syntax to access these type of values


// const mySymb1 = Symbol("key1");
// const mySymb2= Symbol("key2");

// const user2 = {
//     [mySymb1] : "key1Symb",   // way of declaring a symbol in an object.
//     email: "dinesh@google.com"
// }
// // updating a value of an object -
// user2.email = "Dineshpal@gmail.com"; // overriding or updating the values of the objects
// console.log(user2["email"])

// // Disabling the updation in an object
// Object.freeze(user2);
// user2.email = "dineshpa768@gmail.com";
// console.log(user2["email"])  // will not show any error here but the changes will not be applicable after freezing the object



// js_user.greeting = function(){
//     console.log("Hello User ");
// }
// js_user.greeting2 = function(){
//     console.log(`Hello User ${this.name}`);
// }

// console.log(js_user.greeting());
// console.log(js_user.greeting2());

// ******************* *********PART 2 *************************** 
// STARTS AT 4:04:00 something
// singleton declaration or constructor declaration

// const tinderUser = new Object()   // Singleton Objeect
// const tinderUser = {}                //^Both the declarations are correct, But this one is non-Singleton
// tinderUser.id = "abc123"
// tinderUser.name = "Samm"
// tinderUser.isloggedIn = false
// // console.log(tinderUser);

// const regular_user = {
//     email: "abc123@gmail.com",
//     fullName: {
//          userFullName :{         // Nesting of the objects regular_user => fullName => userFullName.
//             firstName: "samm",
//             lastName: "Hamilton"
//          }
//     }
// }
// Accessing nesting objects values
// console.log(regular_user.fullName.userFullName.firstName)  // we can access the nesting values using .(dot operators)

// // combinig two objects
// const obj1 = {1: "a",2: "b"}
// const obj2 = {3: "c",4: "d"}

// // method 1
// const obj3 = {obj1, obj2}
// console.log(obj3)

// // method 2  , perfectly merges the values of multiple objects
// const newObj = Object.assign({}, obj1, obj2); 
// console.log(newObj);

// // method 3 using spread operator (latest, most comoon, useful & easy to understand)
// const objectNew = {...obj1, ...obj2}  // it's like merging arrays using spread operator
// console.log(objectNew)

// Array of objects
// const users = [
//     {
//         id: 1,
//         email: "abc@google.com"
//     },
//     {
//         id: 2,
//         email: "h@gmail.com"
//     },
//     {
//       id: 3,
//       email: "s@gmail.com"
//     },
//     {
//        id: 4,
//        email: "f@gmail.com"
//     }
// ]

// console.log(users[2].id)
// console.log(users[1].email)

// console.log(tinderUser)

// console.log(Object.keys(tinderUser));  // return the array of the keys available in the given object, we can perform loops or other ops on them
// console.log(Object.values(tinderUser)); // return the array of the values available in the given object
// console.log(Object.entries(tinderUser)); // return the array of the arrays of the keys and values available in the given object


//*************************** PART 3****************************** */
// Time Stamp 4:20:00 something
//        De-structuring

const course = {
    courseName: "JS in Hinglish",
    price: 999,
    faculty: "Hitesh Chaudhary"
}

// Accessing in different way
// const {faculty} = course;

// console.log(faculty);  // Accessing objects value without the reference

const {faculty : teacher} = course;   // we can rename keys according to us
console.log(teacher);      // same result


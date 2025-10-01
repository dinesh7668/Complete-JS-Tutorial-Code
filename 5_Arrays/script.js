// const myArr = [1, 2, 3, 4, 5];
// console.log(myArr);
// console.log(myArr[2]);

// // methods on arrays
// myArr.push(6); // adds the num 6 at the end of the array
// console.log(myArr);

// let popped = myArr.pop();  // removes the last element fropm the array (The last element is deleted permanently) and returns it
// console.log(popped); 
// console.log(myArr); 

// myArr.unshift(5);  // adss an element at the beginning of the list or array, opposite of oush operation
// console.log(myArr);
// myArr.shift();    // Removes the first element from the list, opposite of pop
// console.log(myArr);

// console.log(myArr.includes(9)); // returns a boolean value after checking the existance of the paramrter in the lust.
// console.log(myArr.indexOf(4))  // returns the value of the index of the given value if the value is not present in the list then it returns a negative value

// const newArr = myArr.join();
// console.log(myArr, typeof myArr);
// console.log(newArr, typeof newArr);

// console.log("**********************************************")

// console.log("Original list ",myArr)
// const newa1 = myArr.slice(1,3) // returns a section/portion af a list, doesn't count the upper limit as 3 in this case
// console.log("Slice ",newa1)
// console.log("Original list ",myArr)
// const newa2 = myArr.splice(1,3) // it returns the portion of the list including the upper range of thr parameters, MI - The part is separated from the list is also removed from the list

// console.log("Splice ",newa2)
// console.log("Original list ",myArr)

//  const marvel_heroes = ["ironman", "spiderman","thor", "captain america"];
//  const dc_heroes = ["superman", "batman", "joker", "catwoman"];
// //  marvel_heroes.push(dc_heroes); // here the first array takes the second aarray as the another value.
// //  console.log(marvel_heroes)

//  // we can use concat method for better understanding

//  const all_heroes = marvel_heroes.concat(dc_heroes);
//  console.log(all_heroes);

//  const all_new_heroes = [...marvel_heroes, ...dc_heroes]  //(drop operator) drops the elements of the arrays indivisually. better and mush useful than concat because we can use multiple arrays or lists using drop operator separated by the commas.
//  console.log(all_new_heroes)

 const another_array = [1,2,3,4,[4,6,4],5,6,[8,9,5,6,[4,5,6]]];
 const usable_another_array = another_array.flat(Infinity); 
  // here .flat is used to combine all the inner arrays in a list and here infinity is the depth of the arrays -> array inside an array which is also inside an array so here the depth will be 2. 
 console.log(usable_another_array);


 console.log(Array.isArray("Dinesh")); // returns true or false after checking the parameter is array or not
 console.log(Array.from("Dinesh")); // makes an array of the given parameter value, if not able to convert into an array then iot returns an empty array

 console.log(Array.from({name: "Dinesh"}));  // here it will return an empty array

 let score1 = 100;
 let score2 = 200;
 let score3 = 300;

 console.log(Array.of(score1, score2, score3)); // .off makes the array using the multiple variables values combining them together.
 
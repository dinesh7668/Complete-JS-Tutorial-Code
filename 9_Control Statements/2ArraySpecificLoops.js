// For of loop
// let arr = [1,2,3,4,5]

// for (const element of arr) {
//     console.log(`${element}`)  // easy syntax no incre/decre/conditions required
// }

// it can also be applied on strings 
// const str = "Hell world"
// for( const ele of str){
//     console.log(`${ele}`)
// }

// to remove spaces
// const str = "Hell world"
// for( const ele of str){
//     if(ele === " "){
//         continue;
//     }
//     console.log(`${ele}`)
// }

//Maps  -> Map is an object in itself, holds key value pairs, keeps the order of enteries, No duplicate entery is possible

// const map = new Map()
// map.set('IN', 'India')
// map.set('AUS', 'Australia')
// map.set('USA', 'United States of America')
// map.set('FR', 'France')
// map.set('IN', 'India')   // no duplicate entry possible


// console.log(map)

// Applying loops on maps

// for(const key of map){
//     console.log(key)  // key returns the array of a single entry in form of key value pair
// }

// to print in non array and key value pair form
// for(const [key, value] of map){
//   console.log(`${key} :- ${value}`)
// }

// for of loop on objects
// let obj = {
//     'game1' : 'Free Fire',
//     'game2' : 'COC',
//     'game3' : 'Snake Game'
// }

// for(const val of obj){  // error -> objects are not iteratable
//     console.log(val)
// }


// const myobj = {
//     'js' : 'JavaScript',
//     'cpp' : 'c++',
//     'rb' : 'ruby'
// }

// here we need for in loop to iterate the objects
// for (const key in myobj) {
// //    console.log(key)   // it will show the keys of the objects
// //    console.log(myobj[key])  // gives the values of the objects
//     //   console.log(`${key} :- ${myobj[key]}`)  // prints in key value pairs form
    
// }

// for in loop on arrays
// const arr = ['js','cpp','py','java','rb']
// for(const e in arr){   // for in loop picks the key or index instead of directly the value
// //   console.log(e)  // prints the indexes 
//   console.log(arr[e])
// }

// trying to apply for in looop on map
const map = new Map()
map.set('IN', 'India')
map.set('AUS', 'Australia')
map.set('USA', 'United States of America')
map.set('FR', 'France')
map.set('IN', 'India')   // no duplicate entry possible


// for(const e in map){    // map is not iteratable so we can't write map like this
//     console.log(e) 
// }

// Most used loop -> for each loop, it is a high order function
const coding = ['js','cpp','py','java','rb']

// coding.forEach(function (item) {   // in callback fns we dont have their names
//    console.log(item)
// })   // for each loop performs specific operations on the every element of the array

// coding.forEach((item) => {
//     console.log(item)          // pasing arrow function 
// } )

// function print(item){
//     console.log(item)
// }

// coding.forEach(print)  // no need to call full as print(), just referencis enough

// coding.forEach( (item , index, arr) => {
//     console.log(item, index, arr)   // in for eac loop there are three arguments passed as item, index and the access of whole array.
// } )


// performing ome operations on objects inside an array
const myCoding = [
    {
        'languageName' : 'JavaScript',
        'fileName' : 'js'
    },
    {
        'languageName' : 'Java',
        'fileName' : 'java'
    },
    {
        'languageName' : 'Python',
        'fileName' : 'py'
    }
]

myCoding.forEach( (item) => {
  console.log(item.languageName, item.fileName)  // here are call all the objects 'item' so by the object name we can access other properties or values
} )
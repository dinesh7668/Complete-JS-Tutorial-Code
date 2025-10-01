// const coding = ['js','cpp','py','java','rb']

// const value = coding.forEach( (item) => {
//              console.log(item)
// } )

// console.log(value)  // bu defalt doesnot returns a value, you have to manly return a value you want

 const nums = [1,2,3,4,5,6,7,8,9,10]

// const val = nums.filter( (num) => { //returns the elements which matches the conditions
//     if(num > 4 && num < 6)
//     {
//         return num;
//     }
//  } )

//  console.log(val)
const val = nums.filter( (num) => (num > 4))  // returns an array of the nbers greater than 4

 console.log(val)

 // by only for each

 let newarr = []
 nums.forEach((num) => {
    if(num>4){
        newarr.push(num)
    }
 })
 console.log(newarr)
// const nums = [1,2,3,4,5,6,7,8,9,10]

// const newNums = nums.map( (num) => num + 10 )
// // console.log(newNums)

// // Chaining -> using multiple methods at a single time
// const newArr = nums.map((val) => val*10).map((num) => num+1).filter((values) => values>40)
// console.log(newArr)

// **************reduce method ********************
// gemerally used to add or perform other operations on the items of a list or array
const myArr = [1, 2, 3, 4]
const total = myArr.reduce(function (acc, currval) {
    console.log(`Accumulator :- ${acc} and current value :- ${currval}`)
    return acc + currval
}, 0)
console.log(total) 

// by arrow function

let newtotal = myArr.reduce(  (acc, currrval) => (acc + currrval) ,0)
console.log(newtotal)

let shoppingCart = [
    {
        itemname : 'headphones',
        price : 999
    },
    {
        itemname : 'Speaker',
        price : 1299
    },
    {
        itemname : 'charger',
        price : 3499
    },
    {
        itemname : 'case',
        price : 1699
    },
]

let totalBill = shoppingCart.reduce( (acc, item) => (acc + item.price), 0 )
console.log(totalBill)
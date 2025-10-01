// 1. For loop
// let array = [1,2,3,4,5,6]
// for (let i = 0; i < array.length; i++) {   // basic looping struvture
//     const element = array[i];
//     console.log(`${element}`)
// }

// for (let i = 1; i <= 10; i++) {   // nested loop structure
//     console.log(`outer loop value ${i}`)
//       for (let j = 1; j <= 10; j++) {
//         // console.log(`inner loop value is ${j} `)
//         console.log(`${i} * ${j} = ${i * j}`);

//       }
    
// }

// let myArr = ['batman', 'superman', 'flash']
// for (let index = 0; index < myArr.length; index++) {
//     const element = myArr[index];
//     console.log(`${element}`)
    
// }

// Keywords
 //. break and Continue

//  for (let i = 1; i <=10; i++) {
//      if(i == 5){
//          console.log(`5 detected`);
         
//          break;        // it is used to break the flow of any control or forcefully terminates the control
//         }
//         console.log(`${i}`)
//  }

//  for (let i = 1; i <=10; i++) {
//      if(i == 5){
//          console.log(`detected the number 5`);
         
//          continue ;       // it is used to skip a specific iteration for a single time or flow of control control
//         }
//         console.log(`${i}`)
//  }

//  While loop

// let i = 5;
// while(i <= 10)   // condition declaration
// {
//     console.log(`${i}`);   // executable ststement
//     i++;         // increament or decreament
    
// }

// Applying while loop on arrays
// let arr = ["flash",'superman','batman']
// let i = 0
// while(i < arr.length){
//     console.log(`${arr[i]}`)
//     i++;
// }


// Do while loop   // a special kind of while loop which runs atleast once without checking whether the condition is true of false
let score = 1;
 do{
og(`Score console.lis ${score}`)
score++
 }while(score<10)
console.log("Hello");

const name = "Dinesh Pal ";
const counter = 89;

console.log(name + counter +" This is extra");  // this the old fashion.

// Strings interpolation->

console.log(`Hello my name is ${name} and my counters value is ${counter} ,this is not in script`);  // modern way, 
// more readable and widely used by devs

// we can also define the strings by invoking the class object for the strings

const gameName = new String(`Assasin-creed`);
console.log(gameName);
console.log(gameName[0]);


console.log(gameName.length);
console.log(gameName.charAt(5));
console.log(gameName.indexOf('c'));

let newss = gameName.substr(0,6)
console.log(newss);

let slicestr = gameName.slice(-9,5);
console.log(slicestr);

const newstr1 = "      Dinesh                   "
console.log(newstr1);
console.log(newstr1.trim());   // trim removes the white spaces from the starting and the ending of a string.

const url = "https://dineshpal.com/contact%20us"
const newUrl = url.replace('%20','-')
console.log(newUrl);

console.log(url.includes('dinesh'));







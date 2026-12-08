//  Primitive

//  7 types : String, Number, Boolearn, null, undefined, Symbol, BigInt

const score = 100 //number 
const scoreValue = 100.3 //number 

const name ='Aman' // string 

const isLoggedIn = false //boolean hota hai
const outsideTemp = null // data type jo hoga object hoga 
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId);

// const bigNumber = 3456543576654356754n bigint aise define hota hai last mai n likh ke 



// Reference (Non primitive)

// Array, Objects, Functions

const heros = ["shaktiman", "naagraj", "doga"]; // array ka datatype object aa rha hai
let myObj = {
    name: "hitesh",
    age: 22,
}

const  myFunction= function(){
    console.log("Hello world");
}

console.log(typeof name);

// https://262.ecma-international.org/5.1/#sec-11.4.3
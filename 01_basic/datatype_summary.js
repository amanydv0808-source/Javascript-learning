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




//memory in java script 
//two type : stack (primitive datatype )  and heap (non primitive datatype)

// let Alastname= 'Singh'

// let Blastname= Alastname

// console.log(Blastname)

// Blastname='Yadav'
// console.log(Blastname)
// console.log(Alastname)
// // from above it is verifed that changes made in copy doesnot change original value 
//primitve data type are stored in stack only copy of value is given ,original value is saved


let user1={
    email:"ansm48@gmail.com",
    upi:"ans@yld"
}


let user2=user1

console.log(user2)


user2.email='Aman234@gmail.com'

console.log(user1.email)
console.log(user2.email)


//changes made in copy ,changes the original valuee as reference is passed orginal 
//address of user1 is given to user2 ,this is non primitive datatype and stored in heap.
const name="Aman"
const repocnt= 20
//old way and not more readable
// console.log(name + repocnt +" Yadav")

//modern way to concate the string 
// console.log(`Hello my name is ${name} and my repocount is ${repocnt}`)


// another way to declare the string using new keyword
const gameName = new String('Real cricket')  //object hai key value pair mai hoga 
// console.log(gameName);
// console.log(gameName.__proto__);

// console.log(gameName[7])

// console.log(gameName.length);
// console.log(gameName.toUpperCase())
// console.log(gameName.toLowerCase())
// //string is primitive type so changes made on string does not change the original string 
// console.log(gameName.replace(' ','-'))


// const anotherstring = "  Aman   "
// console.log(anotherstring.trim())
// console.log(anotherstring.trimEnd())
// console.log(gameName.substring(0,4))//4 not included only upto 3 output is there 

// const newstring = gameName.slice(-12,7);
// console.log(newstring)

const url = "///C:/Users/Aman5/Downloads/25U020072COALAB1.pdf"
console.log(url.includes('Aman'))
console.log(url.includes('AMan')) // it is langauge senstivity 





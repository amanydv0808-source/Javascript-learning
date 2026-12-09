 const score=400
//  console.log(score);

 const balance= new Number (100);
//  console.log(balance);

//  console.log(balance.toString().length);
//  console.log(balance.toFixed(2));


  const othernumber = 24.58302
//  console.log(othernumber.toPrecision(3)) //used for rounding of the number upto required place 
//  console.log(othernumber.toPrecision(2)) //output =25

//  console.log(othernumber.toPrecision(1))//output=2e+1

 const hundred = 1000000
//   console.log(hundred.toLocaleString())  //by default us based krega 
//  console.log(hundred.toLocaleString('en-IN')) // indian style mai comma lagayega

// console.log(Number.MAX_VALUE)


//  +++++++++++ MATHS +++++++++++++

//MATHS ITSELF A OBJECT BHUT SARE PROPERTY AUR FUNCTION HOTE HAI ISS MAI 

// console.log(Math)
console.log(Math.abs(-5))
console.log(Math.floor(23.90))
console.log(Math.ceil(23.1))

console.log(Math.random()) //koi bhi random value dega 0 sa 1 ke beech mai 
console.log(Math.random()*10)
//zero ko avoid krne ke liye plus 1 krr dete haiii

console.log(Math.floor((Math.random()*10)+1))


// agr range chahiye random value ki jaise 20 sa 30 mai toh
// floor iss liye use krr rhe ek integer value mil jaye 
const min =20
const max=30

console.log(Math.floor((((Math.random()*(max-min+1)))+ min)))
 


 
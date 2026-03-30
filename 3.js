// Topic ---> Everything about loop

// for (let i = 0 ; i<=10; i++){
//   console.log(i)
// }

//  //---> It Goes to infinite Loop and crash the Browser
// for (let i = 0 ;;){
//   console.log(i)
// }

// // ---> It Goes to infinite Loop and crash the Browser
// for (var i = 1; i<10;){
//   console.log(i)
// }

// // ---> It Goes to infinite Loop and crash the Browser
// for (var i = 1;;){
//   console.log(i)
// }

// // ---> It Goes to infinite Loop and crash the Browser
// for (;;){
//   console.log("hello")
// }

// // Q---> Sum of N natural number
// let number = Number(prompt("Enter the num"))
// let sum = 0
// for (let i = 0  ; i<= number; i++){
//   sum +=i
// }
// console.log(`The sum of the number from 0 to ${number} is ${sum}`)

// Q---> Sum of N natural number
// let number = prompt("Enter the num");
// if (number === null) {
//   console.log(`cancelled`);
// } else {
//   number = Number(number);
//   if (isNaN(number)) {
//     console.log(`Enter a valid input`);
//   } else {
//     if (number <= 0) {
//       console.log(`Please Enter a postive integer greater than 0 `);
//     } else {
//       let sum = 0;
//       for (let i = 0; i <= number; i++) {
//         sum += i;
//       }
//       console.log(`The sum of the number from 0 to ${number} is ${sum}`);
//     }
//   }
// }

// // Q ---> Factorial
// let number =prompt("Enter the number")
// console.log("first")
// if (number === null) {
//   console.log("Cancled");
// } else {
//   number = Number(number);
//   if (isNaN(number)) {
//     console.log(`Please enter a vahlid number`);
//   }
//   if (number <= 0) {
//     console.log(
//       `Please enter the number greater than  0 and it should be positive`,
//     );
//   } else {
//     let ans = 1;
//     for (let i = 1; i <= number; i++) {
//       ans *= i;
//     }
//     console.log(`The factorial of ${number} is ${ans}`);
//   }
// }


// // Q  --> Factors of number
// let number = prompt("Enter a number")
// if (number ==null){
//   console.log("Cancelled")

// }
// else{
//   if(isNaN(number)){
//     console.log("Inavlid input please enter a number")
//   }
//   else{

//     let num = Number(number)
//     if(num>0){
//       let factorsArray = [num]
//       for(i= 1; i<=Math.floor(num/2) ; i++){
//         if(num%i===0){
//           // console.log(i)
//           factorsArray.push(i)
//         }
//       }
//       console.log(factorsArray)
//     }

//   }

// }


//  //Q ---> Prime Numbers
// let number = prompt("Enter a number")
// if (number ===null){
//   console.log("Cancelled")
// }
// else{
//   if(isNaN(number)){
//     console.log("Inavlid input please enter a number")
//   }
//   else{
//     let num = Number(number)
//     let array = []
//    for (let i= 1 ; i<=num; i++){
//     if(num%i===0){
//       array.push(i)
//     }
//    }
// if(array.length>2){
//   console.log(`The Number ${num} is not prime`)
// }
// else {
//   console.log(`The Number ${num} is  prime`)
// }


// }
// }




// //Q ---> Prime Numbers
// let number = prompt("Enter a number")
// if (number ===null){
//   console.log("Cancelled")
// }
// else{
//   if(isNaN(number)){
//     console.log("Inavlid input please enter a number")
//   }
//   else{
//     let num = Number(number)
//   let isPrime = true
//   for(let i = 2 ; i<= Math.floor(num/2); i++){
//     if(num%i===0){
//       isPrime = false
//       break;
//     }
//   }
//   if(isPrime){
//     console.log(`The number ${num} is Prime`)
//   }
// else{
//     console.log(`The number ${num} is not Prime`)
// }
// }
// }





// //Q ---> Prime Numbers
// let number = prompt("Enter a number")
// if (number ===null){
//   console.log("Cancelled")
// }
// else{
//   if(isNaN(number)){
//     console.log("Inavlid input please enter a number")
//   }
//   else{
//   let  newnumber  = Number(number)
//    if(newnumber>0){
//     isPrime(newnumber)
//    }
//    else{
//     console.log(`The number ${number} should be greater than 0 `)
//    }
// }
// }
// function isPrime(n){
//   if(n<=1 ) return console.log(`Number ${n} is not prime`) // The numbers less than 2 is not consierdable as prime
//   if(n===2) return console.log(`Number ${n} is  prime`) //2 is only the even number that is prime
//     if(n%2===0)  return console.log(`Number ${n} is not prime`) // Any even number except two is not prime
//      // ---> Its mathematical proven that  if any number is not divisible by from 2 to their squareroot than it is prime ex - 37 squareroot(37)= 6.333 so if any number from 2-6.333 is not divinding 37 than it is prime
//     for (let i= 3; i<=Math.sqrt(n);i+=2){
//     if(n%i===0) return console.log(`Number ${n} is not prime`)
//     }
//      return  console.log(`Number ${n} is  prime`)
// }






//  // ## ---- > for and while pattern

// // for pattern -->
// for(start; end; change){
//   code
// }


// // while pattern -- >
// start ;
// while(end){
//   code
//   change
// }


//  while mein y nhi pata ki kitni bar kam karna hai but ye pata hai ki kab kam rokna hai




// //  ---> While Example
// var ans = prompt("kuch bhi likh do (exit for close")
// while(ans !=="exit"){
//   ans = prompt("kuch bhi likh do (exit for close")
// }



// // Q --> Sum of digit from 1-n  using while loop
// let number = prompt("Enter a number ")
// if(number ===null){
//   console.log(`Cancel Pressed`)
// }
// if(isNaN(number)){

//   console.log(`Please Enter a valid number `)
// }
// if(number <0){
//   console.log(`The entered number ${number } should be greater than 0 `)
// }
// let ans =0;
// let newnumber = Number(number)
// if(newnumber>0){
//   let i = 1;
//   while(newnumber>=i){
//     ans += newnumber
//     newnumber--
//   }
//   console.log(`The sum of the number from 1 - ${number} is ${ans}`)
// }


//  sum of digit using while loop 12345  = 1+2+3+4+5
let num = prompt("Enter a number ")
if(num===null){
  console.log(`Canceled Pressed`)
}
num = Number(num)
if(isNaN(num)) {

  console.log(`Please enter a valid number`)
}
if(num<0){  console.log(`Please Enter a number greater than 0 `)}
if(num>0){
  let orignalnum = num
  let ans = 0 ;
  while(num>0){
let lastdigit = num%10
ans = lastdigit+ ans
num = Math.floor(num/10)

  }
  console.log(`The answer of ${orignalnum} is ${ans} `)
}

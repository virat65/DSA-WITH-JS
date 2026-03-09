// Q1 ---> Voting System
// let age = Number(prompt("Enter Your Age"));
// console.log(age)
// if (isNaN(age)) {
//   console.log(`please enter a number`);
// } else if (age >= 18) {
//   console.log(`You can vote`);
// } else {
//   console.log(`You Cann't vote`);
// }

// Q2 --->Shopping Discount System with basic Approach
// let shopping = Number(prompt("Enter the shopping Amount"));
// let discount = 0;
// let discountamount = 0;
// let totalbill = 0;
// if (isNaN(shopping)) {
//   console.log(`Please Enter a valid amount in number`);
// }

// else if (shopping<0){
// console.log(`Enter a positive amount `)

// }else if (shopping > 0 && shopping <= 5000) {
//   totalbill = shopping ;
//   console.log(
//     `No Discount u have to pay full of the shopping amount that is ${totalbill}`,
//   );
// } else if (shopping > 5000 && shopping <= 7000) {
//   discount = 5;
//   discountamount = shopping / 100 * discount;
//   totalbill = shopping - discountamount;
//   console.log(
//     `after 5% discount on your shooping amount of RS ${shopping} ur total bill is ${totalbill}`,
//   );
// } else if (shopping > 7000 && shopping <= 9000) {
//   discount = 10;
//   discountamount = (shopping / 100) * discount;
//   totalbill = shopping - discountamount;
//   console.log(
//     `after 10% discount on your shooping amount of RS ${shopping} ur total bill is ${totalbill}`,
//   );
// } else if (shopping > 9000) {
//   discount = 20;
//  discountamount = (shopping / 100) * discount;
//   totalbill = shopping - discountamount;
//   console.log(
//     `after 20% discount on your shooping amount of RS ${shopping} ur total bill is ${totalbill}`,
//   );
// }

// Q2 --->Shopping Discount System with basic modern and good approach
// let shopping = Number(prompt("Enter the shopping Amount"));
// let discount = 0;
// let discountamount = 0;
// let totalbill = 0;
// if (isNaN(shopping)) {
//   console.log(`Please Enter a valid amount in number`);

// } else if (shopping < 0) {
//   console.log(`Enter a positive amount `);
// } else if (shopping > 0 && shopping <= 5000) {
//   discount = 0;
// } else if (shopping > 5000 && shopping <= 7000) {
//   discount = 5;
// } else if (shopping > 7000 && shopping <= 9000) {
//   discount = 10;
// } else if (shopping > 9000) {
//   discount = 20;
// }
// discountamount = (shopping / 100) * discount;
// totalbill = shopping - discountamount;
// console.log(
//   `after ${discount}% discount on your shooping amount of RS ${shopping} ur total bill is ${totalbill}`,
// );

// Q3 ---> Electricity Bill System basic approach
// let units = Number(prompt("enter ur units"));
// let price = 0;
// firstunderunitprice = 4;
// secondtunderunitprice = 6;
// thirdunderunitprice = 8;
// fiveunderunitprice = 13;
// if (isNaN(units)) {
//   console.log(`Please enter a valid input of type number`);
// } else if (units > 0 && units <= 100) {
//   price = firstunderunitprice;
//   bill = price * units;
// } else if (units > 100 && units <= 200) {
//   price = secondtunderunitprice;
//   first_hundread_units_bill = firstunderunitprice * 100;
//   bill = first_hundread_units_bill + price * (units - 100);
//   console.log("under 200");
// } else if (units > 200 && units <= 400) {
//   price = thirdunderunitprice;
//   first_hundread_units_bill = firstunderunitprice * 100;
//   one_hundread_to_two_hundread_units_bill = secondtunderunitprice * 100;
//   bill =
//     first_hundread_units_bill +
//     one_hundread_to_two_hundread_units_bill +
//     price * (units - 200);
// } else if (units > 400) {
//   price = fiveunderunitprice;
//   first_hundread_units_bill = firstunderunitprice * 100;
//   one_hundread_to_two_hundread_units_bill = secondtunderunitprice * 100;
//   two_hundread_to_four_hundread_units_bill = thirdunderunitprice * 200;

//   bill =
//     first_hundread_units_bill +
//     one_hundread_to_two_hundread_units_bill +
//     two_hundread_to_four_hundread_units_bill +
//     price * (units - 400);
// }
// console.log(`Your Bill for the ${units} units is ${bill}rs`);

// Q3 ---> Electricity Bill System modern approach

// units = Number(prompt("enter the units"));
// let amount = 0;
// if (isNaN(units)) {
//   console.log(`Please enter a valid input of type number`);
// } else {
//   if (units > 400) {
//     amount = (units - 400) * 13;
//     units = 400;
//   }
//   if (units <= 400 && units > 200) {
//     amount += (units - 200) * 8;
//     units = 200;
//   }
//   if (units <= 200 && units > 100) {
//     amount += (units - 100) * 6;
//     units = 100;
//   }
//   if (units > 0 && units <= 100) {
//     amount += units * 4;
//   }
//   console.log(`You have to pay ${amount}rs`);
// }

// // Q4 ----> Guessing the different number of notes to convert the money from greater note to smaller
// let amount = Number(prompt("Enter the amount"));
// console.log(amount);
// if (amount >= 500) {
//   fiverhundreadnotes = Math.floor(amount / 500);
//   console.log(fiverhundreadnotes, "5-hundread-notes");
//   amount = amount % 500;
// }
// if (amount < 500 && amount >= 200) {
//   twohundreadnotes = Math.floor(amount / 200);
//   console.log(twohundreadnotes, "2-hundread-notes");
//   amount = amount % 200;
// }
// if (amount < 200 && amount >= 100) {
//   onehundreadnotes = Math.floor(amount / 100);
//   console.log(onehundreadnotes, "onehundreadnotes");
//   amount = amount % 100;
// }
// if (amount >= 50 && amount < 100) {
//   fithynotes = Math.floor(amount / 50);
//   console.log(fithynotes, "fithynotes");
//   amount = amount % 50;
// }

// if (amount >= 20 && amount < 50) {
//   twentynotes = Math.floor(amount / 20);
//   console.log(twentynotes, "twentynotes");
//   amount = amount % 20;
// }

// if (amount < 20 && amount >= 10) {
//   tenrupesnotes = Math.floor(amount / 10);
//   console.log(tenrupesnotes, "tenrupesnotes");
//   amount = amount % 10;
// }

// if (amount < 10 && amount >= 5) {
//   fiveruptesnotes = Math.floor(amount / 5);
//   console.log(fiveruptesnotes, "fiveruptesnotes");
//   amount = amount % 5;
// }
// if (amount >= 2 && amount < 5) {
//   tworupesnotes = Math.floor(amount / 2);
//   console.log(tworupesnotes, "tworupesnotes");
//   amount = amount % 2;
// }
// if (amount >= 1 && amount < 2) {
//   onerupeenote = Math.floor(amount / 1);
//   console.log(onerupeenote, "onerupeenote");
//   amount = amount % 1;
// }

// // Topic ---- > Ternary Opetator & Nested Ternary Operator
// let age = 4;
// isgraduated = true;
// age > 18
//   ? console.log("Age is greater than 18 ")
//   : console.log("Age is less than 18");
// console.log(age > 18 ? "Age is greater than 18 " : "Age is less than 18 ");

// console.log(
//   age > 18
//     ? isgraduated
//       ? "U are greater than 18 and graduated"
//       : "u are greater than 18 but not graducated"
//     : "u are not greater than 18 so we can't go to check another condition ",
// );



// Topic --> Switch Case:Use switch when u want to compare costant values (Exact value match jab karwani ho toh switch ka use kro ) kabhi bhi switch ko condition like{ switch (12>13) } in mei nahi use karna chahiye
// let day ="Monday"
// switch(day){
//   case 1:

//     console.log("Day one")
//     break;

//   case 2 :
//     console.log("day two")
//     break;
//   case "Monday":
//     console.log("Day Monday")
//     break;

//   case "Sunday":
//     console.log("Day Sunday")
//     break;
//   default :
//   console.log("Day Default")
//   break;

// }



// Q- If hume day - 1,2 and 3 par same kam karwana ho, means multiple conditions par same work

// let day = 2
// switch(day){
//   case 1:

//   case 2:


//   case 3:
//     console.log("Day 1 or 2 or 3 maybe")
//     break


//   case 4 :
//     console.log("Day 4 ")
//     break;
//   default :
//   console.log("Default dat")
//   break;
// }



// Q------> Huum conditions swtich ki brackets mei nahi likh skte but case ki brackets mei toh likh skte haib( if two conditon of case is true then the first will be executed )
// switch (true) {
//   case 12 > 13:
//     console.log("12 is greater than 13 ");
//     break;
//   case 33 > 12:
//     console.log("33 is greater than 12");
//     break;
//   case 55 > 12:
//     console.log("33 is greater than 12");
//     break;
// }



// Q ----> Here the adition of 0.1 + 0.3 is 0.40000000000 that why default case is running 

let num = 0.1+ 0.2
switch(num){
  case 0.3: console.log("hii")
  case 0.5: console.log("hello")
  default: console.log("by")
}

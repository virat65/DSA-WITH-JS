// let age = Number(prompt("Enter Your Age"));
// console.log(age)
// if (isNaN(age)) {
//   console.log(`please enter a number`);
// } else if (age >= 18) {
//   console.log(`You can vote`);
// } else {
//   console.log(`You Cann't vote`);
// }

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



let units = Number(prompt("enter ur units"))
if (isNaN(units))
{
  console.log(`Please enter a valid input of type number`)
}
else if (units>0 && units<=100){

}

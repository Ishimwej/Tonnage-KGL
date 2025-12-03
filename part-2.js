// Part 2: Complex Validation
let dealerName = "Hishamunda Jean de Dieu";
let costUgX = 15000;

// Part 2: Dealer Name Validation

let isValidRecord = dealerName.length >= 2 && costUgX >= 10000;
console.log("Is record valid?", isValidRecord);

// Part 2: Date Logging
let saleDate = new Date();

let day = saleDate.getDate();       
let month = saleDate.getMonth() + 1;
let year = saleDate.getFullYear();
 
console.log(`Sale on: ${day}/${month}/${year}`);
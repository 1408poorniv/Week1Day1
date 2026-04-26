 //Redeclaration using "const" keyword is NOT ALLOWED

const z// Memory Created and labelled the memory space as z

const z  // Memory Created again and relabelled(redeclared) the memory space as z

console.log(z); // Throws Reference error


 //Reassignment using "const" keyword is NOT ALLOWED

const accNumber=95765675// Memory Created and labelled the memory space as 

// Reassignment is allowed 

accNumber=8787768969 // Using existing memory reassigning the value is NOT ALLOWED (like the account number of bank account )

console.log(accNumber); // 20000


// console.log(accountNumber); // Reference error because we cannot assigne a new value to a varible (like final value, like your aadhar number)
// //Note: we cannot leave the varibale declared with const without inialization for sure we have initialize const variable
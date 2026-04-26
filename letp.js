 //Redeclaration using "let" keyword is NOT ALLOWED

let y// Memory Created and labelled the memory space as y 

let y  // Memory Created again and relabelled(redeclared) the memory space as y

console.log(y); // Throws Reference error


 //Reassignment using "let" keyword is allowed

let accBalance=10000// Memory Created, labelled and assigned the memory space as salary

// Reassignment is allowed 

accBalance=20000  // Using existing memory reassigning the value (like the accBalance of bank account )

console.log(accBalance); // 20000
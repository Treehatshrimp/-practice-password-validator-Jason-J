/* 
The password must be at least 8 characters long. 
The password must contain at least one uppercase letter. 
The password must contain at least one number. 
If the password does not meet all the requirements, the program should 
keep asking the user for a new password until they provide a valid one. 
*/
const readline = require('readline-sync');
let goodPassword = false; // Flag to track if the password is valid
let passWord;
do {
    passWord = readline.question('Please create a password: ');
    if (passWord.length < 8) {
        console.log('Password must be at least 8 characters long.');
    } else if (!/[A-Z]/.test(passWord)) {
        console.log('Password must contain at least one uppercase letter.');
    } else if (!/[0-9]/.test(passWord)) {
        console.log('Password must contain at least one number.');
    } else {
        goodPassword = true; // Password is valid
    }
} while (!goodPassword);
console.log('Password accepted!');

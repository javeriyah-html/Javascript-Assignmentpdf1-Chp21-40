///////////////////////// Chp 21 to 25 String Methods
/* Q no 1
var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");

var fullName = firstName + " " + lastName;
alert("Hello " + fullName  + " !");
*/

/* Q no 2
var favPhone = prompt ("Enter your favorite mobile phone model:");
var length = favPhone.length;

document.writeln("My favorite phone is: " + favPhone + "<br>");
document.writeln("Length of string: " + length);
*/

/* Q no 3
var word = "Pakistani";

var index = word.indexOf("n");

document.writeln("String: " + word + "<br>");
document.writeln("Index of 'n': " + index);
*/

/* Q no 4
var text = "Hello World";

var lastIndex = text.lastIndexOf("l");

document.writeln("String: " + text + "<br>");
document.writeln("Last index of 'l': " + lastIndex);
*/
/* Q no 5
var word = "Pakistani";

var character = word.charAt(3);

document.writeIn("String: " + word + "<br>");
document.writeIn("Character at index 3: " + character);
*/

/* Q no 6
var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");

var fullName = firstName.concat(" ", lastName);

alert("Hello " + fullName + "!");
*/

/* Q no 7
var city = "Hyderabad";

var newCity = city.replace("Hyder", "Islam");

document.writeln("City: " + city + "<br>");
document.writeln("After replacement: " + newCity);
*/

/* Q no 8
var text = "Ali and Sami are best friends and they play cricket and football together.";

var result = text.replaceAll("and", "&");

document.writeln("Original: " + text + "<br><br>");
document.writeln("After replacement: " + result);
*/

/* Q no 9
var str = "472";

var num = Number(str);

document.writeln("Value: " + str + "<br>");
document.writeln("Type: " + typeof str + "<br><br>");

document.writeln("Value: " + num + "<br>");
document.writeln("Type: " + typeof num);
*/

/* Q no 10
var userInput = prompt("Enter any text:");

var upperCaseText = userInput.toUpperCase();

document.writeln("User Input: " + userInput + "<br>");
document.writeln("Upper Case: " + upperCaseText);
*/

/* Q no 11
var userInput = prompt("Enter any text:");

var words = userInput.toLowerCase().split(" ");

for (var i = 0; i < words.length; i++) {
    words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
}

var titleCase = words.join(" ");

document.write("User Input: " + userInput + "<br>");
document.write("Title Case: " + titleCase);
*/

/* Q no 12
// Given number
var num = 35.36;

// Convert number to string
var numStr = num.toString();

// Remove the dot
var result = numStr.replace(".", "");

// Display the result in the browser
document.write("Original number: " + num + "<br>");
document.write("Number as string without dot: " + result);
*/

///////////////////////// Chp 26 to 30 Math Methods

/* Q no 1
var num = prompt("Enter a positive number:");
num = parseFloat(num);

document.writeln("Number:" +num+ "<br>");

document.writeln("Round off value:" + Math.round(num)+ "<br>");

document.writeln("Floor value:" + Math.floor(num)+ "<br>");

document.writeln("Ceil value:" + Math.ceil(num)+ "<br>");
*/

/* Q no 2
// Take input from user
var num = parseFloat(prompt("Enter a negative floating point number:"));

// Display results in browser
document.writeIn("<h3>Results:</h3>");

document.writeIn("Number: " + num + "<br>");
document.writeIn("Round off value: " + Math.round(num) + "<br>");
document.writeIn("Floor value: " + Math.floor(num) + "<br>");
document.writeIn("Ceil value: " + Math.ceil(num) + "<br>");
*/

/* Q no 3
// Take input from user
var num = parseFloat(prompt("Enter a number:"));

// Calculate absolute value
var absValue = Math.abs(num);

// Display result in browser
document.writeIn("Number: " + num + "<br>");
document.writeIn("Absolute value: " + absValue);
*/

/* Q no 4
// Generate random number between 1 and 6
var dice = Math.floor(Math.random() * 6) + 1;

// Display result in browser
document.writeIn("<h3>Dice Simulation</h3>");
document.writeIn("Random Dice Value: " + dice);
*/

/* Q no 5
// Generate random number (0 or 1)
var toss = Math.floor(Math.random() * 2);

// Determine result
var result;
if (toss === 0) {
    result = "Heads";
} else {
    result = "Tails";
}

// Display result in browser
document.writeIn("<h3>Coin Toss Simulation</h3>");
document.writeIn("Result: " + result);
*/

/* Q no 6
// Generate random number between 1 and 100
var num = Math.floor(Math.random() * 100) + 1;

// Display result in browser
document.write("<h3>Random Number Generator</h3>");
document.write("Random Number: " + num);
*/

/* Q no 7
// Take input from user
var input = prompt("Enter your weight (e.g. 50, 50kgs, 50.2kgs, 50.2kilograms):");

// Parse numeric value from input
var weight = parseFloat(input);

// Display result
document.write("<h3>User Weight</h3>");
document.write("Your weight is: " + weight + " kilograms");
*/

/* Q no 8
// Generate random secret number between 1 and 10
var secretNumber = Math.floor(Math.random() * 10) + 1;

// Ask user for input
var userNumber = parseInt(prompt("Guess the secret number (1 to 10):"));

// Check condition
if (userNumber === secretNumber) {
    document.write("Congratulations! You guessed the correct number");
} else {
    document.write("Sorry! The secret number was " + secretNumber);
}
*/

///////////////////////// Chp 31 to 34 Date Methods

/* Q no 1
// Get current date and time
var now = new Date();

// Display in browser
document.writeIn("<h3>Current Date & Time</h3>");
document.writeIn(now);
*/

/* Q no 2
// Get current date
var now = new Date();

// Get month index (0-11)
var monthIndex = now.getMonth();

// Array of month names
var months = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
];

// Display current month
alert("Current Month: " + months[monthIndex]);
*/

/* Q no 3
// Get current date
var now = new Date();

// Get day index (0-6)
var dayIndex = now.getDay();

// Array of day names
var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// Get first 3 letters
var shortDay = days[dayIndex].slice(0, 3);

// Display result
alert("Today is: " + shortDay);
*/

/* Q no 4
// Get current date
var now = new Date();

// Get day index (0 = Sunday, 6 = Saturday)
var dayIndex = now.getDay();

// Check if it's Saturday or Sunday
if (dayIndex === 0 || dayIndex === 6) {
    document.writeIn("It's Fun Day");
} else {
    document.writeIn("It's a weekday. Keep working!");
}
*/

/* Q no 5
// Get current date
var now = new Date();

// Get day of the month (1-31)
var day = now.getDate();

// Check and display message
if (day < 16) {
    document.writeIn("First fifteen days of the month");
} else {
    document.writeIn("Last days of the month");
}
*/

/* Q no 6
// Create a date object for the current time
var now = new Date();

// Calculate milliseconds since Jan 1, 1970
var millisecondsSinceEpoch = now.getTime();

// Convert milliseconds to minutes
minutesSinceEpoch = Math.floor(millisecondsSinceEpoch / (1000 * 60));

// Display result
document.write("Minutes since midnight, Jan 1, 1970: " + minutesSinceEpoch);
*/

/* Q no 7
// Get current date and time
var now = new Date();

// Get current hour (0–23)
var hour = now.getHours();

// Check AM or PM
if (hour < 12) {
    alert("Its AM");
} else {
    alert("Its PM");
}
*/

/* Q no 8
// Last day of December 2020
var laterDate = new Date(2020, 11, 31);

console.log("Later date: " + laterDate);
*/

/* Q no 9
// 1st Ramadan date
var ramadanStart = new Date("June 18, 2015");

// Current date (you can change this if needed)
var currentDate = new Date();

// Difference in milliseconds
var diff = currentDate - ramadanStart;

// Convert milliseconds to days
var daysPassed = Math.floor(diff / (1000 * 60 * 60 * 24));

console.log(daysPassed + " days have passed since 1st Ramadan, 2015");
*/

/* Q no 10
// Reference date (Jan 1, 1970)
var referenceDate = new Date(0);

// Beginning of 2015 (Jan 1, 2015)
var start2015 = new Date("January 1, 2015");

// Difference in milliseconds
var diff = start2015.getTime() - referenceDate.getTime();

// Convert milliseconds to seconds
var seconds = diff / 1000;

// Display in browser
document.write("Seconds elapsed between Jan 1, 1970 and Jan 1, 2015: " + seconds);
*/

/* Q no 11
// Create current date object
var currentDate = new Date();

// Extract current hours
var currentHours = currentDate.getHours();

// Add 1 hour to the current date
currentDate.setHours(currentHours + 1);

// Display updated date in browser
document.write("Updated Date & Time (1 hour ahead): " + currentDate);
*/

/* Q no 12
// Create current date object
var currentDate = new Date();

// Get current year
var currentYear = currentDate.getFullYear();

// Set date 100 years back
currentDate.setFullYear(currentYear - 100);

// Show in alert box
alert("Date 100 years back: " + currentDate);
*/

/* Q no 13
// Ask user for age
var age = prompt("Enter your age:");

// Get current year
var currentYear = new Date().getFullYear();

// Calculate birth year
var birthYear = currentYear - age;

// Display result in browser
document.write("Your birth year is: " + birthYear);
*/

/* Q no 14
// Customer details
var customerName = "Javeriyah Fatima";
var currentMonth = "March";

// Billing details
var units = 410;
var chargesPerUnit = 16;
var latePaymentSurcharge = 350;

// Calculations
var netAmount = (units * chargesPerUnit).toFixed(2);
var grossAmount = (Number(netAmount) + latePaymentSurcharge).toFixed(2);

// Display in browser
document.write("<h2>K-Electric Bill</h2>");
document.write("Customer Name: " + customerName + "<br>");
document.write("Month: " + currentMonth + "<br>");
document.write("Number of Units: " + units + "<br>");
document.write("Charges per Unit: " + chargesPerUnit + "<br><br>");

document.write("Net Amount Payable (within Due Date): " + netAmount + "<br>");
document.write("Late Payment Surcharge: " + latePaymentSurcharge + "<br>");
document.write("Gross Amount Payable (after Due Date): " + grossAmount + "<br>");
*/

///////////////////////// Chp 35 to 38 Function

/* Q no 1
// Function to display current date and time
function showCurrentDateTime() {
    var now = new Date(); // Create a new Date object for current date and time
    var dateTime = now.toLocaleString(); // Convert it to a readable format
    alert("Current Date and Time: " + dateTime); // Display in alert box
}

// Call the function
showCurrentDateTime();
*/

/* Q no 2
// Function to greet user with full name
function greetUser() {
    var firstName = prompt("Enter your first name:"); // Ask for first name
    var lastName = prompt("Enter your last name:");   // Ask for last name
    var fullName = firstName + " " + lastName;        // Combine first and last name
    alert("Hello, " + fullName + "! Welcome!");       // Greet the user
}

// Call the function
greetUser();
*/

/* Q no 3
// Function to add two numbers
function addTwoNumbers() {
    // Ask user for two numbers
    var num1 = parseFloat(prompt("Enter first number:"));
    var num2 = parseFloat(prompt("Enter second number:"));
    
    // Calculate sum
    var sum = num1 + num2;
    
    // Return sum
    return sum;
}

// Call the function and display the result
var result = addTwoNumbers();
alert("The sum of the two numbers is: " + result);
*/

/* Q no 4
// Calculator function
function calculator(num1, num2, operator) {
    var result;

    // Perform operation based on operator
    if (operator === "+") {
        result = num1 + num2;
    } else if (operator === "-") {
        result = num1 - num2;
    } else if (operator === "*") {
        result = num1 * num2;
    } else if (operator === "/") {
        result = num2 !== 0 ? num1 / num2 : "Error! Division by zero";
    } else {
        result = "Invalid operator!";
    }

    return result;
}

// Get input from user
var number1 = parseFloat(prompt("Enter first number:"));
var number2 = parseFloat(prompt("Enter second number:"));
var op = prompt("Enter operator (+, -, *, /):");

// Call the function and show the result
var output = calculator(number1, number2, op);
alert("Result: " + output);
*/

/* Q no 5
// Function to square a number
function squareNumber(num) {
    return num * num; // Multiply number by itself
}

// Example usage
var number = parseFloat(prompt("Enter a number to square:"));
var squared = squareNumber(number);
alert("The square of " + number + " is " + squared);
*/

/* Q no 6
// Function to compute factorial
function factorial(num) {
    if (num < 0) {
        return "Factorial does not exist for negative numbers";
    }

    var fact = 1;
    for (var i = 1; i <= num; i++) {
        fact *= i; // Multiply fact by i in each iteration
    }
    return fact;
}

// Example usage
var number = parseInt(prompt("Enter a number to find factorial:"));
var result = factorial(number);
alert("Factorial of " + number + " is " + result);
*/

/* Q no 7
// Function to display counting from start to end
function displayCounting(start, end) {
    var output = "";

    // Loop from start to end
    for (var i = start; i <= end; i++) {
        output += i + " "; // Add each number to output string
    }

    // Display counting in browser
    document.write("Counting: " + output);
}

// Get input from user
var startNum = parseInt(prompt("Enter start number:"));
var endNum = parseInt(prompt("Enter end number:"));

// Call the function
displayCounting(startNum, endNum);
*/

/* Q no 8
// Outer function to calculate hypotenuse
function calculateHypotenuse() {
    // Take input from user
    var base = parseFloat(prompt("Enter the base of the triangle:"));
    var perpendicular = parseFloat(prompt("Enter the perpendicular of the triangle:"));

    // Inner function to calculate square of a number
    function calculateSquare(num) {
        return num * num;
    }

    // Hypotenuse formula: sqrt(base^2 + perpendicular^2)
    var hypotenuse = Math.sqrt(calculateSquare(base) + calculateSquare(perpendicular));

    // Display the result
    alert("The hypotenuse of the triangle is: " + hypotenuse);
}

// Call the outer function
calculateHypotenuse();
*/

/* Q no 9
// Function to calculate area of rectangle
function calculateArea(width, height) {
    return width * height; // Area formula: width * height
}

// 1 Passing arguments as values directly
var area1 = calculateArea(5, 10); // width=5, height=10
alert("Area (using values): " + area1);

// 2 Passing arguments as variables
var w = 7;
var h = 12;
var area2 = calculateArea(w, h);
alert("Area (using variables): " + area2);
*/

/* Q no 10
// Function to check palindrome
function isPalindrome(str) {
    // Remove spaces and convert to lowercase for accurate checking
    var cleanedStr = str.replace(/\s+/g, '').toLowerCase();

    // Reverse the string
    var reversedStr = cleanedStr.split('').reverse().join('');

    // Compare original and reversed strings
    if (cleanedStr === reversedStr) {
        return true;
    } else {
        return false;
    }
}

// Get input from user
var inputString = prompt("Enter a string to check if it is a palindrome:");

// Call the function
if (isPalindrome(inputString)) {
    alert("'" + inputString + "' is a palindrome!");
} else {
    alert("'" + inputString + "' is not a palindrome!");
}
*/

/* Q no 11
// Function to check palindrome
function isPalindrome(str) {
    // Remove spaces and convert to lowercase for accurate checking
    var cleanedStr = str.replace(/\s+/g, '').toLowerCase();

    // Reverse the string
    var reversedStr = cleanedStr.split('').reverse().join('');

    // Compare original and reversed strings
    if (cleanedStr === reversedStr) {
        return true;
    } else {
        return false;
    }
}

// Get input from user
var inputString = prompt("Enter a string to check if it is a palindrome:");

// Call the function
if (isPalindrome(inputString)) {
    alert("'" + inputString + "' is a palindrome!");
} else {
    alert("'" + inputString + "' is not a palindrome!");
}
*/

/* Q no 12
// Function to find longest word
function findLongestWord(str) {
    var words = str.split(" "); // Convert string into array of words
    var longest = "";

    // Loop through words
    for (var i = 0; i < words.length; i++) {
        if (words[i].length > longest.length) {
            longest = words[i]; // Update longest word
        }
    }

    return longest;
}

// Example usage
var input = "Web development tutorial";
var result = findLongestWord(input);
alert("Longest word is: " + result);
*/

/* Q no 13
// Function to count occurrences of a letter
function countLetter(str, letter) {
    var count = 0;

    // Convert both to lowercase for case-insensitive checking
    str = str.toLowerCase();
    letter = letter.toLowerCase();

    // Loop through the string
    for (var i = 0; i < str.length; i++) {
        if (str[i] === letter) {
            count++; // Increase count if match found
        }
    }

    return count;
}

// Example usage
var result = countLetter("JSResourceS.com", "o");
alert("Occurrences of 'o': " + result);
*/

/* Q no 14
// Function to calculate circumference
function calcCircumference(radius) {
    var circumference = 2 * Math.PI * radius;
    console.log("The circumference is " + circumference);
}

// Function to calculate area
function calcArea(radius) {
    var area = Math.PI * radius * radius;
    console.log("The area is " + area);
}

// Example calls
calcCircumference(5);
calcArea(5);
*/


//chap 26-30
//QNO.1
var num = prompt("Enter a positive number:");
num = Number(num);
document.write("Number: " + num + "<br>");
document.write("Round off value: " + Math.round(num) + "<br>");
document.write("Floor value: " + Math.floor(num) + "<br>");
document.write("Ceil value: " + Math.ceil(num) + "<br>");

//QNO.2
 var num = prompt("Enter a negative floating point number:");
num = Number(num);
document.write("Number: " + num + "<br>");
document.write("Round off value: " + Math.round(num) + "<br>");
document.write("Floor value: " + Math.floor(num) + "<br>");
document.write("Ceil value: " + Math.ceil(num) + "<br>");

//QNO.3
var num = prompt("Enter a number:");
num = Number(num);
var absValue = Math.abs(num);
document.write("Number: " + num + "<br>");
document.write("Absolute Value: " + absValue);

//QNO.4
var dice = Math.floor(Math.random() * 6) + 1;
document.write("Random Dice Value: " + dice);

//QNO.5
var toss = Math.floor(Math.random() * 2);
if (toss === 0) {
    document.write("Coin Value: Heads");
} else {
    document.write("Coin Value: Tails");
}

//QNO.6
var randomNum = Math.floor(Math.random() * 100) + 1;
document.write("Random Number between 1 and 100: " + randomNum);

//QNO.7
var weightInput = prompt("Enter your weight:");
var weight = parseFloat(weightInput);
document.write("Your weight is: " + weight + " kgs");

//QNO.8
var secretNum = Math.floor(Math.random() * 10) + 1;
var userNum = prompt("Guess a number between 1 and 10:");
userNum = Number(userNum);
if (userNum === secretNum) {
    document.write(" You guessed the secret number.");
} else {
    document.write(" The secret number was " + secretNum);
}

//CHAP 31-34
//QNO.1
var now = new Date();
document.write("Current Date & Time: " + now + "<br><br>");

//QNO.2
var months = ["January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"];
var currentMonth = months[now.getMonth()];
alert("Current Month: " + currentMonth);

//QNO.3
var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
var today = days[now.getDay()];
var shortDay = today.slice(0, 3);
alert("Today is: " + shortDay);

//QNO.4
if (today === "Saturday" || today === "Sunday") {
    document.write("It's Fun day");
}

//QNO.5
var today = new Date();
var date = today.getDate();
if (date < 16) {
    document.write("First fifteen days of the month<br><br>");
} else {
    document.write("Last days of the month<br><br>");
}

//QNO.6
minutesSince1970 = today.getTime() / (1000 * 60);
document.write("Minutes since Jan 1, 1970: " + minutesSince1970 + "<br><br>");

//QNO.7
var hours = today.getHours();
if (hours < 12) {
    alert("Its AM");
} else {
    alert("Its PM");
}

//QNO.8
 var laterDate = new Date(2020, 11, 31); // December is month 11
document.write("Last day of last month of 2020: " + laterDate + "<br><br>");



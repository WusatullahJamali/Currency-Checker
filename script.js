
var amount = +prompt("Enter amount:");
document.writeln("<b>Total amount = " + amount + "</b><br><br>");


var fivethousandnotes = Math.floor(amount / 5000);
document.writeln("5000 notes : " + fivethousandnotes + "<br>");
var remaining = amount % 5000;


var thousandnotes = Math.floor(remaining / 1000);
document.writeln("1000 notes : " + thousandnotes + "<br>");
remaining = remaining % 1000;


var fivehundrednotes = Math.floor(remaining / 500);
document.writeln("500 notes  : " + fivehundrednotes + "<br>");
remaining = remaining % 500;


var hundrednotes = Math.floor(remaining / 100);
document.writeln("100 notes  : " + hundrednotes + "<br>");
remaining = remaining % 100;


var fiftynotes = Math.floor(remaining / 50);
document.writeln("50 notes   : " + fiftynotes + "<br>");
remaining = remaining % 50;


var tennotes = Math.floor(remaining / 10);
document.writeln("10 notes   : " + tennotes + "<br>");
remaining = remaining % 10;


if (remaining > 0) {
    document.writeln("Remaining amount: " + remaining);
}


 



function secondy(){
    let secondsInYear = 365 * 24 * 60 * 60;
    let age = parseInt(prompt("Enter your age:"));
    let secondslived = age * secondsInYear;
    alert("You have lived " + secondslived + " seconds.");
}
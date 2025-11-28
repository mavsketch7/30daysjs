function driveage(){
let age = prompt("Enter your age:");
if (age >= 18) {
    alert("You are old enough to drive");
} else {
    let agediff = 18 - age;
    alert ('You need to wait ' + '' + agediff + ' years to drive');
}
}
function compareAge(){
    let myAge= prompt("Enter my age:");
    let yourAge= prompt("Enter your age:");
    if (myAge > yourAge){
        alert ("Im older than you " + (myAge - yourAge) + " years");
    } else if (myAge < yourAge){
        alert ("You are older than me " + (yourAge - myAge) + " years"); 
    } else {
        alert ("We are of the same age");
        }
    }

    //Exercise 3 console log
    let a = 4;
    let b = 3;
    if (a>b){
        console.log( a + ' is greater than ' + b);
    } else {
        console.log ( a + ' is less than ' + b);
    }
    //ternary operator
    a > b ? console.log( a + ' is greater than ' + b) : console.log ( a + ' is less than ' + b);

    //Exercise 4
    function even(){
    let num = prompt("Enter a number:");
    if (num % 2 == 0){
        alert (num + ' is an even number');
    } else {
        alert (num + ' is an odd number');
    }
}
function firstlastname(){
    let firstName=prompt("Enter your First Name");
    let lastName=prompt("Enter your Last Name");
    firstName.length>lastName.length
    ?alert("Your fist name, "+firstName+" is longer than your last name, "+lastName)
    :alert("Your last name, "+lastName+" is longer than your first name, "+firstName);
    
    let myAge=250;
    let yourAge=parseInt(prompt("Enter your age"));
    let ageDiff=myAge-yourAge;
    alert("I am "+ageDiff+" years older than you");
}
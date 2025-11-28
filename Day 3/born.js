function born(){
    let year=parseInt(prompt("Enter year of birth:"));
let currentYear=new Date().getFullYear();
let age=currentYear-year;
age>="18"
?alert("You are "+age+" years old and old enough to drive.")
:alert("You are "+age+" years old. You will be allowed to drive after "+(18-age)+" years.");
}
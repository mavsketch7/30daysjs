function salary(){
    let hours=parseFloat(prompt("Enter hours:"));
    let rate=parseFloat(prompt("Enter rate per hour:"));
    let salary= hours*rate;
    alert("Your weekly earning is "+salary);
}
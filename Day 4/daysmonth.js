function daysmonth(){
    let month =prompt("How many days have this month?")
    let year = Number(prompt("Which year are we?"))
    month= month.toLowerCase();
    if (month==="january"||month==="march"|| month=== "may" || month==="july" || month==="august" || month ==="october" || month === "december"){
        alert (month + " has 30 days");
    } 
    else if ( month === "april" || month === "june" || month === "september" || month === "november"){
        alert (month + " has 31 days");
    }
        else if (month === "february"){
             if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
            alert("February " + year + " has 29 days (leap year).");
        } else {
            alert("February " + year + " has 28 days.");
        }
        }
    else {
        alert ("Invalid month MF");
    }
}
function workday(){
    let day= prompt("Is that day a workday")
    day= day.toLowerCase();

    if (day === "monday"|| day === "tuesday" || day === "wednesday" || day === "thursday" || day === "friday") {
        alert( day +" is a work day");
    } else if(day === "saturday" || day === "sunday") {
        alert (day + " is a weekend");
    }
    else{
            alert("Invalid day entered MF");
        }
    }

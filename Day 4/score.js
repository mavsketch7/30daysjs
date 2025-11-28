function scores() {
    const score = Number(prompt ("What is your score?"));
    if (score>=80 && score<=100)
        alert("Your student grade is A");
    else if (score>=70 && score<=79)
        alert("Your student grade is B");
    else if (score>=60 && score<=69)
        alert("Your student grade is C");
    else if (score>=50 && score<=59)
        alert ("Your student grade is D");
    else 
        alert ("Your student grade is F");
}

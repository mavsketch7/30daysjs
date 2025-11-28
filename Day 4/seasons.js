function season(){
    let month= prompt("Which season is?");
    month= month.toLocaleLowerCase();

    switch (month){
    case 'september':
    case 'october': 
    case 'november':
    alert ("The season is Autumn");
    break;
    
    case 'december':
    case 'january': 
    case 'february':
    alert ("The season is Winter");
        break;
    case 'march':
    case 'april': 
    case 'may':
    alert ("The season is Spring");
        break;
    case 'june':
    case 'july':
    case 'august':
    alert ("The season is Summer");
    break;
    }
}
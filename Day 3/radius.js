function circleArea(){
    let r=parseFloat(prompt("Enter radius:"));
    let pi= Math.PI;
    let area= pi*r*r;
    let c=2*pi*r;
    alert("The area of the circle is "+area+" and the circumference is "+c);
}

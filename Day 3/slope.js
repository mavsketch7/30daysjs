function slope(){
    let m=2;
    let b=-2;
    let x_intercept= b/m;
    let y_intercept=b;
    alert("The slope is "+m+", the x-intercept is "+x_intercept+" and the y-intercept is "+y_intercept);
    //Calculate the slope, x-intercept and y-intercept of y = 2x -2
    let x1=0;
    let y1=m*x1+b;
    let y2=0;
    let x=-b/m;
    alert("When x is "+x1+", y is "+y1+" and when y is "+y2+", x is "+x);
   // Find the slope and Euclidean distance between point (2, 2) and point (6,10)
    let x11=2;
    let y11=2;
    let x22=6;
    let y22=10;
    let mslope=(y22-y11)/(x22-x11);
    alert("The slope between the points (2,2) and (6,10) is "+mslope);
    // Compare the slope of above two questions.
    if(m==mslope){
        alert("The slopes are equal");
    }else{
        alert("The slopes are not equal");
    }
    //Calculate the value of y (y = x^2 + 6x + 9). Try to use different x values and figure out at what x value y is 0.
    let xvalue=parseFloat(prompt("Enter a value for x:"));
    let yvalue=xvalue*xvalue+6*xvalue+9;
    alert("When x is "+xvalue+", y is "+yvalue);
}
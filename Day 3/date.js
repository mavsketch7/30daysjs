const today = new Date();
console.log(today);

const now = new Date();
console.log(now.getFullYear());

//Ejercicio 1
const firstName = "Manuel";
const lastName = "Alba";
let country = "Spain";
let city = "Madrid";
let age = 25;
let isMarried = false;
const year = now.getFullYear();

console.log(typeof firstName);
console.log(typeof lastName);
console.log(typeof country);
console.log(typeof city);
console.log(typeof age);
console.log(typeof isMarried);
console.log(typeof year);
console.log(typeof now);
console.log(typeof null);

console.log(typeof '10' == 10);
console.log(parseInt('9.8') == 10);

console.log(2>1);
console.log(true===true);
console.log(true!=false);
console.log(2>5);
console.log(false==true);
console.log('pepe'.length=== 2);

// true true false false true true false false false true false
console.log(4>3);
console.log(4>=3);
console.log(4<3);
console.log(4<=3);
console.log(4==4);
console.log(4===4);
console.log(4!=4);
console.log(4!==4);
console.log(4!='4');
console.log(4=='4');
console.log(4==='4');
console.log ('python'.length != 'jargon'.length);

console.log(4>3 && 10<12);
console.log(4>3 && 10>12);
console.log(4>3 || 10<12);
console.log(4>3 || 10>12);
console.log(!(4>3));
console.log(!(4<3));
console.log(!(false));
console.log(!(4>3 && 10<12));
console.log(!(4>3 && 10>12));
console.log(!(4===4));
console.log(!('python'.includes('on') && 'jargon'.includes('on')));

//Ejercicio 2


console.log("Esto funciona mi pana");
/*Empty object */
const dog = {
    name:'toro',
    legs:4,
    age:6,
    bark: function(){
        return 'woof woof';
    }
};

console.log(dog);
console.log(dog.bark());
console.log(dog.name);
console.log(Object.values(dog));

dog.breed ="Natural"
dog.getDogInfo= function(){
    console.log(Object.values(dog));
}

console.log(dog.getDogInfo());
console.log(dog.breed);

/*Exercise 1*/
/*
1. Create an Animal class. The class will have name, age, color, legs properties 
and create different methods.

2.Create a Dog and Cat child class from the Animal Class.
*/

/*1*/

class Animal{
    constructor(name, age, color, legs){
        this.name = name;
        this.age = age;
        this.color =color;
        this.legs = legs;
    }
    species(){
        if(this.legs === 4) return "This animal is a quadruped";
        
        if(this.legs === 2) return "This animal is a biped";

        return "Unknown species";
        
    }
    colors(){
        return "The color of the animal is " + this.color;
    }
    description(){
        return "this animal is named " + this.name + ", is " + this.age + " years old and has " + this.legs + " legs.";
    }
};

const myDog = new Animal('Bruno', 15, 'marron', 4);
console.log(myDog);
console.log(myDog.species());
console.log(myDog.colors());
console.log(myDog.description());

/*2*/

class Dog extends Animal{
    bark(){
        return " woof woof mother fucker!";
    }
}

class Cat extends Animal {
    meow(){
        return " meow meow mother fucker!";
    }
}

const dog1 = new Dog('Taro', 16 , 'brown', 4);
console.log(dog1);
console.log(dog1.bark());

const cat1 = new Cat('Mimi', 10, 'white', 4);
console.log(cat1);
console.log(cat1.meow());



/*Exercise 2*/
/* Override the method you create in Animal class*/

class Dog2 extends Animal {
    species(){
        return "its a dog";
    }
}

const dog3 = new Dog2 ('Lucky', 5, 'black', 4);
console.log(dog3);
console.log(dog3.species());

/*Exercise 3*/

ages = [31, 26, 34, 37, 27, 26, 32, 32, 26, 27, 27, 24, 32, 33, 27, 25, 26, 38, 37, 31, 34, 24, 33, 29, 26]

class Statistics {
    constructor(ages){
        this.ages = ages;
    }
        count(){
            return  this.ages.length;
        }
        sum(){
            return this.ages.reduce((a, b) => a + b, 0);
        }
        min(){
            return Math.min(...this.ages);
        }
        max(){
            return Math.max(...this.ages);
        }
        range(){
            return this.max() - this.min();
        }
        mean(){
            return Math.round(this.sum() / this.count());
        }
        median(){
            const sortedAges = [...this.ages].sort((a, b) => a - b);
            const mid = Math.floor(sortedAges.length / 2);
            return sortedAges.length % 2 !== 0 ? sortedAges[mid] : Math.round((sortedAges[mid - 1] + sortedAges[mid]) / 2);
        }
        mode(){
            const frequency = {};
            this.ages.forEach(age => {
                frequency[age] = (frequency[age] || 0) + 1;
            });
            let mode = null;
            let maxCount = 0;
            for (const age in frequency) {
                if (frequency[age] > maxCount) {
                    maxCount = frequency[age];
                    mode = age;
                }
            }
            return { mode: Number(mode), count: maxCount };
        }
        var(){
            const mean = this.mean();
            const squaredDiffs = this.ages.map(age => Math.pow(age - mean, 2));
            return parseFloat((squaredDiffs.reduce((a, b) => a + b, 0) / this.count()).toFixed(1));
        }
        std(){
            return parseFloat(Math.sqrt(this.var()).toFixed(1));
        }
        freqDist(){
            const frequency = {};
            this.ages.forEach(age => {
                frequency[age] = (frequency[age] || 0) + 1;
            });
            const freqArray = [];
            for (const age in frequency) {
                const percent = parseFloat(((frequency[age] / this.count()) * 100).toFixed(1));
                freqArray.push([percent, Number(age)]);
            }
            return freqArray;
        }
}
const statistics = new Statistics(ages);

console.log('Count:', statistics.count()) // 25
console.log('Sum: ', statistics.sum()) // 744
console.log('Min: ', statistics.min()) // 24
console.log('Max: ', statistics.max()) // 38
console.log('Range: ', statistics.range()) // 14
console.log('Mean: ', statistics.mean()) // 30
console.log('Median: ',statistics.median()) // 29
console.log('Mode: ', statistics.mode()) // {'mode': 26, 'count': 5}
console.log('Variance: ',statistics.var()) // 17.5
console.log('Standard Deviation: ', statistics.std()) // 4.2
console.log('Variance: ',statistics.var()) // 17.5
console.log('Frequency Distribution: ',statistics.freqDist()) // [(20.0, 26), (16.0, 27), (12.0, 32), (8.0, 37), (8.0, 34), (8.0, 33), (8.0, 31), (8.0, 24), (4.0, 38), (4.0, 29), (4.0, 25)]
/*Create a class called PersonAccount. 
It has firstname, lastname, incomes, expenses properties and it has totalIncome, totalExpense,
accountInfo,addIncome, addExpense and accountBalance methods. 
Incomes is a set of incomes and its description and expenses is also a set of expenses and its description.
*/

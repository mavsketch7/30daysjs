/*Exercise 2*/

const users = {
  Alex: {
    email: 'alex@alex.com',
    skills: ['HTML', 'CSS', 'JavaScript'],
    age: 20,
    isLoggedIn: false,
    points: 30
  },
  Asab: {
    email: 'asab@asab.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'Redux', 'MongoDB', 'Express', 'React', 'Node'],
    age: 25,
    isLoggedIn: false,
    points: 50
  },
  Brook: {
    email: 'daniel@daniel.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Redux'],
    age: 30,
    isLoggedIn: true,
    points: 50
  },
  Daniel: {
    email: 'daniel@alex.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'Python'],
    age: 20,
    isLoggedIn: false,
    points: 40
  },
  John: {
    email: 'john@john.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Redux', 'Node.js'],
    age: 20,
    isLoggedIn: true,
    points: 50
  },
  Thomas: {
    email: 'thomas@thomas.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
    age: 20,
    isLoggedIn: false,
    points: 40
  },
  Paul: {
    email: 'paul@paul.com',
    skills: ['HTML', 'CSS', 'JavaScript', 'MongoDB', 'Express', 'React', 'Node'],
    age: 20,
    isLoggedIn: false,
    points: 40
  }
}

let maxSkills =0;
let personWithMostSkills='';

for (const user in users) {
    let numberOfSkills= users[user].skills.length;
    if (numberOfSkills > maxSkills){
        maxSkills = numberOfSkills;
        personWithMostSkills= user;
    }
}
console.log(personWithMostSkills + " tiene más Skills " + maxSkills);

let userLoggedIn =0;
let userHighPoint=0;

for (const user in users) {
  if( users[user].isLoggedIn == true){
    userLoggedIn++;
  }
  if (users[user].points >= 50){
    userHighPoint++;
  }
}

console.log("There is the number of users logged in = " + userLoggedIn + " and number of users with more than 50 points = " + userHighPoint);

let listMern=['MongoDB','Express','React','Node']
let userMern=[];

for (const user in users){
  if(listMern.every(skill=>users[user].skills.includes(skill))){
    userMern.push(user);
  }
}
console.log(userMern);


const newUser ={
  Manuel:{
    email:'tusmuertos@hijoputa.com',
    skills:['HTML','CSS','JavaScript'],
    age:31,
    isLoggedIn:false,
    points:10
  }
};

const updateUser = Object.assign({},users,newUser);
console.log(updateUser);

const userKey = Object.keys(users);
console.log(userKey);

const userValue = Object.values(users);
console.log(userValue);

let countries = {
  Spain:{
    capital: 'Madrid',
    population: 47000000,
    language: 'Spanish'
  },
  France:{
    capital: 'Paris',
    population: 67000000,
    language: 'French'    
  },
  Germany:{
    capital: 'Berlin',
    population: 87000000,
    language: 'German'    
  }
};


Object.entries(countries).forEach(([country, info]) => {
  console.log(`Country: ${country}`);
  console.log(`Capital: ${info.capital}`);
  console.log(`Population: ${info.population}`);
  console.log(`Languages: ${info.language}`);
  console.log('--------------------');
});



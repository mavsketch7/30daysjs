const personAccount ={
    firstName: 'Manuel',
    lastName: 'Alba',
    
    incomes:[
        {description:"Salary", value:1450},
        {description:"Selling drugs", value:50}
    ],

    expenses:[
        { description:"Rent", value:500},
        { description:"Drugs", value:100}
    ],
    /*Methods*/
    totalIncome: function(){
        let total= 0;
        for (let income of this.incomes){
            total += income.value;
        }
        return total;
    },
    totalExpenses: function(){
        let total = 0;
        for (let expense of this.expenses){
            total += expense.value;
        }
        return total;
    },
    addIncome: function(description,value){
        this.incomes.push({ description: description, value:value});
    },
    addExpense: function(description,value){
        this.expenses.push({ description:description, value:value});
    },
    accountBalance: function(){
        return this.totalIncome()-this.totalExpenses();
    },
    accountInfo: function(){
        return this.firstName + " " + this.lastName + " has a total income of " + this.totalIncome() +"€" 
        + " , total expenses of " + this.totalExpenses() +"€"  + " and the balance is of " + this.accountBalance() +"€"  + ".";
    }
};


console.log (personAccount);
console.log (personAccount.totalIncome());
console.log (personAccount.totalExpenses());
console.log (personAccount.accountInfo());

personAccount.addExpense('Putas', 400);
personAccount.addIncome('Venta de Armas', 1504786);

console.log(personAccount.accountInfo());

console.log(personAccount.incomes);

/**/
    const users = [
    {
        _id: 'ab12ex',
        username: 'Alex',
        email: 'alex@alex.com',
        password: '123123',
        createdAt:'08/01/2020 9:00 AM',
        isLoggedIn: false
    },
    {
        _id: 'fg12cy',
        username: 'Asab',
        email: 'asab@asab.com',
        password: '123456',
        createdAt:'08/01/2020 9:30 AM',
        isLoggedIn: true
    },
    {
        _id: 'zwf8md',
        username: 'Brook',
        email: 'brook@brook.com',
        password: '123111',
        createdAt:'08/01/2020 9:45 AM',
        isLoggedIn: true
    },
    {
        _id: 'eefamr',
        username: 'Martha',
        email: 'martha@martha.com',
        password: '123222',
        createdAt:'08/01/2020 9:50 AM',
        isLoggedIn: false
    },
    {
        _id: 'ghderc',
        username: 'Thomas',
        email: 'thomas@thomas.com',
        password: '123333',
        createdAt:'08/01/2020 10:00 AM',
        isLoggedIn: false
    }
    ];

    const products = [
  {
    _id: 'eedfcf',
    name: 'mobile phone',
    description: 'Huawei Honor',
    price: 200,
    ratings: [
      { userId: 'fg12cy', rate: 5 },
      { userId: 'zwf8md', rate: 4.5 }
    ],
    likes: []
  },
  {
    _id: 'aegfal',
    name: 'Laptop',
    description: 'MacPro: System Darwin',
    price: 2500,
    ratings: [],
    likes: ['fg12cy']
  },
  {
    _id: 'hedfcg',
    name: 'TV',
    description: 'Smart TV:Procaster',
    price: 400,
    ratings: [{ userId: 'fg12cy', rate: 5 }],
    likes: ['fg12cy']
  }
]

const newUser ={
    _id:'avascal',
    username:'Alex',
    email:'manuel@example.com',
    password:'124abc',
    createdAt: new Date().toLocaleString(),
    isLoggedIn:false,
};

function signUp (newUser) {
    const exist = users.some(function(u){
        return u.hasOwnProperty('username') && u.username ===newUser.username;
    });
    
    if (exist) {
        console.log("User already existe");
        return;
    }
    
    users.push(newUser);
    console.log("User registered successfully");
}

signUp(newUser);
console.log(users);

//**// */
function rateProduct(productName, userId, rating) {
  // 1️⃣ Recorremos los productos
  for (let i = 0; i < products.length; i++) {
    if (products[i].name === productName) { // identificamos por nombre
      let product = products[i]; // guardamos el producto encontrado

      // 2️⃣ Recorremos las valoraciones de ese producto
      let found = false;
      for (let j = 0; j < product.ratings.length; j++) {
        if (product.ratings[j].userId === userId) {
          // El usuario ya había valorado → actualizamos
          product.ratings[j].rate = rating;
          found = true;
          break;
        }
      }

      // 3️⃣ Si no lo encontramos, lo añadimos
      if (!found) {
        product.ratings.push({ userId: userId, rate: rating });
      }

      console.log("Valoración añadida o actualizada correctamente");
      return;
    }
  }

  // Si no se encontró el producto
  console.log("Producto no encontrado");
}

rateProduct('TV','2134a', 3.78);
console.log(products);

function averageRating(productName) {
  // Buscar el producto por su nombre
  for (let i = 0; i < products.length; i++) {
    if (products[i].name === productName) {
      const ratings = products[i].ratings;

      // Si no tiene valoraciones
      if (ratings.length === 0) {
        console.log(`The product "${productName}" has no ratings yet.`);
        return;
      }

      // Sumar todas las valoraciones
      let total = 0;
      for (let j = 0; j < ratings.length; j++) {
        total += ratings[j].rate;
      }

      // Calcular el promedio
      const average = total / ratings.length;

      console.log(`Average rating for "${productName}" is ${average.toFixed(2)}`);
      return average;
    }
  }

  // Si no se encuentra el producto
  console.log("Product not found.");
}
averageRating('TV');

function likeProduct(productName, userId) {
  // Recorremos productos
  for (let i = 0; i < products.length; i++) {
    if (products[i].name === productName) {
      let likes = products[i].likes;

      // Buscar si el usuario ya dio like
      let index = likes.indexOf(userId);

      if (index === -1) {
        // No ha dado like → añadir
        likes.push(userId);
        console.log(`User ${userId} liked "${productName}"`);
      } else {
        // Ya dio like → eliminar
        likes.splice(index, 1);
        console.log(`User ${userId} removed like from "${productName}"`);
      }

      return; // Salimos, no necesitamos seguir recorriendo
    }
  }

  // Producto no encontrado
  console.log("Product not found");
}

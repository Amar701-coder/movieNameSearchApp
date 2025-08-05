const cars = [
{
id: 1, make: "Toyota", model: "Camry", price: 24425, inStock: 'yes',
features: { engine: "2.5L 4-cylinder", horsepower: 203,}
},
{
id: 2, make: "Ford", model: "Mustang", price: 27470, inStock: 'No', features:
{ engine: "2.3L turbo 4-cylinder", horsepower: 310}
},
{
id: 3, make: "Chevrolet", model: "Tahoe", price: 49900, inStock: 'yes',
features: { engine: "5.3L V8", horsepower: 355,}
},
{
id: 4, make: "Tesla", model: "Model 3", price: 39990, inStock: 'yes', features:
{ engine: "Electric", horsepower: 283}
},
{ id: 5, make: "BMW", model: "3 Series", price: 41450, inStock: 'No',
features: { engine: "2.0L turbo 4-cylinder", horsepower: 255}
},
];


// print all car Name
console.log(`ALL CAR NAMES ARE .....`);
cars.forEach(car=>console.log(`Car make Compnay:${car.make} , Car Model :${car.model}`))
console.log("");


//print all car model whose price are greater than 30000 
console.log("CAR MODELS WHOSE PRICE ARE GREATER THAN 30000...");
cars.filter(car=>car.price>30000).forEach(car=>console.log(car.make,car.model))
console.log("");


// print out of stock cars 
console.log("CARS THAT ARE OUT OF STOCK....");
cars.filter(car=>car.inStock=="No").forEach(car=>console.log(car.make,car.model))
 console.log("");

// find the car name whose horse power greater than 300
console.log("CAR NAMES WHOSE HORSE POWER IS GREATER THAN 300");
cars.filter(car=>car.features.horsepower>300).forEach(car=>console.log(car.make,car.model))
console.log("");

// what will be revenue generated when all the available car are sold out 
console.log("TOTAL REVENUE GENERATED WHEN ALL CAR ARE SOLD OUT");
const totalRevenue=cars.map(car=>car.price).reduce((total,price)=>total+=price,0)
console.log(totalRevenue);


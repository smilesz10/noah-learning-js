//function that greets a person by name
/*function greet(name) {
    return "Hello, " + name + "!";
}
console.log(greet("Alice"));
console.log(greet("Bob"));

//function that calculates multiplication of two numbers
function multiply(a, b) {
    return a * b;
}
console.log(multiply(4, 5));
console.log(multiply(10, 2));

//function that gives discount based on age
// if older or =18, discount is given, else no discount
function getDiscount(age) {
    if(age >= 18) {
        return "You are eligible for a discount!";
    }
    return "You are not eligible for a discount.";
}
console.log(getDiscount(20));
console.log(getDiscount(15));

//arrow function, 1
const sum = (x, y) => x + y;
console.log(sum(3, 7));
console.log(sum(10, 15)); 
//2 for 1 params, square of a number
const square = x => x * x;
console.log(square(4));
console.log(square(9)); 
//3, no params, returns a string
const sayHi = () => "Hi there!";
console.log(sayHi());*/
//converting greet and getDiscount functions to arrow functions
const greet = (name) => "Hello, " + name + "!";
console.log(greet("Alice"));
console.log(greet("Bob"));

const getDiscount = (age) => {
    if(age >= 18) {
        return "You are eligible for a discount!";
    }
    return "You are not eligible for a discount.";
};
console.log(getDiscount(20));
console.log(getDiscount(15));   

// callback function example, processes users and callback names from welcome function
function processUser(name, callback) {
    console.log("Processing user: " + name);
    callback(name);
}

const welcome = (name) => {
    console.log("Welcome, " + name + "!");
}

processUser("Alice", welcome);
// printing a discounted array of prices using foreach, discount = price-10
const prices = [100, 200, 300];
prices.forEach((price) => {
    const discountedPrice = price - 10;
    console.log("Discounted price: " + discountedPrice);
} )  

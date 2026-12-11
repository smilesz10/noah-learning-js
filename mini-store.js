const products=[
    {id: 1, name:'mango', price: 2000, stock:10, added:'2026-12-01'},
    {id: 2, name:'banana', price: 1000, stock:20, added:'2026-12-05'},
    {id: 3, name:'avocado', price: 5000, stock:5, added:'2026-12-08'},
    {id: 4, name:'pineapple', price: 8000, stock:3, added:'2026-12-10'},
    {id: 5, name:'orange', price: 3000, stock:0, added:'2026-12-09'},

]
//filtering only products that are in stock (stock>0)
const inStockProducts = products.filter(product => product.stock > 0);
console.log('Products in stock:', inStockProducts);

//mapping to get only the names of the products that are in stock then capitalize them
const productNames = inStockProducts.map(product => product.name.toUpperCase());
console.log('Product names:', productNames);

//finding the product with the id of 3
const productWithId3 = products.find(product => product.id === 3);
console.log('Product with ID 3:', productWithId3);

//sorting products by price in cheapest order
const sortedProducts = products.sort((a, b) => a.price - b.price);
console.log('Products sorted by price:', sortedProducts);

//reducing to get the total price of all products in stock
const totalPriceInStock = inStockProducts.reduce((total, product) => total + product.price * product.stock, 0);
console.log('Total price of products in stock:', totalPriceInStock);
//JSON + date + math
//we are taking the cheapest product, stringify and parse it back;
const cheapestProduct = sortedProducts[0];
const cheapestProductJSON = JSON.stringify(cheapestProduct);
const parsedCheapestProduct = JSON.parse(cheapestProductJSON);
//console.log('Cheapest product:', parsedCheapestProduct);
//then we will give the cheapest prduct a random discount of 5% to 24%
const discountPercentage = Math.floor(Math.random() * (24 - 5 + 1)) + 5; // random number between 5 and 24
const discountAmount = (parsedCheapestProduct.price * discountPercentage) / 100;
const discountedPrice = parsedCheapestProduct.price - discountAmount;
//console.log(`Cheapest product: ${parsedCheapestProduct.name}, Original Price: ${parsedCheapestProduct.price}, Discounted Price: ${discountedPrice.toFixed(2)} (Discount: ${discountPercentage}%)`);
// after that we give the discounted price of the product a date added
const dateAdded = new Date(parsedCheapestProduct.added).toDateString();
console.log(`${parsedCheapestProduct.name} is now ${discountedPrice.toFixed(2)} after a ${discountPercentage}% discount,  Added on ${dateAdded}`);

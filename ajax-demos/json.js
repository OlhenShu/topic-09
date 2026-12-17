const product = { title: "Desk lamp", price: 35, sale: undefined };
const text = JSON.stringify(product);
console.log(text);
console.log(typeof text);

const back = JSON.parse(text);
console.log(back.price + 1);

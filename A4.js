function getProductNames(items) {
    return items.map(function (item) { return item.name; });
}
var products = [
    { name: "Pen", price: 12 },
    { name: "Laptop", price: 1200 },
];
console.log("Product names:", getProductNames(products));

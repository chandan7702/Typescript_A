interface Product {
  name: string;
  price: number;
}

function getProductNames(items: Product[]): string[] {
  return items.map(item => item.name);
}

const products: Product[] = [
  { name: "Pen", price: 12 },
  { name: "Laptop", price: 1200 },
];

console.log("Product names:", getProductNames(products));

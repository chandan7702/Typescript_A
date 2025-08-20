interface Order {
  id: number;
  customer: string;
  items: string[];
  status: "pending" | "processing" | "completed" | "cancelled";
}

const defaultOrder: Order = {
  id: 0,
  customer: "John",
  items: [],
  status: "pending"
};

function createOrder(customer: string, items: string[]): Order {
  return { ...defaultOrder, id: Date.now(), customer, items };
}

function updateOrder(order: Order, updates: Partial<Order>): Order {
  return { ...order, ...updates };
}

function getOrderSummary(order: Readonly<Order>): string {
  return `${order.customer} - ${order.status}: ${order.items.length} items`;
}


const order1 = createOrder("chandan", ["Pen", "Notebook"]);
console.log("Order 1:", getOrderSummary(order1));

const updatedOrder = updateOrder(order1, { status: "completed" });
console.log("Updated:", getOrderSummary(updatedOrder));

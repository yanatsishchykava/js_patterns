import { OrderFactory } from "./OrderFactory";
import { OrderComposite } from "../composite/OrderComposite";
import { OrderItem } from "../composite/OrderItem";

export class PhysicalOrderFactory extends OrderFactory {
  createOrder(): OrderComposite {
    const order = new OrderComposite();

    order.add(new OrderItem("Phone", 1300));
    order.add(new OrderItem("Delivery", 50));

    return order;
  }
}

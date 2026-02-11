import { OrderFactory } from "./OrderFactory";
import { OrderComposite } from "../composite/OrderComposite";
import { OrderItem } from "../composite/OrderItem";

export class DigitalOrderFactory extends OrderFactory {
  createOrder(): OrderComposite {
    const order = new OrderComposite();

    order.add(new OrderItem("Course", 500));

    return order;
  }
}

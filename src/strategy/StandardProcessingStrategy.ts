import { OrderProcessingStrategy } from "./OrderProcessingStrategy";
import { OrderComposite } from "../composite/OrderComposite";

export class StandardProcessingStrategy implements OrderProcessingStrategy {
  process(order: OrderComposite): string {
    const total = order.getPrice();
    return "Standard processing. Total: " + total;
  }
}

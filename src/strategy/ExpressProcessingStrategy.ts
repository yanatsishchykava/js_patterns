import { OrderProcessingStrategy } from "./OrderProcessingStrategy";
import { OrderComposite } from "../composite/OrderComposite";

export class ExpressProcessingStrategy implements OrderProcessingStrategy {
  process(order: OrderComposite): string {
    const total = order.getPrice();
    const expressFee = 20;
    return "Express processing. Total with fee: " + (total + expressFee);
  }
}

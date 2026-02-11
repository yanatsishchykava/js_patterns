import { OrderComposite } from "../composite/OrderComposite";

export interface OrderProcessingStrategy {
  process(order: OrderComposite): string;
}

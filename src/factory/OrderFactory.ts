import { OrderComposite } from "../composite/OrderComposite";

export abstract class OrderFactory {
  abstract createOrder(): OrderComposite;
}

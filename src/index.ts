import { DigitalOrderFactory } from "./factory/DigitalOrderFactory";
import { ExpressProcessingStrategy } from "./strategy/ExpressProcessingStrategy";

//создание заказа
const factory = new DigitalOrderFactory();
const order = factory.createOrder();

//обработка
const strategy = new ExpressProcessingStrategy();
const result = strategy.process(order);

console.log("Order items:", order.getDescription());
console.log("Total price:", order.getPrice());
console.log(result);

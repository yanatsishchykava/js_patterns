import { OrderComponent } from "./OrderComponent";

export class OrderItem implements OrderComponent {
  private name: string;
  private price: number;

  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }

  getPrice(): number {
    return this.price;
  }

  getDescription(): string {
    return this.name;
  }
}

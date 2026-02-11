import { OrderComponent } from "./OrderComponent";

export class OrderComposite implements OrderComponent {
  private components: OrderComponent[] = [];

  add(component: OrderComponent): void {
    this.components.push(component);
  }

  getPrice(): number {
    return this.components.reduce(
      (total, component) => total + component.getPrice(), 0
    );
  }

  getDescription(): string {
    return this.components
      .map(component => component.getDescription())
      .join(", ");
  }
}

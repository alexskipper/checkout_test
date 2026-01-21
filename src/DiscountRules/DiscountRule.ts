import { Product } from "../Product/Product";

/**
 * Abstract discount rule class
 */
export abstract class DiscountRule {
  public appliesTo(sku: string): boolean {
    throw new Error("appliesTo method must be implemented");
  }

  public calculatePrice(quantity: number, product: Product): number {
    throw new Error("calculatePrice method must be implemented");
  }
}

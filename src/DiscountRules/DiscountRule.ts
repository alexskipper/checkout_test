import { Product } from "../Product/Product";

/**
 * Abstract discount rule class
 */
export abstract class DiscountRule {
  /**
   * discount rule applies to given SKU
   */
  public appliesTo(sku: string): boolean {
    throw new Error("appliesTo method must be implemented");
  }

  /**
   * calculate discounted price based on quantity and product
   */
  public calculatePrice(qty: number, product: Product): number {
    throw new Error("calculatePrice method must be implemented");
  }
}

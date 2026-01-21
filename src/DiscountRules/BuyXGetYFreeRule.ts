import type { Product } from "../Product/Product";
import { DiscountRule } from "./DiscountRule";

/**
 * Buy X Get Y Free discount rule
 *
 * For every X items purchased, only pay for Y items
 */
export class BuyXGetYFreeRule extends DiscountRule {
  private sku: string;
  private buyQty: number;
  private payQty: number;

  constructor(sku: string, buyQty: number, payQty: number) {
    super();
    this.sku = sku;
    this.buyQty = buyQty;
    this.payQty = payQty;
  }

  /**
   * SKU check
   */
  public appliesTo(sku: string): boolean {
    return sku === this.sku;
  }

  /**
   * Split qty into groups of buyQty, for each group only pay for payQty
   * Add any remaining items that don't make up a full group
   */
  public calculatePrice(qty: number, product: Product): number {
    const groups = Math.floor(qty / this.buyQty);
    const remaining = qty % this.buyQty;
    const payableItems = groups * this.payQty + remaining;

    return payableItems * product.price;
  }
}

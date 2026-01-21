import type { Product } from "../Product/Product";
import { DiscountRule } from "./DiscountRule";

/**
 * Bulk price discount rule
 *
 * Applies a fixed discount price when a minimum quantity is purchased
 */
export class BulkPriceRule extends DiscountRule {
  private sku: string;
  private minQty: number;
  private discountPrice: number;

  constructor(sku: string, minQty: number, discountPrice: number) {
    super();
    this.sku = sku;
    this.minQty = minQty;
    this.discountPrice = discountPrice;
  }

  public appliesTo(sku: string): boolean {
    return sku === this.sku;
  }

  public calculatePrice(qty: number, product: Product): number {
    if (qty >= this.minQty) {
      return this.discountPrice * qty;
    }
    return product.price * qty;
  }
}

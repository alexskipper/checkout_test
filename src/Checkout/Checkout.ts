import { DiscountRule } from "../DiscountRules/DiscountRule";
import { Product } from "../Product/Product";

/**
 * Checkout system
 *
 * Main thing to note is that discount rules are organized by SKU for efficient lookups
 * This is a common issue I've come across, where the first thing to try is looping through all
 * products then all rules which ends up causing issues in scenarios such as:
 * - large amounts of discount rules
 * - bots that try to checkout with hundreds of products in the cart
 */
export class Checkout {
  private cart: Map<string, number> = new Map();
  private discountRulesBySku: Map<string, Array<DiscountRule>>;
  private products: { [sku: string]: Product };

  constructor(products: { [sku: string]: Product }, discountRulesBySku: Map<string, Array<DiscountRule>>) {
    this.products = products;
    this.discountRulesBySku = discountRulesBySku;
  }

  public addToCart(sku: string) {
    const currentQty = this.cart.get(sku) || 0;
    this.cart.set(sku, currentQty + 1);
  }

  public clearCart() {
    this.cart.clear();
  }

  public total(): number {
    let totalPrice = 0;

    this.cart.forEach((qty, sku) => {
      const product = this.products[sku];
      const rules = this.discountRulesBySku.get(sku) || [];
      let bestPrice = product.price * qty;

      // early exit if no rules
      if (rules.length === 0) {
        totalPrice += bestPrice;
        return;
      }

      for (const rule of rules) {
        if (rule.appliesTo(sku)) {
          const discountedPrice = rule.calculatePrice(qty, product);
          bestPrice = Math.min(bestPrice, discountedPrice);
        }
      }

      totalPrice += bestPrice;
    });

    return totalPrice;
  }
}

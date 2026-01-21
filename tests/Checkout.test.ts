import { Checkout } from "../src/Checkout/Checkout";
import { BulkPriceRule } from "../src/DiscountRules/BulkPriceRule";
import { BuyXPayForYRule } from "../src/DiscountRules/BuyXPayForYRule";
import { DiscountRule } from "../src/DiscountRules/DiscountRule";
import { Product } from "../src/Product/Product";

describe("Checkout", () => {
  let products: { [sku: string]: Product };
  let discountRulesBySku: Map<string, Array<DiscountRule>>;
  let checkout: Checkout;

  beforeEach(() => {
    products = {
      A: new Product("A", "Product A", 10.0),
      B: new Product("B", "Product B", 20.0),
      C: new Product("C", "Product C", 5.0),
    };

    discountRulesBySku = new Map();
    discountRulesBySku.set("A", [new BulkPriceRule("A", 3, 8.0)]);
    discountRulesBySku.set("B", [new BuyXPayForYRule("B", 2, 1)]);

    checkout = new Checkout(products, discountRulesBySku);
  });

  it("should calculate total for single item with no discount", () => {
    checkout.addToCart("C");
    expect(checkout.total()).toBe(5.0);
  });

  it("should calculate total for multiple items with no discount", () => {
    checkout.addToCart("C");
    checkout.addToCart("C");
    expect(checkout.total()).toBe(10.0);
  });

  it("should apply bulk discount correctly", () => {
    // 3 items at bulk price 8.0 each = 24.0
    checkout.addToCart("A");
    checkout.addToCart("A");
    checkout.addToCart("A");
    expect(checkout.total()).toBe(24.0);
  });

  it("should apply buy X pay Y discount correctly", () => {
    // Buy 2 pay 1: 2 items = pay for 1 = 20.0
    checkout.addToCart("B");
    checkout.addToCart("B");
    expect(checkout.total()).toBe(20.0);
  });

  it("should handle mixed items with different discounts", () => {
    checkout.addToCart("A"); // 10.0
    checkout.addToCart("B"); // 20.0 (buy 2 pay 1, but only 1 item so full price)
    checkout.addToCart("C"); // 5.0
    expect(checkout.total()).toBe(35.0);
  });

  it("should handle multiple discount rules and choose the best one", () => {
    // Add a second rule for product A that's worse
    const rules = discountRulesBySku.get("A") || [];
    rules.push(new BulkPriceRule("A", 5, 9.0)); // Worse than 8.0 for 3 items
    discountRulesBySku.set("A", rules);

    checkout.addToCart("A");
    checkout.addToCart("A");
    checkout.addToCart("A");
    expect(checkout.total()).toBe(24.0); // Should choose the better discount
  });

  it("should clear cart correctly", () => {
    checkout.addToCart("A");
    checkout.addToCart("B");
    expect(checkout.total()).toBe(30.0);

    checkout.clearCart();
    expect(checkout.total()).toBe(0);
  });

  it("should handle empty cart", () => {
    expect(checkout.total()).toBe(0);
  });

  it("should handle large quantities", () => {
    // 10 items of A: bulk discount at 8.0 each = 80.0
    for (let i = 0; i < 10; i++) {
      checkout.addToCart("A");
    }
    expect(checkout.total()).toBe(80.0);
  });

  it("should handle items not in discount rules", () => {
    checkout.addToCart("C");
    checkout.addToCart("C");
    expect(checkout.total()).toBe(10.0);
  });

  it("should accumulate quantities correctly", () => {
    checkout.addToCart("A");
    checkout.addToCart("A");
    checkout.addToCart("A");
    checkout.addToCart("A"); // 4 items

    // Bulk discount applies to all 4 at 8.0 each = 32.0
    expect(checkout.total()).toBe(32.0);
  });
});

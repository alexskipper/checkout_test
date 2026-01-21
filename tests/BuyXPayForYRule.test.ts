import { BuyXPayForYRule } from "../src/DiscountRules/BuyXPayForYRule";
import { Product } from "../src/Product/Product";

describe("BuyXPayForYRule", () => {
  let product: Product;
  let rule: BuyXPayForYRule;

  beforeEach(() => {
    product = new Product("TEST", "Test Product", 10.0);
    rule = new BuyXPayForYRule("TEST", 3, 2); // Buy 3, pay for 2
  });

  it("should apply to the correct SKU", () => {
    expect(rule.appliesTo("TEST")).toBe(true);
    expect(rule.appliesTo("OTHER")).toBe(false);
  });

  it("should return regular price when quantity is below buy threshold", () => {
    const price = rule.calculatePrice(2, product);
    expect(price).toBe(20.0); // 2 * 10.0
  });

  it("should apply discount for exact buy quantity", () => {
    const price = rule.calculatePrice(3, product);
    expect(price).toBe(20.0); // Pay for 2 out of 3
  });

  it("should apply discount for multiple groups", () => {
    const price = rule.calculatePrice(6, product);
    expect(price).toBe(40.0); // Pay for 4 out of 6 (2 groups * 2 pay items)
  });

  it("should handle remaining items after groups", () => {
    const price = rule.calculatePrice(4, product);
    expect(price).toBe(30.0); // Pay for 2 (from 1 group) + 1 remaining = 3 total
  });

  it("should handle buy 2 pay 1 (50% off)", () => {
    const buy2pay1Rule = new BuyXPayForYRule("TEST", 2, 1);
    const price = buy2pay1Rule.calculatePrice(4, product);
    expect(price).toBe(20.0); // Pay for 2 out of 4
  });

  it("should handle buy 1 pay 1 (no discount)", () => {
    const noDiscountRule = new BuyXPayForYRule("TEST", 1, 1);
    const price = noDiscountRule.calculatePrice(3, product);
    expect(price).toBe(30.0); // Pay for all 3
  });
});

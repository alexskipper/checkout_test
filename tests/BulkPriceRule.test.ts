import { BulkPriceRule } from "../src/DiscountRules/BulkPriceRule";
import { Product } from "../src/Product/Product";

describe("BulkPriceRule", () => {
  let product: Product;
  let rule: BulkPriceRule;

  beforeEach(() => {
    product = new Product("TEST", "Test Product", 10.0);
    rule = new BulkPriceRule("TEST", 3, 8.0);
  });

  it("should apply to the correct SKU", () => {
    expect(rule.appliesTo("TEST")).toBe(true);
    expect(rule.appliesTo("OTHER")).toBe(false);
  });

  it("should return regular price when quantity is below minimum", () => {
    const price = rule.calculatePrice(2, product);
    expect(price).toBe(20.0); // 2 * 10.00
  });

  it("should apply bulk discount when quantity meets minimum", () => {
    const price = rule.calculatePrice(3, product);
    expect(price).toBe(24.0); // 3 * 8.00
  });

  it("should apply bulk discount when quantity exceeds minimum", () => {
    const price = rule.calculatePrice(5, product);
    expect(price).toBe(40.0); // 5 * 8.00
  });

  it("should handle zero discount price", () => {
    const zeroRule = new BulkPriceRule("TEST", 2, 0);
    const price = zeroRule.calculatePrice(2, product);
    expect(price).toBe(0);
  });
});

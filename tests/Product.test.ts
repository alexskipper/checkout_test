import { Product } from "../src/Product/Product";

describe("Product", () => {
  it("should create a product with correct properties", () => {
    const product = new Product("12345", "Test Product", 29.99);

    expect(product.sku).toBe("12345");
    expect(product.name).toBe("Test Product");
    expect(product.price).toBe(29.99);
  });

  it("should handle different data types correctly", () => {
    const product = new Product("ABC123", "Another Product", 0);

    expect(product.sku).toBe("ABC123");
    expect(product.name).toBe("Another Product");
    expect(product.price).toBe(0);
  });

  it("should handle decimal prices", () => {
    const product = new Product("DECIMAL", "Decimal Product", 19.99);

    expect(product.price).toBe(19.99);
  });
});

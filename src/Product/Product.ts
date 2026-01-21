/**
 * Simple product class
 */
export class Product {
  public sku: string;
  public name: string;
  public price: number;

  constructor(sku: string, name: string, price: number) {
    this.sku = sku;
    this.name = name;
    this.price = price;
  }
}

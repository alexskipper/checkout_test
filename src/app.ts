import { Checkout } from "./Checkout/Checkout";
import { BulkPriceRule } from "./DiscountRules/BulkPriceRule";
import { BuyXGetYFreeRule } from "./DiscountRules/BuyXGetYFreeRule";
import { DiscountRule } from "./DiscountRules/DiscountRule";
import { Product } from "./Product/Product";

const products: { [sku: string]: Product } = {
  "9325336130810": new Product("9325336130810", "Game of Thrones: Season 1", 39.49),
  "9325336028278": new Product("9325336028278", "The Fresh Prince of Bel-Air", 19.99),
  "9780201835953": new Product("9780201835953", "The Mythical Man-Month", 31.87),
  "9781430219484": new Product("9781430219484", "Coders at Work", 28.72),
  "9780132071482": new Product("9780132071482", "Artificial Intelligence", 119.92),
};

const discountRulesBySku: Map<string, Array<DiscountRule>> = new Map();
discountRulesBySku.set("9780201835953", [new BulkPriceRule("9780201835953", 10, 21.99)]);
discountRulesBySku.set("9781430219484", [new BuyXGetYFreeRule("9781430219484", 3, 2)]);

const checkout = new Checkout(products, discountRulesBySku);

// example 1
for (let i = 0; i < 10; i++) {
  checkout.addToCart("9780201835953");
}

console.log("Total price: $" + checkout.total().toFixed(2));

checkout.clearCart();

// example 2
for (let i = 0; i < 3; i++) {
  checkout.addToCart("9781430219484");
}

console.log("Total price: $" + checkout.total().toFixed(2));

## Checkout Test

A TypeScript implementation of a checkout system with discount rules.

### Features

- Product catalog with SKU, name, and price
- Shopping cart functionality
- Two types of discount rules:
  - Bulk pricing (buy X+ items at discounted price)
  - Buy X Pay Y (buy X items, pay for Y items)

### Installation & Running

```bash
npm install
npm run start
```

### Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Test Coverage

- 26 tests covering all classes and discount logic
- 78% statement coverage, 93% branch coverage
- 100% coverage for core business logic (Product, Checkout, DiscountRules)

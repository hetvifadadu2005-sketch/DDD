import { logError } from "./logger.js";

// ============================================================================
// EXERCISE 7: Currency Confusion
//
// ANTI-PATTERN: Using raw numbers for money leads to:
// - Mixing cents and dollars
// - Incorrect totals
//
// DDD FIX: Create a Money Value Object with currency awareness
// ============================================================================

type Money = {
  amount: number;
  currency: "USD";
};

function createMoney(amount: number, currency: "USD"): Money {
  if (!Number.isInteger(amount)) {
    throw new Error("Money amount must be in cents (integer)");
  }

  if (amount < 0) {
    throw new Error("Money cannot be negative");
  }

  return { amount, currency };
}

function addMoney(a: Money, b: Money): Money {
  if (a.currency !== b.currency) {
    throw new Error("Cannot mix currencies");
  }

  return {
    amount: a.amount + b.amount,
    currency: a.currency,
  };
}

export function exercise7_CurrencyConfusion() {
  console.log("\n💱 Exercise 7: Currency Confusion\n");

  // ❌ Case 1: Mixed units (dollars vs cents)
  try {
    const items = [
      { name: "Burger", price: createMoney(1250, "USD") }, // $12.50
      { name: "Pizza", price: createMoney(1850, "USD") }, // $18.50
    ];

    const total = items.reduce(
      (sum, item) => addMoney(sum, item.price),
      createMoney(0, "USD"),
    );

    console.log("Total:", `$${(total.amount / 100).toFixed(2)}`);
  } catch (error) {
    logError(7, "Currency calculation error", {
      error,
    });
  }

  // ❌ Case 2: Invalid (decimal input instead of cents)
  try {
    const price = createMoney(12.5, "USD"); // invalid
    console.log(price);
  } catch (error) {
    logError(7, "Decimal money not allowed", {
      amount: 12.5,
      error,
    });
  }

  // ❌ Case 3: Negative money
  try {
    const price = createMoney(-500, "USD");
    console.log(price);
  } catch (error) {
    logError(7, "Negative money not allowed", {
      amount: -500,
      error,
    });
  }

  // ✅ Case 4: Valid calculation
  try {
    const item1 = createMoney(1000, "USD"); // $10.00
    const item2 = createMoney(2500, "USD"); // $25.00

    const total = addMoney(item1, item2);

    console.log("Valid total:", `$${(total.amount / 100).toFixed(2)}`);
  } catch (error) {
    logError(7, "Unexpected valid case failure", {
      error,
    });
  }
}

import { logError } from "./logger.js";

// ============================================================================
// EXERCISE 6: Temporal Logic Error (Operating Hours)
//
// ANTI-PATTERN: Using raw numbers for hours leads to:
// - Invalid hours (e.g., 25, -5)
// - Incorrect logic when hours cross midnight
//
// DDD FIX: Create proper validation + correct time logic
// ============================================================================

type Hour = number & { readonly __brand: unique symbol };

function createHour(value: number): Hour {
  if (!Number.isInteger(value)) {
    throw new Error("Hour must be an integer");
  }

  if (value < 0 || value > 23) {
    throw new Error("Hour must be between 0 and 23");
  }

  return value as Hour;
}

type Restaurant = {
  name: string;
  opensAt: Hour;
  closesAt: Hour;
};

function isOpen(restaurant: Restaurant, currentHour: Hour): boolean {
  const opens = restaurant.opensAt;
  const closes = restaurant.closesAt;

  // ✔ FIX: handle overnight case
  if (opens < closes) {
    return currentHour >= opens && currentHour < closes;
  } else {
    // overnight (e.g., 22 → 6)
    return currentHour >= opens || currentHour < closes;
  }
}

export function exercise6_TemporalLogicError() {
  console.log("\n⏰ Exercise 6: Temporal Logic Error\n");

  // ❌ Case 1: Overnight logic failure (fixed now)
  try {
    const restaurant: Restaurant = {
      name: "Joe's Diner",
      opensAt: createHour(22),
      closesAt: createHour(6),
    };

    const testHour = createHour(2);

    const isOpenCalculated = isOpen(restaurant, testHour);

    console.log("Restaurant open at 2?", isOpenCalculated);
  } catch (error) {
    logError(6, "Overnight logic failure", {
      restaurant: "Joe's Diner",
      error,
    });
  }

  // ❌ Case 2: Invalid hours
  try {
    const restaurant: Restaurant = {
      name: "Broken Cafe",
      opensAt: createHour(25), // invalid
      closesAt: createHour(-5), // invalid
    };

    console.log(restaurant);
  } catch (error) {
    logError(6, "Invalid hours detected", {
      opensAt: 25,
      closesAt: -5,
      error,
    });
  }

  // ✅ Case 3: Valid normal hours
  try {
    const restaurant: Restaurant = {
      name: "Day Cafe",
      opensAt: createHour(9),
      closesAt: createHour(18),
    };

    const isOpenCalculated = isOpen(restaurant, createHour(12));

    console.log("Day Cafe open at 12?", isOpenCalculated);
  } catch (error) {
    logError(6, "Unexpected valid case failure", {
      error,
    });
  }
}

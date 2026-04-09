import { logError } from "./logger.js"

// ==========================
// Value Object: Quantity
// ==========================
type Quantity = number & { readonly __brand: unique symbol }

function createQuantity(value: number): Quantity {
  if (!Number.isInteger(value)) {
    throw new Error("Quantity must be an integer")
  }

  if (value <= 0) {
    throw new Error("Quantity must be positive")
  }

  if (value > 1000) {
    throw new Error("Quantity too large")
  }

  return value as Quantity
}

// ==========================
// REQUIRED EXPORT NAME (IMPORTANT)
// ==========================
export function exercise2_PrimitiveQuantity() {
  console.log("\n Exercise 2: Primitive Quantity Problem\n")

  //  Negative quantity
  try {
    const order = {
      itemName: "Pizza",
      quantity: createQuantity(-3),
      pricePerUnit: 15,
    }

    console.log(order)
  } catch (error) {
    logError(2, "Negative quantity detected", {
      item: "Pizza",
      quantity: -3,
      error,
    })
  }

  //  Too large quantity
  try {
    const order = {
      itemName: "Coffee",
      quantity: createQuantity(50000),
      pricePerUnit: 3,
    }

    console.log(order)
  } catch (error) {
    logError(2, "Excessive quantity detected", {
      item: "Coffee",
      quantity: 50000,
      error,
    })
  }

  //  Decimal quantity
  try {
    const order = {
      itemName: "Burger",
      quantity: createQuantity(2.5),
      pricePerUnit: 10,
    }

    console.log(order)
  } catch (error) {
    logError(2, "Decimal quantity not allowed", {
      item: "Burger",
      quantity: 2.5,
      error,
    })
  }

  //  Valid case
  try {
    const order = {
      itemName: "Sandwich",
      quantity: createQuantity(2),
      pricePerUnit: 8,
    }

    const total = order.quantity * order.pricePerUnit

    console.log("Valid order:", order)
    console.log("Total:", total)
  } catch (error) {
    logError(2, "Unexpected error in valid case", error)
  }
}
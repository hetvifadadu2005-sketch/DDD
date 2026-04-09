import { logError } from "./logger.js"

// ============================================================================
// EXERCISE 4: Business Rule Violation (Table Capacity)
//
// ANTI-PATTERN: Using raw numbers allows impossible states like:
// - More guests than capacity
// - Negative guest count
//
// DDD FIX: Enforce rules inside creation logic
// ============================================================================

type Table = {
  tableNumber: number
  capacity: number
  currentGuests: number
}

function createTable(tableNumber: number, capacity: number, currentGuests: number): Table {
  if (!Number.isInteger(capacity) || capacity <= 0) {
    throw new Error("Capacity must be a positive integer")
  }

  if (!Number.isInteger(currentGuests)) {
    throw new Error("Guest count must be an integer")
  }

  if (currentGuests < 0) {
    throw new Error("Guests cannot be negative")
  }

  if (currentGuests > capacity) {
    throw new Error("Guests exceed table capacity")
  }

  return {
    tableNumber,
    capacity,
    currentGuests,
  }
}

export function exercise4_BusinessRuleViolation() {
  console.log("\n Exercise 4: Business Rule Violation (Table Capacity)\n")

  //  Case 1: Over capacity
  try {
    const table = createTable(5, 4, 7)
    console.log(table)
  } catch (error) {
    logError(4, "Table overcapacity", {
      tableNumber: 5,
      capacity: 4,
      currentGuests: 7,
      error,
    })
  }

  //  Case 2: Negative guests
  try {
    const table = createTable(3, 6, -2)
    console.log(table)
  } catch (error) {
    logError(4, "Negative guest count", {
      tableNumber: 3,
      capacity: 6,
      currentGuests: -2,
      error,
    })
  }

  //  Case 3: Valid table
  try {
    const table = createTable(1, 4, 3)
    console.log("Valid table:", table)
  } catch (error) {
    logError(4, "Unexpected valid case failure", {
      error,
    })
  }
}
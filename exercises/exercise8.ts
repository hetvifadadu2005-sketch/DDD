import { logError } from "./logger.js"

// ============================================================================
// EXERCISE 8: Email Validation Gap
//
// ANTI-PATTERN: Using raw strings for emails allows:
// - Invalid formats
// - Empty emails
//
// DDD FIX: Create an Email Value Object with validation
// ============================================================================

type Email = string & { readonly __brand: unique symbol }

function createEmail(value: string): Email {
  if (!value || value.trim() === "") {
    throw new Error("Email cannot be empty")
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!emailRegex.test(value)) {
    throw new Error("Invalid email format")
  }

  return value as Email
}

export function exercise8_EmailValidationGap() {
  console.log("\n Exercise 8: Email Validation Gap\n")

  //  Case 1: Invalid emails
  try {
    const customers = [
      { name: "Alice", email: createEmail("alice@example.com") },
      { name: "Bob", email: createEmail("not-an-email") },
      { name: "Charlie", email: createEmail("charlie@@double.com") },
      { name: "Diana", email: createEmail("@no-local-part.com") },
      { name: "Eve", email: createEmail("eve@") },
      { name: "Frank", email: createEmail(" ") },
    ]

    console.log(customers)
  } catch (error) {
    logError(8, "Invalid email detected", {
      error,
    })
  }

  //  Case 2: Empty email
  try {
    const customer = {
      name: "Ghost",
      email: createEmail(""),
    }

    console.log(customer)
  } catch (error) {
    logError(8, "Empty email not allowed", {
      email: "",
      error,
    })
  }

  //  Case 3: Valid emails
  try {
    const customers = [
      { name: "Valid User", email: createEmail("valid@example.com") },
    ]

    console.log("Valid customers:", customers)
  } catch (error) {
    logError(8, "Unexpected valid case failure", {
      error,
    })
  }
}
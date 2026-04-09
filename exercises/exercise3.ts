import { logError } from "./logger.js"

// ==========================
// Branded Types (DDD style)
// ==========================
type Email = string & { readonly __brand: unique symbol }
type Phone = string & { readonly __brand: unique symbol }
type Name = string & { readonly __brand: unique symbol }

function createEmail(value: string): Email {
  if (!value.includes("@") || value.trim().length < 5) {
    throw new Error("Invalid email format")
  }
  return value as Email
}

function createPhone(value: string): Phone {
  if (!/^[0-9+\-() ]{6,}$/.test(value)) {
    throw new Error("Invalid phone format")
  }
  return value as Phone
}

function createName(value: string): Name {
  if (value.trim().length === 0) {
    throw new Error("Name cannot be empty")
  }
  return value as Name
}

// ==========================
// Exercise 3
// ==========================
export function exercise3_StringConfusion() {
  console.log("\n👤 Exercise 3: String Confusion\n")

  //  Case 1: wrong semantic mix (email/name/phone confusion)
  try {
    const customer = {
      name: createName("John Doe"),
      email: createEmail("john@example.com"),
      phone: createPhone("555-PIZZA"), // invalid
    }

    logError(3, "Invalid customer data (type mix issue)", customer)
  } catch (error) {
    logError(3, "Phone validation failed", error)
  }

  //  Case 2: empty strings
  try {
    const customer = {
      name: createName(""),
      email: createEmail(""),
      phone: createPhone(""),
    }

    logError(3, "Empty fields should not be allowed", customer)
  } catch (error) {
    logError(3, "Empty field validation triggered correctly", error)
  }

  //  Case 3: fully invalid email cases (semantic failure)
  const invalidEmails = [
    "not-an-email",
    "charlie@@double.com",
    "@no-local-part.com",
    "eve@",
    " "
  ]

  for (const email of invalidEmails) {
    try {
      const customer = {
        name: createName("Test User"),
        email: createEmail(email),
        phone: createPhone("+33 123 456 789"),
      }

      logError(3, "Invalid email unexpectedly accepted", customer)
    } catch (error) {
      logError(3, "Email validation correctly rejected input", {
        email,
        error,
      })
    }
  }

  //  Case 4: valid data
  try {
    const customer = {
      name: createName("Alice"),
      email: createEmail("alice@example.com"),
      phone: createPhone("+33 123 456 789"),
    }

    console.log(" Valid customer:", customer)
  } catch (error) {
    logError(3, "Unexpected failure on valid data", error)
  }
}
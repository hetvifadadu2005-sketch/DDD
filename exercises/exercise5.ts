import { logError } from "./logger.js";

// ============================================================================
// EXERCISE 5: Identity Crisis (Order IDs)
//
// ANTI-PATTERN: Using raw strings for IDs allows:
// - Empty IDs
// - Duplicate IDs
// - Invalid formats
//
// DDD FIX: Create a strong OrderId with validation
// ============================================================================

type OrderId = string & { readonly __brand: unique symbol };

function createOrderId(id: string): OrderId {
  if (!id || id.trim() === "") {
    throw new Error("Order ID cannot be empty");
  }

  // simple format check (you can adjust if needed)
  if (!/^[A-Za-z0-9\-]+$/.test(id)) {
    throw new Error("Invalid Order ID format");
  }

  return id as OrderId;
}

export function exercise5_IdentityCrisis() {
  console.log("\n🆔 Exercise 5: Identity Crisis (Order IDs)\n");

  const seenIds = new Set<string>();

  //  Case 1: Empty ID
  try {
    const order = {
      orderId: createOrderId(""),
      customerName: "Alice",
      total: 25,
    };

    console.log(order);
  } catch (error) {
    logError(5, "Empty Order ID", {
      orderId: "",
      error,
    });
  }

  //  Case 2: Duplicate IDs
  try {
    const id = createOrderId("12345");

    if (seenIds.has(id)) {
      throw new Error("Duplicate Order ID");
    }
    seenIds.add(id);

    const order1 = {
      orderId: id,
      customerName: "Bob",
      total: 30,
    };

    const order2 = {
      orderId: id, // duplicate
      customerName: "Charlie",
      total: 15,
    };

    if (seenIds.has(order2.orderId)) {
      throw new Error("Duplicate Order ID");
    }

    console.log(order1, order2);
  } catch (error) {
    logError(5, "Duplicate Order ID detected", {
      orderId: "12345",
      error,
    });
  }

  //  Case 3: Invalid format
  try {
    const order = {
      orderId: createOrderId("not-a-number!!"),
      customerName: "Diana",
      total: 20,
    };

    console.log(order);
  } catch (error) {
    logError(5, "Invalid Order ID format", {
      orderId: "not-a-number!!",
      error,
    });
  }

  //  Case 4: Valid order
  try {
    const id = createOrderId("ORD-1001");

    if (seenIds.has(id)) {
      throw new Error("Duplicate Order ID");
    }
    seenIds.add(id);

    const order = {
      orderId: id,
      customerName: "Eve",
      total: 50,
    };

    console.log("Valid order:", order);
  } catch (error) {
    logError(5, "Unexpected valid case failure", {
      error,
    });
  }
}

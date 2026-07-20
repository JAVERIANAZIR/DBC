import { db } from "./firebase-config.js";

import {
  collection,
  addDoc,
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

export async function saveOrder(name, phone, address, cart) {
  try {
    if (!db) {
      console.warn("Firestore database is not initialized. Update firebase-config.js with your actual Firebase project keys.");
      return null;
    }

    const subtotal = cart.reduce(
      (total, item) => total + item.price * item.qty,
      0
    );

    const delivery = subtotal >= 2500 ? 0 : 200;
    const total = subtotal + delivery;

    const orderData = {
      customerName: name,
      customerPhone: phone,
      customerAddress: address,
      items: cart.map((item) => ({
        pizzaName: item.name,
        size: item.size,
        quantity: item.qty,
        price: item.price,
      })),
      subtotal,
      deliveryFee: delivery,
      totalAmount: total,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    const docRef = await addDoc(collection(db, "orders"), orderData);
    console.log("Order saved:", docRef.id);
    return docRef.id;
  } catch (error) {
    console.error("Error saving order:", error);
    return null;
  }
}
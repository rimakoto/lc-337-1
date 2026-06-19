import { Subscription, STORAGE_KEY, generateId } from "@/types/subscription";

export function getSubscriptions(): Subscription[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (e) {
    console.error("Failed to read subscriptions from localStorage", e);
  }
  return [];
}

export function addSubscription(email: string): Subscription {
  const subscriptions = getSubscriptions();
  const newSubscription: Subscription = {
    id: generateId(),
    email,
    createdAt: Date.now(),
  };
  subscriptions.unshift(newSubscription);
  saveSubscriptions(subscriptions);
  return newSubscription;
}

export function deleteSubscription(id: string): void {
  const subscriptions = getSubscriptions();
  const filtered = subscriptions.filter((s) => s.id !== id);
  saveSubscriptions(filtered);
}

export function emailExists(email: string): boolean {
  const subscriptions = getSubscriptions();
  return subscriptions.some((s) => s.email.toLowerCase() === email.toLowerCase());
}

function saveSubscriptions(subscriptions: Subscription[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(subscriptions));
  } catch (e) {
    console.error("Failed to save subscriptions to localStorage", e);
  }
}

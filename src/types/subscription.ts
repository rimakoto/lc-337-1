export interface Subscription {
  id: string;
  email: string;
  createdAt: number;
}

export const STORAGE_KEY = "email_subscriptions";

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

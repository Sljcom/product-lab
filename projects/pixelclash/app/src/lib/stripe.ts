import { loadStripe } from "@stripe/stripe-js";

const stripeKey = import.meta.env["VITE_STRIPE_PUBLISHABLE_KEY"] as string;

export const stripePromise = loadStripe(stripeKey ?? "pk_test_placeholder");

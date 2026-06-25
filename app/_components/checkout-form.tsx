"use client";

import {
  EmbeddedCheckout,
  EmbeddedCheckoutProvider,
} from "@stripe/react-stripe-js";
import { createCheckoutSession } from "../_actions/stripe-action";
import getStripe from "@/utils/get-stripe";

const stripePromise = getStripe();

export default function Checkout({ planId }: { planId: string }) {
  async function fetchClientSecret() {
    const clientSecret = await createCheckoutSession(planId);
    if (!clientSecret)
      throw new Error("Error while fetching stripe client secret.");
    return clientSecret;
  }

  return (
    <div id="checkout" className="w-full min-h-200">
      <EmbeddedCheckoutProvider
        stripe={stripePromise}
        options={{ fetchClientSecret }}
      >
        <EmbeddedCheckout />
      </EmbeddedCheckoutProvider>
    </div>
  );
}

"use server";

import { headers } from "next/headers";
import { stripe } from "../../lib/stripe";

export async function createCheckoutSession(priceId: string) {
  const origin = (await headers()).get("origin");
  const session = await stripe.checkout.sessions.create({
    ui_mode: "embedded_page",
    line_items: [
      {
        price: priceId,
        quantity: 1,
      },
    ],
    mode: "subscription",
    return_url: `${origin}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
  });

  return session.client_secret;
}

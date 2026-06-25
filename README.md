# Approach and execution

### Tech Stack & Core Decisions

1. Next.js (App Router) - opinionated so less decision making saves time, no CORS debugging.
2. TailwindUI - used a pre-built component library to save time on UI development.

## Research & Documentation Strategy

- Stripe's Official Embedded Checkout Docs (Primary Source)
- Vercel (Lee Robinson's architectural blogs)
- Dev.to (For specific edge-case debugging)
- Gemini (doubt-clearance and concepts)

## Flow

1. User clicks "Get started today" on the Hobby plan. And the `Checkout` component is called with `priceId` as a prop.
2. PCI compliance requires the Stripe.js script to be loaded directly from Stripe's servers into the browser. I made the Stripe instance using a singleton pattern so that we only ever download and mount one Stripe instance.
3. Next.js frontend calls the Server Action (fetchClientSecret). It passes the priceId string.
4. Next.js from the server securely talks to Stripe and asks for a `client_secret` for the exact amount which is associated to the `priceId`, leaving no room for frontend price manipulation.
5. Stripe returns the `client_secret` to the browser (client) via the Next.js server. After this, `EmbeddedCheckout` gets mounted.
6. The user is now on Stripe's secure iframe, leaving no room for the browser or the Next.js server to read raw credit card credentials.
7. On successful payment, the user is redirected to the `payment-success` page. Concurrently, Stripe calls our webhook to tell the backend that this user just paid and should be upgraded to a pro plan. The webhook verifies the object Stripe sends using a secure webhook secret key.

## No webhook danger

If we relied on the frontend success page instead of a webhook, the system would be vulnerable to:

1. Tab Closing - The user will have to land on the `payment-success` page after they pay on the Stripe iframe. If the user immediately closes the tab and never visits `payment-success`, the user will never get created in the DB.
2. Double Provisioning - If the user refreshes `payment-success` and we are selling consumables, we might sell the same product multiple times for free because the page logic runs again.
3. URL Re-use - If a user directly lands on `payment-success` using an old, previously paid `session_id=cs_...`, the page will assume the payment just happened right now and might incorrectly provision a user in the DB again.

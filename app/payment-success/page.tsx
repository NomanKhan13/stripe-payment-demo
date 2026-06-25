import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { stripe } from "@/lib/stripe";

// In Next.js App Router, pages can accept searchParams to read the URL
export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: { session_id?: string | string[] };
}) {
  // Stripe automatically appends ?session_id=cs_test_... to the return_url
  const params = await searchParams;
  const sessionId = Array.isArray(params.session_id)
    ? params.session_id[0]
    : params.session_id;

  const customerInfo = {
    email: "",
    amount: 0,
  };
  if (sessionId) {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    customerInfo.email = session.customer_details?.email || "dummy@gmail.com";
    customerInfo.amount = session.amount_total || 0;
  }

  return (
    <div className="relative isolate flex min-h-screen flex-col items-center justify-center bg-gray-900 px-6 py-24 sm:py-32 lg:px-8">
      {/* Reused Ambient Background Blob for Visual Continuity */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-3 -z-10 transform-gpu overflow-hidden px-36 blur-3xl"
      >
        <div
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
          className="mx-auto aspect-1155/678 w-288.75 bg-linear-to-tr from-[#ff80b5] to-[#9089fc] opacity-20"
        />
      </div>

      {/* Success Card container */}
      <div className="mx-auto w-full max-w-md text-center bg-gray-800/50 backdrop-blur-md p-10 rounded-3xl ring-1 ring-white/10 shadow-2xl">
        <CheckCircle className="mx-auto h-16 w-16 text-emerald-400 mb-6" />

        <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Payment Successful
        </h2>

        <p className="mt-4 text-sm text-gray-400">
          Your subscription is active. We have sent a receipt to{" "}
          <span className="text-white font-medium">{customerInfo.email}</span>.
        </p>

        {/* Human-Readable Receipt Box */}
        {customerInfo.amount > 0 && (
          <div className="mt-8 rounded-xl bg-white/5 p-4 ring-1 ring-inset ring-white/10 text-left">
            <div className="flex justify-between text-sm text-gray-400 mb-2">
              <span>Amount Paid</span>
              <span className="text-white font-medium">
                ${(customerInfo.amount / 100).toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-sm text-gray-400">
              <span>Billing Cycle</span>
              <span className="text-white font-medium">Monthly</span>
            </div>
          </div>
        )}

        <div className="mt-10 flex items-center justify-center gap-x-4 flex-col sm:flex-row">
          <Link
            href="/"
            className="w-full sm:w-auto rounded-md bg-indigo-500 px-8 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-400 focus-visible:outline  focus-visible:outline-offset-2 focus-visible:outline-indigo-500 transition-colors"
          >
            Go to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

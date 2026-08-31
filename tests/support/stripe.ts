import Stripe from "stripe";

export function checkoutSessionDouble(fxRate: string): Stripe.Checkout.Session {
  return {
    currency_conversion: {
      fx_rate: Stripe.Decimal.from(fxRate),
    },
  } as Stripe.Checkout.Session;
}

export function paymentIntentDouble(status: Stripe.PaymentIntent.Status): Stripe.PaymentIntent {
  return { status } as Stripe.PaymentIntent;
}

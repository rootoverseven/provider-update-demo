import assert from "node:assert/strict";
import test from "node:test";

import Stripe from "stripe";

import { analyticsConversionRate } from "../src/analytics/checkout-conversion-rate.ts";
import { checkoutSettlementRate } from "../src/billing/checkout-settlement-rate.ts";
import { observePaymentStatus } from "../src/payments/observe-payment-status.ts";

function checkoutSessionDouble(fxRate) {
  return {
    currency_conversion: {
      fx_rate: Stripe.Decimal.from(fxRate),
    },
  };
}

function paymentIntentDouble(status) {
  return { status };
}

test("analytics reads the checkout conversion rate as a Stripe.Decimal", () => {
  const session = checkoutSessionDouble("0.9243");
  const rate = analyticsConversionRate(session);

  assert.equal(rate?.toString(), "0.9243");
  assert.strictEqual(rate, session.currency_conversion.fx_rate);
});

test("billing reads the checkout settlement rate as a Stripe.Decimal", () => {
  const session = checkoutSessionDouble("1.0835");
  const rate = checkoutSettlementRate(session);

  assert.equal(rate?.toString(), "1.0835");
  assert.strictEqual(rate, session.currency_conversion.fx_rate);
});

test("payment status remains an observation and never claims completion", () => {
  const intent = paymentIntentDouble("requires_action");

  assert.deepEqual(observePaymentStatus(intent), {
    completionClaimed: false,
    provider: "stripe",
    status: "requires_action",
  });
});

test("rate helpers return undefined when conversion data is absent", () => {
  const emptySession = {};

  assert.equal(analyticsConversionRate(emptySession), undefined);
  assert.equal(checkoutSettlementRate(emptySession), undefined);
});

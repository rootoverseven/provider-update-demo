import assert from "node:assert/strict";
import test from "node:test";

import { analyticsConversionRate } from "../src/analytics/checkout-conversion-rate.ts";
import { checkoutSessionDouble } from "./support/stripe.ts";

test("analytics reads the checkout conversion rate from the observed response", () => {
  const session = checkoutSessionDouble("0.9243");
  const rate = analyticsConversionRate(session);

  assert.equal(rate?.toString(), "0.9243");
});

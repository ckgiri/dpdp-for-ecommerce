import { test } from "node:test";
import assert from "node:assert/strict";
import { planOrderErasure, eraseDueFields } from "./order-erasure.js";

const taxKeepUntil = new Date("2034-12-31");
const order = {
  status: "delivered",
  lastActivityAt: new Date("2027-07-10"),
  data: {
    name: "Test Customer", billingAddress: "1 Test Road", gstin: null,
    phone: "0000000000", shippingAddress: "1 Test Road", deliveryNotes: "Ring twice",
    items: ["SKU-1"], total: 499,
  },
};

test("an open order is not planned for erasure", () => {
  for (const status of ["paid", "shipped", "return_open", "refund_pending"]) {
    assert.equal(planOrderErasure({ ...order, status }, { taxKeepUntil }).ready, false);
  }
});

test("invoice fields stay for tax and the rest for one year", () => {
  const { fields } = planOrderErasure(order, { taxKeepUntil });
  assert.deepEqual(fields.name.eraseAt, taxKeepUntil);
  assert.deepEqual(fields.phone.eraseAt, new Date("2028-07-10"));
});

test("all personal fields are restricted at once, and sales figures are not", () => {
  const { restrictNow } = planOrderErasure(order, { taxKeepUntil });
  assert.ok(restrictNow.includes("phone") && restrictNow.includes("name"));
  assert.ok(!restrictNow.includes("total"));
});

test("an unknown field is treated as personal data", () => {
  const extra = { ...order, data: { ...order.data, giftMessage: "Hello" } };
  assert.ok(planOrderErasure(extra, { taxKeepUntil }).restrictNow.includes("giftMessage"));
});

test("fields are erased only when they are due", () => {
  const plan = planOrderErasure(order, { taxKeepUntil });
  const at = (s) => Object.keys(eraseDueFields(order.data, plan, new Date(s)));
  assert.deepEqual(at("2028-07-09"), Object.keys(order.data));
  assert.deepEqual(at("2028-07-10"), ["name", "billingAddress", "gstin", "items", "total"]);
  assert.deepEqual(at("2035-01-01"), ["items", "total"]);
});

test("a missing tax date is an error", () => {
  assert.throws(() => planOrderErasure(order, {}));
});

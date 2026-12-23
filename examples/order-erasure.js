// Plans the erasure of one order after a customer asks for it.
// See guide/04-accounts-and-erasure.md. This follows our reading of
// Section 8(7) and Rule 8(3). Confirm the periods with your lawyer and accountant.

// Fields a tax invoice needs. Change this to match your invoices.
const INVOICE_FIELDS = ["name", "billingAddress", "gstin"];

// Fields with no personal data. They can stay for sales reports.
const NON_PERSONAL_FIELDS = ["items", "total", "currency"];

const OPEN_STATUSES = ["paid", "shipped", "return_open", "refund_pending"];

function oneYearAfter(date) {
  const result = new Date(date);
  const month = result.getUTCMonth();
  result.setUTCFullYear(result.getUTCFullYear() + 1);
  if (result.getUTCMonth() !== month) result.setUTCDate(1); // 29 Feb becomes 1 Mar
  return result;
}

// order.data: the order's fields
// order.lastActivityAt: last delivery, refund or support event
// taxKeepUntil: the end of the tax period for this order's invoice
export function planOrderErasure(order, { taxKeepUntil }) {
  if (OPEN_STATUSES.includes(order.status)) {
    return { ready: false, reason: "Finish the order, return or refund first" };
  }
  if (!taxKeepUntil) throw new Error("taxKeepUntil is required");

  const minimum = oneYearAfter(order.lastActivityAt);
  const invoiceDate = taxKeepUntil > minimum ? taxKeepUntil : minimum;

  const fields = {};
  for (const field of Object.keys(order.data)) {
    if (NON_PERSONAL_FIELDS.includes(field)) continue;
    // Unknown fields count as personal data, so a new field is never missed.
    const isInvoice = INVOICE_FIELDS.includes(field);
    fields[field] = {
      reason: isInvoice ? "tax records" : "one-year minimum",
      eraseAt: isInvoice ? invoiceDate : minimum,
    };
  }
  return { ready: true, restrictNow: Object.keys(fields), fields };
}

// Run daily. Returns a copy of the order data without the fields that are due.
export function eraseDueFields(data, plan, now = new Date()) {
  return Object.fromEntries(
    Object.entries(data).filter(([field]) => !plan.fields[field] || plan.fields[field].eraseAt > now),
  );
}

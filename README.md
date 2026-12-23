# DPDP for eCommerce

Meera orders a ₹1,299 kurta, cash on delivery. By the time it reaches her door in Jaipur, her phone number has been in the store database, the courier's system, an SMS tool, a WhatsApp tool, a spreadsheet and a printed label.

India's DPDP Act makes the store answerable for most of that. This guide follows her order from checkout to deletion, and shows what to change at each step.

| When | What happens | What the store has to get right |
| :--- | :--- | :--- |
| Day 0 | Meera checks out | [Ask only for what delivery needs](guide/01-checkout.md) |
| Day 1 | "Get 20% off your next order!" | [She never agreed to that](guide/02-marketing.md) |
| Day 3 | A rider calls her | [What the courier should see](guide/03-delivery-cod-returns.md) |
| Day 6 | She returns it and sends her UPI ID for the refund | [Collecting it safely](guide/03-delivery-cod-returns.md#refunds) |
| Day 40 | "Please delete my account" | [Why you cannot delete everything yet](guide/04-accounts-and-erasure.md) |
| Day 90 | A reviews app you removed last year has a breach | [Why it is still your problem](guide/05-vendors-and-marketplaces.md) |
| Year 1 | Her delivery details are erased | [The dates, worked out](guide/04-accounts-and-erasure.md#meeras-order-field-by-field) |

It applies to any store: Shopify, WooCommerce, Magento, or something you built. The main duties start on **13 May 2027**. *(Rule 1(4))*

## Take these

- [Checkout notice](templates/checkout-notice.md) and [marketing opt-in](templates/checkout-notice.md)
- [Email to your existing customers](templates/existing-customer-notice.md)
- [Reply to "delete my data"](templates/erasure-reply.md)
- [Data map](templates/data-map.md), filled in for a typical store
- [One-page checklist](CHECKLIST.md)

Swap in your own details and have a lawyer read them once.

## For your developer

[`order-erasure.js`](examples/order-erasure.js) plans the erasure of a single order, field by field. It keeps what the invoice needs, and treats any field it does not recognise as personal data, so a new column is not forgotten.

```sh
node --test
```

Node 20 or later, with nothing to install. The [DPDP Developer Guide](https://github.com/ckgiri/dpdp-developer-guide) has a database schema for consent, and goes deeper on breaches, children's data and security.

## "We are too small for this"

The Act has no minimum size. Only one e-commerce rule depends on it: with 2 crore or more registered users, you must also erase customers who have been silent for three years. *(Rule 8, Third Schedule)*

A small store does have an advantage. You can probably list every tool that touches customer data in one afternoon.

## Before you rely on it

This guide is written from the text of the Act and the Rules, and it cites sections so you can check. Where it gives a reading, it says so. It is not legal advice. The project has no link to the Government of India, MeitY or the Data Protection Board. Meera and her kurta are invented.

Found a mistake, or a store problem this does not cover? [Open an issue](https://github.com/ckgiri/dpdp-for-ecommerce/issues).

[Contributing](CONTRIBUTING.md) · [MIT license](LICENSE) · [CK Giri](https://ckgiri.com)

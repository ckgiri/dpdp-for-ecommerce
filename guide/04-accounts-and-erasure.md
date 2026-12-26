# Day 40: "Please delete my account"

The instinct is to press delete. The Rules say otherwise.

Meera's request means you stop using her data now. *(Sections 6(6) and 8(7))* But you also have to hold personal data and logs for at least a year after processing. The Rules explain this with an online purchase, and say the platform keeps the records "even if X deletes her account". *(Rule 8(3))* GST law then wants the invoice for 72 months after that year's annual return is due. *(Section 36, CGST Act)*

So the answer is: **stop today, hide it, and erase each piece on its own date.**

Lawyers disagree about how far Rule 8(3) reaches. The plan below takes the cautious view. Confirm it with yours, and confirm the tax date with your accountant.

## Meera's order, field by field

She ordered on 1 June 2027. The refund was paid on 7 June. She asked for deletion on 11 July.

| Data | On 11 July 2027 | Erased |
| :--- | :--- | :--- |
| WhatsApp consent, wishlist, browsing history | No longer used | One year after it was last used |
| Phone, delivery address, delivery notes | Hidden from staff | 7 June 2028 |
| UPI ID for the refund | Hidden from staff | 7 June 2028 |
| Name and billing address on the invoice | Finance only | 31 December 2034 |
| "1 kurta, ₹1,299, Jaipur" | Stays in sales reports | Not personal once it cannot be linked to her |

The invoice date assumes the order falls in the 2027-28 tax year, with the annual return due on 31 December 2028. If the government extends the due date, the period moves too.

[`order-erasure.js`](../examples/order-erasure.js) does this calculation.

## "Hidden" has to mean hidden

If a support agent can still find Meera by searching her number, she is not hidden. Check search, exports, the marketing sync, dashboards and the mobile admin app.

## Her name on product reviews

Meera also reviewed the kurta, and the product page shows her name. Show "Deleted user" there from today. The review itself can stay, unless its text names her.

Then check where the name is stored. Many stores copy it into the reviews table. If you delete her account row first, the database may only empty the customer ID on her reviews. Her name stays, and you can no longer find those rows by her ID. A cleanup that runs later matches 0 rows and reports no error.

So on the erase date, clean the copies first and delete the account last, in one transaction:

```sql
BEGIN;
SELECT 1 FROM users WHERE id = 'meera' FOR UPDATE;  -- stops a new review from being saved in between
UPDATE reviews SET author_name = 'Deleted user' WHERE user_id = 'meera';
DELETE FROM users WHERE id = 'meera';
COMMIT;
```

Support tickets, gift messages and newsletter lists often hold copies too. The [developer guide](https://github.com/ckgiri/dpdp-developer-guide/blob/main/guide/05-retention-and-erasure.md#copies-in-your-other-tables) has queries that help you find them.

## Tell her

Most complaints start with silence, or with "your account has been deleted" followed by a message a month later. Tell her what stopped, what you kept, why, and the date it goes. Here is a [reply you can adapt](../templates/erasure-reply.md).

## If she asks in the middle of an order

You can finish it. The Act gives this very case: a customer withdraws consent after paying, and the store may still process her data to deliver what she bought. *(Section 6(5))*

## Other things she can ask for

She can see her data, along with **the names of the companies you shared it with**. *(Section 11)* She can correct it *(Section 12)* and nominate someone to act for her. *(Section 14)* You must publish how long you take to answer complaints, up to 90 days. *(Rule 14(3))*

## If you have 2 crore registered users

You must also erase customers after three years of silence, and warn them at least 48 hours before. Logging in resets the clock. Account access and wallet balances are excluded. *(Rule 8, Third Schedule)* Sellers on a marketplace are not covered by this rule.

[Day 90: the app you forgot →](05-vendors-and-marketplaces.md)

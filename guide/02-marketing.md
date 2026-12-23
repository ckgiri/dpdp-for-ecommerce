# Day 1: "Get 20% off your next order!"

Meera gave her number for a delivery. The next morning it is in a WhatsApp campaign.

This is probably the most common DPDP problem in Indian eCommerce, and the easiest for a customer to prove. She has the message, and you do not have her consent.

## Which messages are fine?

"Your order has shipped" is part of the delivery. "Your refund is done" is too.

"Diwali sale, 40% off" needs consent. So does "Your order has shipped, and here is a coupon", because the coupon turns a service message into an advert.

"How was your order?" is harder. A single question about this purchase is easy to defend. One that opens with "Rate us and win" is marketing.

## Ask by channel

People who like email offers may hate WhatsApp ones. Give each its own switch, and you keep the email when they turn off the other.

For each yes, save the wording she saw, the language and the time. The burden of proof is on you. *(Section 6(10))* If your marketing tool only stores "subscribed: true", keep the evidence yourself.

## Stopping

If she joined with one tick, she should be able to leave with one tap. *(Section 6(4))* "Email us to unsubscribe" does not match that.

The usual failure is between tools. She replies STOP on WhatsApp, the WhatsApp tool obeys, and the next CSV upload from the store adds her back. Keep one master list and make every tool read from it.

## The list you already have

Go through it before May 2027:

- **Agreed to offers, and you have a record.** Send the [notice](../templates/existing-customer-notice.md) and carry on. *(Section 5(2))*
- **Only ever ordered.** You can ask them for consent through your site or a service message. You cannot assume it.
- **Bought, scraped or "shared by a partner".** Erase it.

The list will shrink. What is left is people who want to hear from you, which usually helps delivery rates as well.

## Lookalike audiences

Uploading customer phone numbers to an ad platform shares their data with another company, hashed or not. Give it its own purpose in the notice and its own consent.

Load analytics and ad pixels after the visitor agrees. [consentbar](https://github.com/ckgiri/consentbar) can hold them back until then.

If you sell to teenagers, note that behavioural tracking and targeted ads are banned for under-18s. *(Section 9(3))* TRAI's rules on commercial messages also continue to apply.

[Day 3: the rider calls →](03-delivery-cod-returns.md)

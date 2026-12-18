# PinkBuds — pinkbuds.in

Online florist storefront for PinkBuds (Gurugram), delivering flowers, cakes, plants and gifts across Delhi NCR only.

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4.

## Features

- Delhi NCR-only delivery: pincode check for Delhi, Gurugram, Noida, Greater Noida, Ghaziabad and Faridabad (`lib/delivery.ts`)
- Delivery date + slot picker: standard, fixed-time, early-morning and midnight, with same-day cut-offs
- Mega-menu navigation, search, category / occasion / city / collection listing pages with filters and sorting
- Product pages with sizes/weights, eggless option, cake message, free message card and add-ons
- Cart grouped by delivery slot, coupons (`WELCOME10`, `PINK150`), checkout with recipient + sender details
- Order confirmation, order tracking, wishlist, FAQ, contact and policy pages

Cart, wishlist, pincode and orders are stored in the browser (localStorage) for now.

## Configuration

- Shop phone, WhatsApp, email and address: `lib/site.ts`
- Products: `components/data/products.ts`
- Categories, occasions: `lib/catalog.ts`
- Serviceable pincodes, delivery slots and charges: `lib/delivery.ts`

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run lint
```

## Next steps

- Razorpay payments (checkout currently simulates payment)
- Database + admin dashboard for products and orders (see `DATABASE.md`)
- Customer login, order emails / SMS

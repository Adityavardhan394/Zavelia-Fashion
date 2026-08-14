# ZAVÉLIA — Vercel Deployment

This storefront is ready to connect to a GitHub repository and import into Vercel.

## Deploy

1. Push this project to GitHub.
2. In Vercel, select **Add New → Project** and import the repository.
3. Keep the detected framework as **Next.js**.
4. Add the environment variables listed in `.env.example` for Production, Preview and Development.
5. Deploy. The app creates the Neon `products` table automatically on its first database request.

## Vercel environment variables

- `DATABASE_URL`: Neon pooled PostgreSQL connection string.
- `ADMIN_EMAIL`: private email used at `/admin/login`.
- `ADMIN_PASSWORD`: unique password containing at least 12 characters.
- `AUTH_SECRET`: random value containing at least 32 characters. Generate one with `openssl rand -base64 32`.

Never commit real credentials to GitHub. After adding or changing variables in Vercel, redeploy the project.

## Ordering configuration

- WhatsApp: `+91 90632 66307`
- Customer care: `adityavardhan394@gmail.com`
- Free-shipping threshold: ₹999
- Standard shipping below threshold: ₹49

The browser creates a unique order reference and opens WhatsApp with the customer-entered delivery details and server-defined catalogue totals. WhatsApp opening is an order request, not payment or final confirmation.

## Before accepting public orders

- Replace demonstration products and images with actual catalogue information.
- Verify prices, stock, shipping and returns terms.
- Add final Privacy, Terms, Shipping and Returns pages reviewed for the business.
- Test the admin login, catalogue updates and WhatsApp order flow on the production domain.

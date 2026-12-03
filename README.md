# VALTIÉRAcorp website

Responsive corporate site for VALTIÉRAcorp’s customized financial transaction and digital-asset platform services.

## Develop

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

The production output is written to `dist/`. Vercel serves `api/contact.js` as a serverless function.

## Consultation email

The form validates submissions in the browser and again in the serverless function. Delivery uses Resend. Set these variables in the Vercel project settings (and in a local `.env` for local delivery):

- `RESEND_API_KEY`: private Resend API key; server-side only.
- `RESEND_FROM_EMAIL`: sender address verified with Resend.
- `CONTACT_TO_EMAIL`: recipient; defaults to `valtieracorp@gmail.com`.

Without the email variables, the endpoint returns a clear configuration message and the form offers a prefilled email link. No API key belongs in frontend code.
